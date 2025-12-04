// components/DatePickerCalendar.jsx
import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DatePickerCalendar = ({
  selectedDate,
  onDateSelect,
  isOpen,
  onClose,
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isAnimating, setIsAnimating] = useState(false);
  const calendarRef = useRef(null);

  useEffect(() => {
    if (selectedDate) {
      setCurrentMonth(
        new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
      );
    }
  }, [selectedDate]);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    }
  }, [isOpen]);

  // Close calendar on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const getAvailableDates = () => {
    const today = new Date();
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const availableDates = getAvailableDates();

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of month
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonthDay = new Date(year, month, -(startingDayOfWeek - 1 - i));
      days.push({
        date: prevMonthDay,
        isCurrentMonth: false,
        isAvailable: false,
      });
    }

    // Add days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isAvailable = availableDates.some(
        (availableDate) =>
          availableDate.getDate() === date.getDate() &&
          availableDate.getMonth() === date.getMonth() &&
          availableDate.getFullYear() === date.getFullYear()
      );

      days.push({
        date,
        isCurrentMonth: true,
        isAvailable,
      });
    }

    // Add days from next month to complete the grid
    const totalCells = Math.ceil(days.length / 7) * 7;
    const remainingCells = totalCells - days.length;
    for (let day = 1; day <= remainingCells; day++) {
      const nextMonthDay = new Date(year, month + 1, day);
      days.push({
        date: nextMonthDay,
        isCurrentMonth: false,
        isAvailable: false,
      });
    }

    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const handleDateClick = (day) => {
    if (day.isAvailable) {
      onDateSelect(day.date);
      handleClose();
    }
  };

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  const navigateMonth = (direction) => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev);
      if (direction === "prev") {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const isSelectedDate = (date) => {
    return (
      selectedDate &&
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  if (!isOpen) return null;

  return (
    <div
      ref={calendarRef}
      className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50 transition-all duration-300 ease-out ${
        isAnimating
          ? "opacity-100 scale-100 translate-y-0"
          : "opacity-0 scale-95 -translate-y-2"
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-80">
        {/* Month Navigation Header */}
        <div className="px-4 py-3 border-b border-gray-200 bg-[#454545] rounded-t-2xl">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigateMonth("prev")}
              className="p-1 rounded-full hover:bg-gray-600 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>

            <span className="font-medium text-white text-sm">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </span>

            <button
              onClick={() => navigateMonth("next")}
              className="p-1 rounded-full hover:bg-gray-600 cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Calendar Body */}
        <div className="px-4 py-3">
          {/* Day Headers */}
          <div className="grid grid-cols-7 mb-2">
            {dayNames.map((day) => (
              <div
                key={day}
                className="text-center text-xs font-medium text-gray-500 py-1"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              const isSelected = isSelectedDate(day.date);
              const isToday =
                new Date().toDateString() === day.date.toDateString();

              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(day)}
                  disabled={!day.isAvailable}
                  className={`
                    w-8 h-8 text-xs rounded-md transition-all duration-200 flex items-center justify-center
                    ${
                      isSelected
                        ? "bg-black text-white font-bold"
                        : day.isAvailable
                        ? "text-gray-900 hover:bg-gray-100 cursor-pointer font-medium"
                        : day.isCurrentMonth
                        ? "text-gray-300 cursor-not-allowed"
                        : "text-gray-200 cursor-not-allowed"
                    }
                    ${isToday && !isSelected ? "bg-gray-100 font-bold" : ""}
                  `}
                >
                  {day.date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatePickerCalendar;
