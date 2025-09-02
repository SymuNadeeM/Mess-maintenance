import { IoIosArrowRoundBack } from "react-icons/io";
import LastRequestMeal from "./last-request-meal";

const LastRequestPart = ({ onBack, onClose }) => {
  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div className="flex items-center gap-2.5 p-3">
        <button onClick={onBack} className="p-2">
          <IoIosArrowRoundBack size={32} />
        </button>
        <h4 className="text-lg font-medium text-text-primary">
          Last Request Time
        </h4>
      </div>

      {/* Content */}
      <div className="flex flex-grow flex-col">
        <div className="flex-grow">
          <LastRequestMeal />
        </div>

        {/* Bottom Section (Always at Bottom) */}
        <div className="sticky bottom-0 flex w-full items-center justify-end gap-2 rounded-bl-2xl border-t border-[#091142]/[4%] bg-[#F1F1F4] py-6 pr-6 h-[81px]">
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

export default LastRequestPart;
