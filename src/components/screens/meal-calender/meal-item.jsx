import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

// Reusable component for each meal type

const MealItem = ({
  mealType,
  mealName,
  mealIcon,
  mealCount,
  onMealChange,
}) => (
  <div className="flex h-12 items-center justify-between rounded-[6px] bg-[#0911420A] px-3 py-2">
    <div className="flex items-center gap-4">
      <Switch
        checked={mealCount > 0}
        onCheckedChange={(checked) => onMealChange(mealType, checked ? 1 : 0)}
      />
      <div className="flex items-center gap-2">
        {mealIcon}
        <span className="text-sm text-[#091142]">{mealName}</span>
      </div>
    </div>
    <div className="flex items-center gap-4">
      {mealCount > 0 && (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className={cn(
              "h-8 w-8 rounded-[4px]",
              mealCount === 1
                ? "pointer-events-none bg-transparent"
                : "border-primary bg-white",
            )}
            onClick={() => onMealChange(mealType, Math.max(0, mealCount - 1))}
          >
            <Minus />
          </Button>
          <span className="inline-flex h-8 w-12 items-center justify-center rounded border border-[#09114214] bg-white text-center text-sm shadow">
            {mealCount}
          </span>
          <Button
            variant="outline"
            size="sm"
            className={cn("h-8 w-8 rounded-[4px] border-primary bg-white")}
            onClick={() => onMealChange(mealType, mealCount + 1)}
          >
            <Plus />
          </Button>
        </div>
      )}
    </div>
  </div>
);

export default MealItem;
