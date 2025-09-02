import { useEffect, useState } from "react";
import downButton from "../../../assets/icons/down-icon-meal.svg";
import upButton from "../../../assets/icons/up-icon-meal.svg";

const ReusableTimePicker = ({
  initialTime = { hour: 8, minute: 0, period: "AM" },
  onTimeChange,
}) => {
  // Local state for time
  const [time, setTime] = useState(initialTime);

  // Whenever the local time changes, we call the callback if provided
  useEffect(() => {
    if (onTimeChange) {
      onTimeChange(time);
    }
  }, [time, onTimeChange]);

  const handleTimeChange = (field, direction) => {
    setTime((prev) => {
      const updatedTime = { ...prev };

      if (field === "hour") {
        updatedTime.hour =
          direction === "up"
            ? (updatedTime.hour % 12) + 1
            : updatedTime.hour - 1 || 12;
      } else if (field === "minute") {
        updatedTime.minute =
          direction === "up"
            ? (updatedTime.minute + 5) % 60
            : (updatedTime.minute - 5 + 60) % 60;
      } else if (field === "period") {
        updatedTime.period = updatedTime.period === "AM" ? "PM" : "AM";
      }

      return updatedTime;
    });
  };

  return (
    <div className="">
      <div className="mt-3 flex items-center gap-3">
        {["hour", "minute", "period"].map((field) => (
          <div key={field} className="flex flex-col items-center gap-1">
            <button onClick={() => handleTimeChange(field, "up")}>
              <img src={upButton} alt="up" />
            </button>
            <div className="flex h-8 w-12 items-center justify-center rounded border border-gray-scale200 bg-white">
              <p className="text-sm text-foreground">
                {field === "hour"
                  ? time.hour.toString().padStart(2, "0")
                  : field === "minute"
                  ? time.minute.toString().padStart(2, "0")
                  : time.period}
              </p>
            </div>
            <button onClick={() => handleTimeChange(field, "down")}>
              <img src={downButton} alt="down" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReusableTimePicker;
