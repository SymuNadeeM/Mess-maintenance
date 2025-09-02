import { motion } from "framer-motion";
import closeIcon from "../../../assets/icons/close-icon.svg";
import ReceivedModalPersonalInfo from "./receive-modal-personal-info";

const ReceivedPersonModal = ({ item, onClose }) => {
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
        {/* Top Section */}
        <div className="flex shrink-0 items-start justify-between gap-6 rounded-tl-2xl bg-gradient-to-r from-[#5B65F9] to-[#A0B5FF] py-6 pl-6 pr-3">
          <div className="space-y-2">
            <h5 className="font-sf-pro-display text-xl font-bold leading-none text-white">
              Received Payment Info
            </h5>
            <p className="text-sm text-[#FFFFFFB8]">
              {item.from.map((f) => f.f_name)} | ID: <span>{item.txn}</span>
            </p>
          </div>
          <button onClick={onClose}>
            <img src={closeIcon} alt="closeIcon" />
          </button>
        </div>

        {/* Middle (Scrollable) Section */}
        <div className="flex-grow overflow-y-auto p-6">
          <ReceivedModalPersonalInfo item={item} />
          
        </div>

        {/* Bottom Section (Fixed) */}
        <div className="shrink-0">
          <div className="flex items-center gap-3 bg-secondaryLight px-6 py-4 border-t border-b border-[#F3993F]">
            <h4 className="text-xl font-bold text-text-primary">
              {item.amount} ৳
            </h4>
            <p className="text-text-primary">Outstanding Payments</p>
          </div>

          <div className="flex h-20 w-full items-center justify-end rounded-bl-2xl border-t border-[#091142]/[4%] bg-[#F1F1F4] py-6 pr-6">
            <button
              className="h-8 rounded bg-primary px-5 text-sm font-semibold text-white"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReceivedPersonModal;
