import {
  addMonths,
  format,
  isAfter,
  isSameDay,
  startOfDay,
  subMonths,
} from "date-fns";
import { useState } from "react";

export function useMealCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dayMeals, setDayMeals] = useState({});

  // Remove console.log(view)

  const daysOfWeek = [
    "Saturday",
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];
  const daysOfWeekShortForm = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

  const navigateMonth = (direction) => {
    setCurrentDate(
      direction === "prev"
        ? subMonths(currentDate, 1)
        : addMonths(currentDate, 1),
    );
  };

  const handleDayClick = (date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const handleMealChange = (meal, value) => {
    if (!selectedDate) return;
    const dateKey = format(selectedDate, "yyyy-MM-dd");
    setDayMeals((prev) => ({
      ...prev,
      [dateKey]: {
        breakfast: prev[dateKey]?.breakfast || 0,
        lunch: prev[dateKey]?.lunch || 0,
        dinner: prev[dateKey]?.dinner || 0,
        [meal]: value,
      },
    }));
  };

  const getMealsForDate = (date) => {
    const dateKey = format(date, "yyyy-MM-dd");
    return (
      dayMeals[dateKey] || {
        breakfast: 0,
        lunch: 0,
        dinner: 0,
      }
    );
  };

  const shouldShowMeals = (date, meals) => {
    const today = startOfDay(new Date());
    const isInFuture = isAfter(startOfDay(date), today);
    const hasMeals = Object.values(meals).some((value) => value > 0);
    const hasAnyMealSet = dayMeals[format(date, "yyyy-MM-dd")] !== undefined;
    return !isInFuture || hasMeals || hasAnyMealSet;
  };

  const generateCalendarDays = () => {
    const firstDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1,
    );
    const lastDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0,
    );
    const startingDayIndex = firstDayOfMonth.getDay();
    const totalDays = lastDayOfMonth.getDate();
    const days = [];
    const previousMonthDays = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      0,
    ).getDate();

    // Add days from the previous month
    for (let i = startingDayIndex - 1; i >= 0; i--) {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        previousMonthDays - i,
      );
      days.push({ date });
    }

    // Add days from the current month
    for (let i = 1; i <= totalDays; i++) {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        i,
      );
      days.push({ date });
    }

    // Add days from the next month
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        i,
      );
      days.push({ date });
    }

    return days;
  };

  return {
    currentDate,
    selectedDate,
    isModalOpen,
    dayMeals,
    daysOfWeek,
    daysOfWeekShortForm,
    isSameDay,
    navigateMonth,
    handleDayClick,
    handleMealChange,
    getMealsForDate,
    shouldShowMeals,
    generateCalendarDays,
    setSelectedDate,
    setIsModalOpen,
  };
}
