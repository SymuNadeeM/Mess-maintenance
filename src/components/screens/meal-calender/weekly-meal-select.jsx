import ToggleCheckbox from "@/components/shared/toggle-checkbox";
import { useState } from "react";
import { AiOutlineDown, AiOutlineUp } from "react-icons/ai";
import info from "../../../assets/icons/info-color.svg";
import Dinner from "../../../assets/images/calendar/moon-night.svg";
import breakFast from "../../../assets/images/calendar/sun-icon.svg";
import Lunch from "../../../assets/images/calendar/sun-lunch.svg";
import ReusableTimePicker from "./reusable-time-picker";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const meals = [
  { id: "breakfast", label: "Breakfast", icon: breakFast },
  { id: "lunch", label: "Lunch", icon: Lunch },
  { id: "dinner", label: "Dinner", icon: Dinner },
];

const WeeklyMealSelect = () => {
  // State for each day
  const [dayStates, setDayStates] = useState(() =>
    days.reduce((acc, day) => {
      acc[day] = {
        isVisible: false,
        selectedMeals: {},
        selectedMealTimes: {},
      };
      return acc;
    }, {}),
  );

  // Toggle meal selection div for a specific day
  const toggleDayVisibility = (day) => {
    setDayStates((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        isVisible: !prev[day].isVisible,
      },
    }));
  };

  // Toggle a meal for a specific day
  const handleToggleMeal = (day, mealId) => {
    setDayStates((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        selectedMeals: {
          ...prev[day].selectedMeals,
          [mealId]: !prev[day].selectedMeals[mealId],
        },
      },
    }));
  };

  // Handle time change for a meal on a specific day
  const handlePickerChange = (day, mealId, newTime) => {
    const formattedTime = `${newTime.hour}:${newTime.minute
      .toString()
      .padStart(2, "0")} ${newTime.period}`;
    setDayStates((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        selectedMealTimes: {
          ...prev[day].selectedMealTimes,
          [mealId]: formattedTime,
        },
      },
    }));
  };

  return (
    <div className="scrollbar-hide max-h-[calc(100vh-317px)] overflow-y-auto">
      <div className="space-y-1">
        {days.map((day) => (
          <div key={day} className="">
            {/* Header for the day */}
            <div className="group">
              <div
                className="w-full cursor-pointer rounded border border-transparent bg-surfaceLayer1 p-4 group-hover:border-primary group-hover:bg-[#5B65F90A]"
                onClick={() => toggleDayVisibility(day)}
              >
                <div className="flex w-full items-center justify-between gap-6">
                  <p className="text-text-primary group-hover:text-primary">
                    {day}
                  </p>

                  {dayStates[day].isVisible ? (
                    <AiOutlineUp
                      size={18}
                      className="text-text-secondary group-hover:text-text-primary"
                    />
                  ) : (
                    <AiOutlineDown
                      size={18}
                      className="group-hover:text-text-primary"
                    />
                  )}
                </div>

                {/* Display selected times if available */}
                {Object.keys(dayStates[day].selectedMealTimes).length > 0 && (
                  <div className="mt-2 flex items-center">
                    <p className="text-sm text-text-secondary">
                      {meals
                        .filter(
                          ({ id }) => dayStates[day].selectedMealTimes[id],
                        )
                        .map(
                          ({ id, label }) =>
                            `${label} - ${dayStates[day].selectedMealTimes[id]}`,
                        )
                        .join(" | ")}
                    </p>
                  </div>
                )}
              </div>
            </div>
            {/* Meal selection for the day */}
            {dayStates[day].isVisible && (
              <div className="grid w-full grid-cols-3 gap-1 bg-surfaceLayer1 p-1">
                {meals.map(({ id, label, icon }) => (
                  <div key={id} className="flex flex-col">
                    <div className="flex items-center gap-4 bg-white p-3">
                      <ToggleCheckbox
                        checked={dayStates[day].selectedMeals[id] || false}
                        onChange={() => handleToggleMeal(day, id)}
                      />
                      <div className="flex items-center gap-2">
                        <img src={icon} alt={label} />
                        <p className="text-sm text-text-primary">{label}</p>
                      </div>
                    </div>
                    {dayStates[day].selectedMeals[id] && (
                      <div className="bg-white p-3">
                        <div className="border-t border-gray-overlay">
                          <ReusableTimePicker
                            initialTime={{ hour: 8, minute: 0, period: "AM" }}
                            onTimeChange={(newTime) =>
                              handlePickerChange(day, id, newTime)
                            }
                          />
                        </div>
                        <div className="my-3 h-[1px] w-full bg-gray-overlay"></div>
                        <div className="flex items-center gap-2">
                          <img src={info} alt="info" />
                          <div>
                            <p className="text-sm text-text-secondary">
                              Last request time
                            </p>
                            <p className="text-sm font-bold text-text-secondary">
                              {dayStates[day].selectedMealTimes[id] ||
                                "08:00 AM"}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyMealSelect;
