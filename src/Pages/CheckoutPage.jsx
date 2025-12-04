// components/CheckoutPage.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setError } from "../features/booking/bookingSlice";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { ChevronLeft, ChevronDown } from "lucide-react";
import Hero from "../Components/BookACourt/Hero";
import axios from "axios";

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { activity, courts = [], totalPrice } = location.state || {};
  const userId = localStorage.getItem("userId") || "tempUser123";

  const countries = [
    { code: "+91", name: "India", flag: "🇮🇳" },
    { code: "+1", name: "United States", flag: "🇺🇸" },
    { code: "+44", name: "United Kingdom", flag: "🇬🇧" },
    { code: "+81", name: "Japan", flag: "🇯🇵" },
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    agreeTerms: false,
  });

  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const bookingLoading = useSelector((state) => state.booking.loading);
  const bookingError = useSelector((state) => state.booking.error);

  useEffect(() => {
    if (!courts || courts.length === 0) navigate("/book-a-court");
  }, [courts, navigate]);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) return alert("Please accept the terms.");

    dispatch(setLoading(true));

    try {
      console.log("chlra hai kya")

      const check = await axios.post("https://courtlinemainbackend.onrender.com/api/users/checkAvailability", { courts });
      if (!check.data.available) {
        return alert("Slot already booked. Please refresh.");
      }

      // 1️⃣ CREATE ORDER

      const { data } = await axios.post(
        "https://courtlinemainbackend.onrender.com/api/users/createOrder",
        { amount: totalPrice * 100 }
      );
      console.log("faltu: ", data);
      const { orderId, amount, currency } = data;

      // 2️⃣ RAZORPAY CONFIG
      const options = {
        key: "rzp_test_RTeubkNe4QzpAA",
        amount,
        currency,
        name: "Courtline Booking",
        description: "Slot Booking Payment",
        order_id: orderId,

        theme: { color: "#76B73A" },
        method: {
          upi: true,         // ✅ enable UPI
          card: true,        // ✅ enable card
          netbanking: true,  // ✅ enable netbanking
          wallet: true,      // ✅ enable wallets
        },
        handler: async function (response) {
          try {
            // 3️⃣ SEND PAYMENT + BOOKING DATA TO BACKEND
            const verifyRes = await axios.post(
              "https://courtlinemainbackend.onrender.com/api/users/verifyOrder",
              {
                paymentResponse: response,
                orderData: {
                  userId,
                  totalPrice,
                  activity,
                  courts,
                  formData,
                },
              }
            );

            console.log("Payment verification response:", verifyRes.data);
            if (verifyRes.data.success) {
              console.log("Payment successful, navigating to success page");
              navigate("/payment-success");
            } else {
              console.log("Payment verification failed, navigating to failed page");
              navigate("/payment-failed");
            }
          } catch (err) {
            console.error("Payment verification error:", err);
            navigate("/payment-failed");
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: `${selectedCountry.code}${formData.phone}`,
        },
      };

      const razor = new window.Razorpay(options);
      
      // Handle payment modal close/cancel
      razor.on('payment.failed', function (response) {
        navigate("/payment-failed");
      });
      
      razor.open();

      dispatch(setLoading(false));
    } catch (err) {
      console.error(err);
      dispatch(setLoading(false));
      dispatch(setError("Payment failed. Please try again."));
    }
  };

  return (
    <>
      <Hero />
      <div className="min-h-screen bg-gray-50 font-nunito">
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT SIDE - FORM */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-lg p-8">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-600 hover:text-gray-800 mb-8"
              >
                <ChevronLeft className="w-6 h-6" /> Back
              </button>

              <form onSubmit={handleSubmit} className="space-y-8">
                <fieldset className="border border-gray-300 rounded-lg px-4 py-2">
                  <legend className="text-sm text-gray-600 px-2 -ml-2">Name</legend>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full text-base text-gray-900 border-none outline-none bg-transparent"
                  />
                </fieldset>

                <fieldset className="border border-gray-300 rounded-lg">
                  <legend className="text-sm text-gray-600 px-2 ml-2">Phone</legend>
                  <div className="flex items-center px-4 py-2">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center pr-3 border-r border-gray-300 mr-3"
                      >
                        <span className="text-lg mr-2">{selectedCountry.flag}</span>
                        <span className="text-base text-gray-900 mr-1">
                          {selectedCountry.code}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>

                      {isDropdownOpen && (
                        <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                          {countries.map((country) => (
                            <button
                              key={country.code}
                              type="button"
                              onClick={() => handleCountrySelect(country)}
                              className="w-full flex items-center px-3 py-2 hover:bg-gray-50"
                            >
                              <span className="text-lg mr-2">{country.flag}</span>
                              <span className="text-sm">{country.code}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="1234567890"
                      required
                      className="flex-1 text-base text-gray-900 border-none outline-none bg-transparent"
                    />
                  </div>
                </fieldset>

                <fieldset className="border border-gray-300 rounded-lg px-4 py-2">
                  <legend className="text-sm text-gray-600 px-2 -ml-2">Email</legend>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full text-base text-gray-900 border-none outline-none bg-transparent"
                  />
                </fieldset>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleInputChange}
                    required
                  />
                  <label className="text-sm text-gray-700">
                    I accept the{" "}
                    <Link to="/terms" className="text-[#76B73A] hover:underline">
                      Terms
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-[#76B73A] hover:underline">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="bg-[#76B73A] hover:bg-[#5ab405] text-white px-20 py-3 text-base font-semibold rounded-lg"
                >
                  {bookingLoading ? "Processing..." : "Pay & Confirm"}
                </button>

                {bookingError && <p className="text-red-600 text-sm">{bookingError}</p>}
              </form>
            </div>

            {/* RIGHT SIDE - SUMMARY */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 bg-white rounded-3xl border border-gray-200 shadow-lg p-8">
                <h3 className="text-2xl font-semibold mb-4">Summary</h3>
                <p className="text-gray-700 mb-4">Activity: {activity}</p>

                {courts.map((court) => (
                  <div key={court.courtId} className="mb-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">{court.courtName}</h4>
                    {court.dates.map((dateObj) => {
                      const [dd, mm, yyyy] = dateObj.date.split("-");
      const fixedDate = new Date(`${yyyy}-${mm}-${dd}`); // ⭐ FIXED
      console.log("Checkout Date Received:", dateObj.date);

      return(
                      <div key={dateObj.date} className="mb-4">
                        <h5 className="text-lg font-bold text-gray-900 mb-2">
                          {fixedDate.toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </h5>
                        <div className="space-y-3">
                          {dateObj.slots.map((slot, idx) => (
                            <div key={idx} className="flex justify-between items-start">
                              <div className="text-gray-700 flex-1">
                                <div className="text-base leading-relaxed">
                                  {slot.timeRange} ({court.courtName})
                                </div>
                              </div>
                              <div className="text-gray-900 font-medium ml-4">
                                ₹{slot.price.toLocaleString()}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>)
})}
                  </div>
                ))}

                <hr className="my-4" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{totalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;
