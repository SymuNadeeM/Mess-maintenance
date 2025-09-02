import { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import DailyMealSelect from "./daily-meal-select";
import WeeklyMealSelect from "./weekly-meal-select";

const AutoMealPart = ({ onBack, onClose }) => {
  const [selectedTab, setSelectedTab] = useState("daily");
  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div className="flex items-center gap-2.5 p-3">
        <button onClick={onBack} className="p-2">
          <IoIosArrowRoundBack size={32} />
        </button>
        <h4 className="text-lg font-medium text-text-primary">
          Auto Meal Request
        </h4>
      </div>

      <div className="flex flex-grow flex-col">
        <div className="flex-grow overflow-y-auto">
          <div className="px-3 pb-3">
            <div className="flex h-10 w-fit items-center gap-6 rounded-tl-[8px] rounded-tr-[8px] bg-white p-3">
              {/* Daily Tab */}
              <div
                className="flex cursor-pointer items-center gap-3"
                onClick={() => setSelectedTab("daily")}
              >
                <div
                  className={`relative flex h-4 w-4 items-center justify-center rounded-full border ${
                    selectedTab === "daily"
                      ? "border-[#5B65F9]"
                      : "border-[#09114252]"
                  }`}
                >
                  {selectedTab === "daily" && (
                    <div className="h-2 w-2 rounded-full bg-[#5B65F9]"></div>
                  )}
                </div>
                <p
                  className={`font-sf-pro-display text-sm ${
                    selectedTab === "daily"
                      ? "text-text-primary"
                      : "text-gray-scale700"
                  }`}
                >
                  Daily
                </p>
              </div>

              {/* Weekly Tab */}
              <div
                className="flex cursor-pointer items-center gap-3"
                onClick={() => setSelectedTab("weekly")}
              >
                <div
                  className={`relative flex h-4 w-4 items-center justify-center rounded-full border ${
                    selectedTab === "weekly"
                      ? "border-[#5B65F9]"
                      : "border-[#09114252]"
                  }`}
                >
                  {selectedTab === "weekly" && (
                    <div className="h-2 w-2 rounded-full bg-[#5B65F9]"></div>
                  )}
                </div>
                <p
                  className={`font-sf-pro-display text-sm ${
                    selectedTab === "weekly"
                      ? "text-text-primary"
                      : "text-gray-scale700"
                  }`}
                >
                  Weekly
                </p>
              </div>
            </div>

            {/* Content Section */}
            <div className="rounded-b-[8px] rounded-tr-[8px] bg-white p-1">
              {selectedTab === "daily" ? (
                <DailyMealSelect />
              ) : (
                <WeeklyMealSelect />
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section (Always at Bottom) */}
        <div className="sticky bottom-0 flex w-full items-center justify-end gap-2 rounded-bl-2xl border-t border-[#091142]/[4%] bg-[#F1F1F4] py-6 pr-6">
          <button
            className="h-8 rounded bg-gray-overlay px-5 text-sm font-semibold text-text-primary hover:bg-gray-300 hover:underline"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="h-8 rounded bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-400 hover:underline"
            onClick={onClose}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AutoMealPart;
