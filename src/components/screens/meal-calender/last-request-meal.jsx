import ToggleCheckbox from "@/components/shared/toggle-checkbox";
import { useState } from "react";
import Dinner from "../../../assets/images/calendar/moon-night.svg";
import breakFast from "../../../assets/images/calendar/sun-icon.svg";
import Lunch from "../../../assets/images/calendar/sun-lunch.svg";
import ReusableTimePicker from "./reusable-time-picker";

const meals = [
  { id: "breakfast", label: "Breakfast", icon: breakFast },
  { id: "lunch", label: "Lunch", icon: Lunch },
  { id: "dinner", label: "Dinner", icon: Dinner },
];

const LastRequestMeal = () => {
  const [selectedTime, setSelectedTime] = useState({
    hour: 8,
    minute: 0,
    period: "AM",
  });

  // State for toggle status of each meal
  const [selectedMeals, setSelectedMeals] = useState({});

  // Handle toggle change for each meal
  const handleToggle = (mealId) => {
    setSelectedMeals((prev) => ({
      ...prev,
      [mealId]: !prev[mealId],
    }));
  };

  const handlePickerChange = (newTime) => {
    setSelectedTime(newTime);
    console.log("Time updated:", newTime);
  };

  return (
    <div className="scrollbar-hide h-[calc(100vh-267px)] overflow-y-auto">
      <div className="px-6 pb-6">
        <div className="space-y-1">
          {meals.map(({ id, label, icon }) => (
            <div key={id} className="rounded bg-white">
              <div className="flex h-12 items-center justify-between gap-4 p-3">
                <div className="flex items-center gap-2">
                  <img src={icon} alt={label} />
                  <p className="text-sm text-text-primary">{label}</p>
                </div>
                <ToggleCheckbox
                  checked={selectedMeals[id] || false}
                  onChange={() => handleToggle(id)}
                />
              </div>
              {selectedMeals[id] && (
                <div className="p-3 border-t border-gray-overlay">
                  <ReusableTimePicker
                    initialTime={selectedTime}
                    onTimeChange={handlePickerChange}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LastRequestMeal;
