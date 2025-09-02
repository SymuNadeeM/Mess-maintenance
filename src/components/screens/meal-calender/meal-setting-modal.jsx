import { motion } from "framer-motion";
import { useState } from "react";
import { FaChevronRight } from "react-icons/fa6";
import closeIcon from "../../../assets/icons/close-icon.svg";
import AutoMealPart from "./auto-meal-part";
import LastRequestPart from "./last-request-part";

const MealSettingModal = ({ onClose }) => {
  const [selectedOption, setSelectedOption] = useState("initial");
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
        className="flex h-full w-[660px] flex-col rounded-bl-2xl rounded-tl-2xl bg-white"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-6 rounded-tl-2xl bg-gradient-to-r from-[#5B65F9] to-[#A0B5FF] py-6 pl-6 pr-3">
          <div className="space-y-2">
            <h5 className="font-sf-pro-display text-xl font-bold leading-none text-white">
              Meal settings
            </h5>
            <p className="text-sm text-[#FFFFFFB8]">
              Meal Settings lets users personalize meal preferences, dietary
              needs, and portion sizes for a tailored dining experience.
            </p>
          </div>
          <button onClick={onClose}>
            <img src={closeIcon} alt="closeIcon" />
          </button>
        </div>

        <div className="h-full">
          {/* Show this initially */}

          {selectedOption === "initial" && (
            <div className="flex h-full flex-col">
              {/* Scrollable Content */}
              <div className="flex-grow overflow-y-auto p-6">
                <div className="space-y-1">
                  {/* Auto Meal button */}
                  <div
                    className="group flex cursor-pointer items-start justify-between border border-transparent bg-[#F7F7F9] py-6 pl-6 pr-4 duration-300 hover:border-primary"
                    onClick={() => setSelectedOption("autoMeal")}
                  >
                    <div>
                      <h4 className="text-lg font-medium text-text-primary group-hover:text-primary-700">
                        Auto Meal Request
                      </h4>
                      <p className="text-sm leading-4 text-text-secondary">
                        Set your meal requests to auto-submit at your chosen
                        time for a hassle-free meal experience.
                      </p>
                    </div>
                    <FaChevronRight className="mr-2 h-6 w-8 text-text-secondary" />
                  </div>
                  {/* Last Request button */}
                  <div
                    className="group flex cursor-pointer items-start justify-between border border-transparent bg-[#F7F7F9] py-6 pl-6 pr-4 duration-300 hover:border-primary"
                    onClick={() => setSelectedOption("lastRequest")}
                  >
                    <div>
                      <h4 className="text-lg font-medium text-text-primary group-hover:text-primary-700">
                        Last Request Time
                      </h4>
                      <p className="text-sm leading-4 text-text-secondary">
                        Set a time limit for meal requests.
                      </p>
                    </div>
                    <FaChevronRight className="mr-2 h-6 w-8 text-text-secondary" />
                  </div>
                </div>
              </div>

              {/* Bottom Part (Always at Bottom) */}
              <div className="flex w-full items-center justify-end gap-2 rounded-bl-2xl border-t border-[#091142]/[4%] bg-[#F1F1F4] py-6 pr-6">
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
                  Done
                </button>
              </div>
            </div>
          )}

          {/* Auto Meal description */}
          {selectedOption === "autoMeal" && (
            <AutoMealPart
              onClose={onClose}
              onBack={() => setSelectedOption("initial")}
            />
          )}

          {/* Last Request description */}
          {selectedOption === "lastRequest" && (
            <LastRequestPart
              onClose={onClose}
              onBack={() => setSelectedOption("initial")}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default MealSettingModal;
