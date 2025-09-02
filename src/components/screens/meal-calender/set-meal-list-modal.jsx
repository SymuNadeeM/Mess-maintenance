import { mealTakers } from "@/data/meal-takers-data";
import { resetMeals, toggleMeal } from "@/features/meal/meal-slice";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import closeIcon from "../../../assets/icons/close-icon.svg";

const SetMealListModal = ({ onClose, selectedDate }) => {
  const dispatch = useDispatch();
  const allMeals = useSelector((state) => state.meals);
  const dateKey = format(selectedDate, "yyyy-MM-dd");
  const existingMeals = allMeals[dateKey] || {
    breakfast: [],
    lunch: [],
    dinner: [],
  };

  // Initialize mealState with existing selections
  const [mealState, setMealState] = useState(
    mealTakers.map((taker) => ({
      id: taker.id,
      breakfast: existingMeals.breakfast.includes(taker.id),
      lunch: existingMeals.lunch.includes(taker.id),
      dinner: existingMeals.dinner.includes(taker.id),
    })),
  );

  // Initialize allChecked based on existing selections
  const [allChecked, setAllChecked] = useState({
    breakfast: existingMeals.breakfast.length === mealTakers.length,
    lunch: existingMeals.lunch.length === mealTakers.length,
    dinner: existingMeals.dinner.length === mealTakers.length,
  });

  const handleIndividualChange = (id, mealType) => {
    const updated = mealState.map((row) =>
      row.id === id ? { ...row, [mealType]: !row[mealType] } : row,
    );
    setMealState(updated);

    const allSelected = updated.every((row) => row[mealType]);
    setAllChecked((prev) => ({ ...prev, [mealType]: allSelected }));

    // Dispatch toggleMeal with formatted date
    dispatch(
      toggleMeal({
        date: format(selectedDate, "yyyy-MM-dd"),
        mealType,
        mealId: id,
      }),
    );
  };

  const handleHeaderToggle = (mealType) => {
    const newValue = !allChecked[mealType];
    const updated = mealState.map((row) => ({
      ...row,
      [mealType]: newValue,
    }));
    setMealState(updated);
    setAllChecked((prev) => ({ ...prev, [mealType]: newValue }));

    // First reset the meals for this date and meal type
    dispatch(resetMeals({ date: format(selectedDate, "yyyy-MM-dd") }));

    // Then add all selected meals
    if (newValue) {
      mealState.forEach((taker) => {
        dispatch(
          toggleMeal({
            date: format(selectedDate, "yyyy-MM-dd"),
            mealType,
            mealId: taker.id,
          }),
        );
      });
    }
  };

  const handleDone = () => {
    // Reset meals for this specific date
    dispatch(resetMeals({ date: format(selectedDate, "yyyy-MM-dd") }));

    // Add selected meals
    mealState.forEach((item) => {
      ["breakfast", "lunch", "dinner"].forEach((meal) => {
        if (item[meal]) {
          dispatch(
            toggleMeal({
              date: format(selectedDate, "yyyy-MM-dd"),
              mealType: meal,
              mealId: item.id,
            }),
          );
        }
      });
    });

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-[#1d225e] bg-opacity-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-[660px] flex-col overflow-hidden rounded-bl-2xl rounded-tl-2xl bg-white"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-6 rounded-tl-2xl bg-gradient-to-r from-[#5B65F9] to-[#A0B5FF] py-6 pl-6 pr-3">
          <div className="space-y-2">
            <h5 className="font-sf-pro-display text-xl font-bold leading-none text-white">
              Set meal list
            </h5>
            <p className="text-sm text-[#FFFFFFB8]">
              {format(selectedDate, "EEEE, dd MMMM yyyy")} | 17 People
            </p>
          </div>
          <button onClick={onClose}>
            <img src={closeIcon} alt="closeIcon" />
          </button>
        </div>

        {/* Table Container */}
        <div className="flex-1 overflow-hidden">
          <div className="flex h-full flex-col">
            <div className="scrollbar-hide max-h-[calc(100vh-233px)] overflow-y-auto">
              <table className="w-full border-collapse">
                <thead className="sticky top-0 z-10 bg-[#dee7ff]">
                  <tr className="text-left">
                    <th className="py-3 pl-6 pr-3 text-sm font-medium text-gray-scale700">
                      #
                    </th>
                    <th className="w-[42%] p-3 text-sm font-medium text-gray-scale700">
                      Meal Takers
                    </th>
                    {["breakfast", "lunch", "dinner"].map((meal) => (
                      <th
                        key={meal}
                        className="p-3 text-sm font-medium text-gray-scale700"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={meal}
                            className="checkbox-style"
                            checked={allChecked[meal]}
                            onChange={() => handleHeaderToggle(meal)}
                          />
                          <label
                            htmlFor={meal}
                            className="cursor-pointer capitalize"
                          >
                            {meal}
                          </label>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mealTakers.map((taker) => {
                    const state = mealState.find((row) => row.id === taker.id);
                    return (
                      <tr
                        key={taker.id}
                        className="border-b border-[#e5e7eb] duration-300 hover:bg-gray-50"
                      >
                        <td className="py-4 pl-6 pr-3 text-text-primary">
                          {taker.id}
                        </td>
                        <td className="w-[42%] px-3 py-4 text-text-primary">
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full">
                              <img src={taker.imgSrc} alt={taker.id} />
                            </div>
                            {taker.name}
                          </div>
                        </td>
                        {["breakfast", "lunch", "dinner"].map((meal) => (
                          <td key={meal} className="px-3 py-4">
                            <input
                              type="checkbox"
                              className="checkbox-style"
                              checked={state?.[meal] || false}
                              onChange={() =>
                                handleIndividualChange(taker.id, meal)
                              }
                            />
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto">
          <div className="h-[56px] w-full bg-white p-2">
            <div className="flex items-center justify-between bg-secondaryOverlay1 px-4 py-2">
              <p className="text-sm font-medium text-text-primary">
                Total Requested Meal
              </p>
              <div className="flex items-center gap-6">
                {["breakfast", "lunch", "dinner"].map((meal) => {
                  const count = mealState.filter((item) => item[meal]).length;

                  return (
                    <div key={meal} className="flex items-center gap-2">
                      <div className="flex h-6 w-[29px] items-center justify-center rounded bg-gray-overlay">
                        <p className="text-sm font-medium text-text-primary">
                          {count}
                        </p>
                      </div>
                      <p className="text-sm font-medium capitalize text-text-primary">
                        {meal}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex h-[81px] w-full items-center justify-end gap-2 rounded-bl-2xl border-t border-[#091142]/[4%] bg-[#F1F1F4] py-6 pr-6">
            <button
              className="h-8 rounded bg-gray-overlay px-5 text-sm font-semibold text-text-primary hover:bg-gray-300 hover:underline"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className="h-8 rounded bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-400 hover:underline"
              onClick={handleDone}
            >
              Done
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SetMealListModal;
