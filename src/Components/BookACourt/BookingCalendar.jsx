// components/BookingCalendar.jsx - Updated with proper calendar positioning
import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addBooking } from "../../features/booking/bookingSlice";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DatePickerCalendar from "./DatePickerCalendar";

const BookingCalendar = () => {
  const [selectedActivity, setSelectedActivity] = useState("padel");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeCourt, setActiveCourt] = useState(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const dateButtonRef = useRef(null);
  const [courtsData, setCourtsData] = useState([]);
  const [slotsData, setSlotsData] = useState({}); // { courtId: [slots] }

  const dispatch = useDispatch();
  const [selectedSlots, setSelectedSlots] = useState([]);

  const navigate = useNavigate();

  // Fetch courts from backend
  useEffect(() => {
    const fetchCourts = async () => {
      try {
        const res = await axios.get("https://courtlinemainbackend.onrender.com/api/users/getCourts");
        const courtsArray = Array.isArray(res.data) ? res.data : [];
        setCourtsData(courtsArray);
        if (courtsArray.length > 0) setActiveCourt(courtsArray[0]._id);
      } catch (err) {
        console.error("Error fetching courts:", err);
      }
    };
    fetchCourts();
  }, []);

  // Fetch slots for a given court
  const fetchSlots = async (courtId) => {
    try {
      const res = await axios.get(`https://courtlinemainbackend.onrender.com/api/users/getSlot/${courtId}?date=${selectedDate.toLocaleDateString("en-GB")}`);
      console.log("slots coming ",res)
      const mappedSlots = (res.data.slots || []).map((slot, index) => ({
        id: slot._id || index, // unique ID per slot
        time: slot.time,
        price: slot.price,
        status: slot.status || "available",
      }));
      setSlotsData((prev) => ({ ...prev, [courtId]: mappedSlots }));
    } catch (err) {
      console.error(`Error fetching slots for court ${courtId}:`, err);
      setSlotsData((prev) => ({ ...prev, [courtId]: [] }));
    }
  };

  // Fetch slots whenever courts change
  useEffect(() => {
  if (courtsData.length > 0) {
    courtsData.forEach((court) => fetchSlots(court._id));
  }
}, [courtsData,selectedDate]);


const handleProceedToPay = () => {
  if (selectedSlots.length === 0) {
    alert("Please select at least one slot before proceeding.");
    return;
  }

  // Group selected slots by courtId and date
  const groupedSlots = selectedSlots.reduce((acc, slot) => {
    const dateKey = slot.date
  .toLocaleDateString("en-GB") // DD/MM/YYYY
  .split("/")
  .join("-");                  // DD-MM-YYYY

 // YYYY-MM-DD format
    if (!acc[slot.courtId]) acc[slot.courtId] = {}; // court-wise grouping
    if (!acc[slot.courtId][dateKey]) acc[slot.courtId][dateKey] = []; // date-wise grouping

    const courtSlots = slotsData[slot.courtId] || [];
    const slotObj = courtSlots.find((s) => s.id === slot.slotId);

    acc[slot.courtId][dateKey].push({
      slotId: slot.slotId,
      time: slotObj?.time || "",
      price: slotObj?.price || 0,
    });

    return acc;
  }, {});

  // Calculate total price
  const totalPrice = selectedSlots.reduce((total, selectedSlot) => {
    const courtSlots = slotsData[selectedSlot.courtId] || [];
    const slot = courtSlots.find((s) => s.id === selectedSlot.slotId);
    return total + (slot?.price || 0);
  }, 0);

  // Construct a clean booking summary
  const bookingSummary = {
    activity: selectedActivity,
    courts: Object.entries(groupedSlots).map(([courtId, dates]) => ({
      courtId,
      courtName: courtsData.find((c) => c._id === courtId)?.name || "",
      dates: Object.entries(dates).map(([date, slots]) => ({
        date,
        slots,
      })),
    })),
    totalPrice,
  };

  console.log("✅ Booking Summary Ready:", bookingSummary);

  // Navigate to user details or checkout page
  navigate("/checkout", { state: bookingSummary });
};



  const handleSlotSelect = (courtId, slotId) => {
    const slotKey = `${courtId}-${slotId}-${selectedDate.toDateString()}`;
    if (selectedSlots.some((slot) => slot.key === slotKey)) {
      setSelectedSlots(selectedSlots.filter((slot) => slot.key !== slotKey));
    } else {
      setSelectedSlots([
        ...selectedSlots,
        {
          key: slotKey,
          courtId,
          slotId,
          date: new Date(selectedDate),
        },
      ]);
    }
  };

  const isSlotSelected = (courtId, slotId) => {
    const slotKey = `${courtId}-${slotId}-${selectedDate.toDateString()}`;
    return selectedSlots.some((slot) => slot.key === slotKey);
  };

  const navigateDate = (direction) => {
    const availableDates = getAvailableDates();
    const currentIndex = availableDates.findIndex(
      (date) => date.toDateString() === selectedDate.toDateString()
    );
    if (direction === "prev" && currentIndex > 0) {
      setSelectedDate(availableDates[currentIndex - 1]);
    } else if (direction === "next" && currentIndex < availableDates.length - 1) {
      setSelectedDate(availableDates[currentIndex + 1]);
    }
  };

  const getAvailableDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const getTotalPrice = () => {
    return selectedSlots.reduce((total, selectedSlot) => {
      const courtSlots = slotsData[selectedSlot.courtId] || [];
      const slot = courtSlots.find((s) => s.id === selectedSlot.slotId);
      return total + (slot?.price || 0);
    }, 0);
  };

  const MobileCourtTabs = () => (
    <div className="md:hidden">
      <div className="flex overflow-x-auto scrollbar-hide mb-4 border-b border-gray-200">
        {Array.isArray(courtsData) &&
          courtsData.map((court) => (
            <button
              key={court._id}
              onClick={() => setActiveCourt(court._id)}
              className={`flex-shrink-0 px-4 py-3 font-medium text-sm whitespace-nowrap transition-all duration-200 border-b-2 ${
                activeCourt === court._id
                  ? "text-[#76B73A] border-[#76B73A] bg-green-50"
                  : "text-gray-500 border-transparent hover:text-gray-700"
              }`}
            >
              {court.name}
            </button>
          ))}
      </div>

      {courtsData
        .filter((court) => court._id === activeCourt)
        .map((court) => (
          <div key={court._id} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {(slotsData[court._id] || []).map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => handleSlotSelect(court._id, slot.id)}
                  className={`px-3 py-2 text-xs rounded-lg border cursor-pointer transition-all duration-200 ${
                    isSlotSelected(court._id, slot.id)
                      ? "bg-[#76B73A] text-white border-[#76B73A] shadow-md"
                      : slot.status === "booked"
                      ? "bg-red-100 text-red-700 cursor-not-allowed border-red-300"
                      : slot.status === "inactive"
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-300"
                      : "bg-white text-gray-700 border-gray-300 hover:border-[#76B73A] hover:bg-green-50"
                  }`}
                  disabled={slot.status !== "available"}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>
        ))}
    </div>
  );

  const DesktopCourtGrid = () => (
    <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 pt-5 px-20">
      {Array.isArray(courtsData) &&
        courtsData.map((court) => (
          <div key={court._id} className="space-y-3">
            <h3 className="text-2xl py-3 font-semibold text-center text-gray-800 font-jos">
              {court.name}
            </h3>

            <div className="space-y-5 mx-2">
              {(slotsData[court._id] || []).map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => handleSlotSelect(court._id, slot.id)}
                  className={`w-full px-0 py-1 text-md rounded-sm cursor-pointer transition-all duration-200 ${
                    isSlotSelected(court._id, slot.id)
                      ? "bg-[#76B73A] border-black border-1 shadow-md"
                      : slot.status === "booked"
                      ? "bg-red-100 text-red-700 cursor-not-allowed border-red-300"
                      : slot.status === "inactive"
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-300"
                      : "bg-white text-gray-700 border-gray-300 border-2 hover:border-[#76B73A] hover:bg-[#76B73A]/30"
                  }`}
                  disabled={slot.status !== "available"}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>
        ))}
    </div>
  );

  return (
    <div className="md:mx-32 p-6 font-nunito">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-lg p-5 md:p-15">
          {/* Activity Selection */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 font-jos">
              Select Activity
            </h2>

            <div className="flex items-center space-x-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="activity"
                  value="padel"
                  checked={selectedActivity === "padel"}
                  onChange={(e) => setSelectedActivity(e.target.value)}
                  className="sr-only"
                />
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 transition-all duration-200 ${
                    selectedActivity === "padel"
                      ? "border-[#76B73A] bg-[#76B73A]"
                      : "border-gray-300"
                  }`}
                >
                  {selectedActivity === "padel" && (
                    <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-lg text-gray-700">Padel</span>
              </label>

              <label className="flex items-center cursor-not-allowed opacity-50 relative group">
                <input
                  type="radio"
                  name="activity"
                  value="pickleball"
                  disabled
                  className="sr-only"
                />
                <div className="w-5 h-5 rounded-full border-2 border-gray-300 mr-3"></div>
                <span className="text-lg text-gray-400">Pickleball</span>

                <span className="absolute -top-1 -right-20 text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out transform group-hover:translate-y-0 translate-y-1">
                  Coming Soon
                </span>
              </label>
            </div>

            <hr className="mt-6 border-gray-300" />
          </div>

          {/* Date Selection */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 font-jos">
              Select Slots
            </h2>

            {/* Date Navigation with Animated Calendar */}
            <div className="flex items-center justify-center mb-6 relative">
              <button
                onClick={() => navigateDate("prev")}
                disabled={getAvailableDates().findIndex(
                  (date) => date.toDateString() === selectedDate.toDateString()
                ) === 0}
                className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>

              <div
                ref={dateButtonRef}
                className="mx-4 text-center min-w-64 relative"
              >
                <button
                  onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                  className="text-xl font-semibold text-gray-800 hover:text-[#76B73A] transition-all duration-200 cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-50 transform hover:scale-105"
                >
                  {selectedDate.toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </button>

                {/* Calendar positioned directly under date button */}
                <DatePickerCalendar
                  selectedDate={selectedDate}
                  onDateSelect={setSelectedDate}
                  isOpen={isCalendarOpen}
                  onClose={() => setIsCalendarOpen(false)}
                />
              </div>

              <button
                onClick={() => navigateDate("next")}
                disabled={
                  getAvailableDates().findIndex(
                    (date) => date.toDateString() === selectedDate.toDateString()
                  ) === getAvailableDates().length - 1
                }
                className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Court Selection */}
            <MobileCourtTabs />
            <DesktopCourtGrid />
          </div>
        </div>

        {/* Right Side - Summary Box */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 bg-white rounded-3xl border border-gray-200 shadow-lg p-8">
            <div className="flex items-center justify-center mb-8">
              <img src="/LogoFooter.svg" alt="CourtLine" />
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Summary
            </h3>

            {selectedSlots.length === 0 ? (
              <div className="text-gray-500 text-center py-8">
                <p>No slots selected</p>
                <p className="text-sm mt-2">
                  Select slots to see pricing details
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-6 mb-8">
                  {Object.entries(
                    selectedSlots.reduce((acc, slot) => {
                      const dateKey = slot.date.toDateString();
                      if (!acc[dateKey]) acc[dateKey] = [];
                      acc[dateKey].push(slot);
                      return acc;
                    }, {})
                  ).map(([date, slotsForDate]) => (
                    <div key={date} className="mb-4">
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">
                        {new Date(date).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </h4>

                      <div className="space-y-2">
                        {slotsForDate.map((slot, index) => {
                          const courtSlots = slotsData[slot.courtId] || [];
                          const slotObj = courtSlots.find((s) => s.id === slot.slotId);
                          const court = courtsData.find((c) => c._id === slot.courtId);
                          return (
                            <div key={index} className="flex justify-between items-start">
                              <div className="text-gray-700 flex-1">
                                <div className="text-base leading-relaxed">
                                  {slotObj?.time} ({court?.name})
                                </div>
                              </div>
                              <div className="text-gray-900 font-medium ml-4">
                                ₹{slotObj?.price?.toLocaleString() || 0}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-300 mb-6"></div>

                <div className="mb-8 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total to pay</span>
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{getTotalPrice().toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleProceedToPay}
                  className="w-full cursor-pointer bg-[#76B73A] hover:bg-[#5ab405] text-white py-2 px-6 rounded-md text-lg font-semibold transition-colors duration-200 shadow-sm"
                >
                  Proceed to pay
                </button>
              </>
            )}

            <p className="mt-5">
              <b>Add-ons:</b> Rackets & Balls available on-site.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;
