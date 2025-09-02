import MealSettingModal from "@/components/screens/meal-calender/meal-setting-modal";
import { MonthOfCalender } from "@/components/screens/meal-calender/month-of-calender";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings } from "lucide-react";
import { useState } from "react";

const MealCalendarPage = () => {
  const [ismealSetting, setMealSetting] = useState(false);
  const [currentTab, setCurrentTab] = useState("everyone");

  return (
    <div>
      <div className="page-head-shadow flex h-16 w-full items-center justify-between border-b bg-white px-4">
        <h2 className="text-base font-semibold text-foreground xl:text-2xl">
          Meal Calendar
        </h2>
        <Button
          onClick={() => setMealSetting(true)}
          variant="outline"
          className="flex h-8 min-w-[81px] items-center gap-1 rounded border-primary bg-transparent px-5 text-sm hover:bg-primary-100 hover:underline"
        >
          <Settings size={22} /> Meal Settings
        </Button>
      </div>

      <div className="h-[calc(100vh-104px)] overflow-y-auto p-4 lg:p-8">
        <Tabs
          defaultValue="everyone"
          value={currentTab}
          onValueChange={setCurrentTab}
        >
          <TabsList className="bg-white">
            <TabsTrigger value="everyone">Everyone</TabsTrigger>
            <TabsTrigger value="only-me">Only Me</TabsTrigger>
          </TabsList>

          <TabsContent value="everyone" className="mt-0">
            <MonthOfCalender view="everyone" />
          </TabsContent>
          <TabsContent value="only-me" className="mt-0">
            <MonthOfCalender view="only-me" />
          </TabsContent>
        </Tabs>
      </div>

      {ismealSetting && (
        <MealSettingModal onClose={() => setMealSetting(false)} />
      )}
      
    </div>
  );
};

export default MealCalendarPage;
