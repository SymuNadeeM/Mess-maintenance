import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { format } from "date-fns";
import { Moon, Sun, UtensilsCrossed } from "lucide-react";
import MealItem from "./meal-item";

export function MealModal({
  isOpen,
  onClose,
  selectedDate,
  meals,
  onMealChange,
}) {
  if (!selectedDate) return null;

  const mealTypes = [
    { type: "breakfast", name: "Breakfast", icon: <Sun className="h-4 w-4" /> },
    {
      type: "lunch",
      name: "Lunch",
      icon: <UtensilsCrossed className="h-4 w-4" />,
    },
    { type: "dinner", name: "Dinner", icon: <Moon className="h-4 w-4" /> },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="font-bold text-[#091142]">
            Set your meal
          </DialogTitle>
        </DialogHeader>
        <div>
          <p className="text-sm text-[#757995]">
            Turn on the switch to request a meal, then pick how many you want.
          </p>
          <h4 className="mt-8 text-base font-medium text-[#091142]">
            {format(selectedDate, "EEEE, dd MMMM yyyy")}
          </h4>
          <div className="mt-2 space-y-1">
            {mealTypes.map((meal) => (
              <MealItem
                key={meal.type}
                mealType={meal.type}
                mealName={meal.name}
                mealIcon={meal.icon}
                mealCount={meals[meal.type]}
                onMealChange={onMealChange}
              />
            ))}
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            onClick={onClose}
            className="h-8 min-w-[72px] rounded-[4px] px-5"
          >
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
