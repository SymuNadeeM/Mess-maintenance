import ToggleCheckbox from "@/components/shared/toggle-checkbox";
import { useState } from "react";
import info from "../../../assets/icons/info-color.svg";
import Dinner from "../../../assets/images/calendar/moon-night.svg";
import breakFast from "../../../assets/images/calendar/sun-icon.svg";
import Lunch from "../../../assets/images/calendar/sun-lunch.svg";
import ReusableTimePicker from "./reusable-time-picker";

const meals = [
  { id: "breakfast", label: "Breakfast", icon: breakFast },
  { id: "lunch", label: "Lunch", icon: Lunch },
  { id: "dinner", label: "Dinner", icon: Dinner },
];

const DailyMealSelect = () => {
  const [selectedTime, setSelectedTime] = useState({
    hour: 8,
    minute: 0,
    period: "AM",
  });

  const [selectedMeals, setSelectedMeals] = useState({});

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
    <div className="scrollbar-hide max-h-[calc(100vh-317px)] overflow-y-auto">
      <div className="p-1">
        <div className="space-y-1">
          {meals.map(({ id, label, icon }) => (
            <div key={id} className="rounded bg-surfaceLayer1">
              <div className="flex h-12 items-center justify-between gap-4 p-3">
                <div className="flex items-center gap-2">
                  <img src={icon} alt={label} />
                  <p className="text-sm text-text-primary">{label}</p>
                </div>
                {/* <Switch checked={selectedMeals[id] || false}
                  onChange={() => handleToggle(id)} /> */}
                <ToggleCheckbox
                  checked={selectedMeals[id] || false}
                  onChange={() => handleToggle(id)}
                />
              </div>

              {selectedMeals[id] && (
                <div className="flex items-center border-t border-gray-overlay p-3">
                  <ReusableTimePicker
                    initialTime={selectedTime}
                    onTimeChange={handlePickerChange}
                  />
                  <div className="mx-6 h-[104px] w-[2px] bg-gray-overlay"></div>
                  <div className="flex items-center gap-2">
                    <img src={info} alt="info" />
                    <div>
                      <p className="text-sm text-text-secondary">
                        Last request time
                      </p>
                      <p className="text-sm font-bold text-text-secondary">
                        08:00 AM
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DailyMealSelect;
