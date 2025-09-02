import { format, isAfter, startOfDay } from "date-fns";
import { Moon, Sun, UtensilsCrossed } from "lucide-react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";

import { Button } from "@/components/ui/button";
import { useMealCalendar } from "@/hooks/use-meal-calender";
import { cn } from "@/lib/utils";
import { useSelector } from "react-redux";
import { MealModal } from "./meal-modal";
import SetMealListModal from "./set-meal-list-modal";

export function MonthOfCalender({ view }) {
  const {
    currentDate,
    selectedDate,
    isModalOpen,
    daysOfWeek,
    daysOfWeekShortForm,
    isSameDay,
    navigateMonth,
    handleDayClick,
    handleMealChange,
    getMealsForDate,
    shouldShowMeals,
    generateCalendarDays,
    setIsModalOpen,
  } = useMealCalendar();

  const handleDayClickWithModal = (date) => {
    handleDayClick(date);
    setIsModalOpen(true);
  };

  const allMeals = useSelector((state) => state.meals);

  return (
    <div className="overflow-auto rounded-b-[8px] rounded-tr-[8px] bg-white p-4">
      {/* Calendar Header */}
      <div className="flex items-center justify-center gap-8 p-4">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full border border-primary text-[#1A184E]"
          onClick={() => navigateMonth("prev")}
        >
          <HiArrowLeft className="h-4 w-4" />
        </Button>
        <h2 className="min-w-[150px] text-center text-lg text-[#1A184E]">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full border border-primary text-[#1A184E]"
          onClick={() => navigateMonth("next")}
        >
          <HiArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Week Days */}
      <div className="grid h-[42px] grid-cols-7 divide-x-[1px] border-x border-t">
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="hidden h-full items-center justify-center text-center text-sm text-[#1A184E] lg:inline-flex"
          >
            {day}
          </div>
        ))}
        {daysOfWeekShortForm.map((day) => (
          <div
            key={day}
            className="inline-flex h-full items-center justify-center text-center text-sm text-[#1A184E] lg:hidden"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 grid-rows-6">
        {generateCalendarDays().map((day, index) => {
          const dayMeals = getMealsForDate(day.date);
          const isToday = isSameDay(day.date, new Date());
          const isCurrentMonth = day.date.getMonth() === currentDate.getMonth();
          const isInFuture = isAfter(
            startOfDay(day.date),
            startOfDay(new Date()),
          );
          const showMeals = shouldShowMeals(day.date, dayMeals);
          const everyoneMeals = allMeals[format(day.date, "yyyy-MM-dd")] || {};

          return (
            <div
              key={index}
              className={cn(
                "group relative min-h-[84px] cursor-pointer border p-2 transition-colors 2xl:p-3",
                !isCurrentMonth && "bg-[#0911420A] text-[#757995]",
                !isInFuture && "bg-[#0911420A] text-[#757995]",
                isCurrentMonth && isInFuture && "bg-white text-foreground",
                isToday && "rounded border-[#F3993F] bg-[#E57B100A]",
                "hover:bg-[#5B65F90A] hover:text-foreground",
              )}
              onClick={() => handleDayClickWithModal(day.date)}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "text-base font-normal lg:text-lg 2xl:text-2xl",
                    isToday && "font-medium text-[#E57B10]",
                  )}
                >
                  {format(day.date, "dd")}
                </span>
                {isToday && (
                  <span className="hidden font-medium text-[#E57B10] md:inline-block md:text-[8px] lg:text-[10px]">
                    TODAY
                  </span>
                )}
              </div>

              {/* Show meals for 'only-me' */}
              {view === "only-me" && showMeals && (
                <div className="mt-4 inline-flex flex-wrap gap-0.5 text-[#091142] 2xl:gap-1">
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#0911420A] px-1 py-0.5 2xl:px-2 2xl:py-1">
                    <Sun className="h-2 w-2 2xl:h-3 2xl:w-3" />
                    <span className="text-[8px] 2xl:text-xs">
                      {dayMeals.breakfast}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#0911420A] px-1 py-0.5 2xl:px-2 2xl:py-1">
                    <UtensilsCrossed className="h-2 w-2 2xl:h-3 2xl:w-3" />
                    <span className="text-[8px] 2xl:text-xs">
                      {dayMeals.lunch}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#0911420A] px-1 py-0.5 2xl:px-2 2xl:py-1">
                    <Moon className="h-2 w-2 2xl:h-3 2xl:w-3" />
                    <span className="text-[8px] 2xl:text-xs">
                      {dayMeals.dinner}
                    </span>
                  </div>
                </div>
              )}

              {/* Show meals count for 'everyone' */}
              {view === "everyone" && !isInFuture && everyoneMeals && (
                <div className="mt-4 inline-flex flex-wrap gap-0.5 text-[#091142] 2xl:gap-1">
                  {/* Breakfast */}
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#0911420A] px-1 py-0.5 2xl:px-2 2xl:py-1">
                    <Sun className="h-2 w-2 2xl:h-3 2xl:w-3" />
                    <span className="text-[8px] 2xl:text-xs">
                      {everyoneMeals.breakfast
                        ? everyoneMeals.breakfast.length
                        : 0}
                    </span>
                  </div>
                  {/* Lunch */}
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#0911420A] px-1 py-0.5 2xl:px-2 2xl:py-1">
                    <UtensilsCrossed className="h-2 w-2 2xl:h-3 2xl:w-3" />
                    <span className="text-[8px] 2xl:text-xs">
                      {everyoneMeals.lunch ? everyoneMeals.lunch.length : 0}
                    </span>
                  </div>
                  {/* Dinner */}
                  <div className="inline-flex items-center gap-1 rounded-md bg-[#0911420A] px-1 py-0.5 2xl:px-2 2xl:py-1">
                    <Moon className="h-2 w-2 2xl:h-3 2xl:w-3" />
                    <span className="text-[8px] 2xl:text-xs">
                      {everyoneMeals.dinner ? everyoneMeals.dinner.length : 0}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Modal Handling */}
      {isModalOpen && view === "only-me" && (
        <MealModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          selectedDate={selectedDate}
          meals={
            selectedDate
              ? getMealsForDate(selectedDate)
              : { breakfast: 0, lunch: 0, dinner: 0 }
          }
          onMealChange={handleMealChange}
        />
      )}

      {isModalOpen && view === "everyone" && (
        <SetMealListModal
          onClose={() => setIsModalOpen(false)}
          selectedDate={selectedDate}
        />
      )}
    </div>
  );
}
