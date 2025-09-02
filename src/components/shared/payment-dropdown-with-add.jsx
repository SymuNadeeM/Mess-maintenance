import { Check, ChevronDown, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import checkmarkIcon from "../../assets/icons/received/check-icon.svg";

const PaymentMethodDropdownWithAdd = ({ options }) => {
  const [paymentOptions, setPaymentOptions] = useState(options); // Store payment options
  const [selected, setSelected] = useState(options[0]); // Default selection
  const [showDropdown, setShowDropdown] = useState(false);
  const [newOption, setNewOption] = useState("");
  const [isAddingNew, setIsAddingNew] = useState(false);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    setSelected(option);
    setShowDropdown(false);
    setIsAddingNew(false);
  };

  const handleAddNewOption = () => {
    if (newOption.trim() && !paymentOptions.includes(newOption)) {
      const updatedOptions = [...paymentOptions, newOption];
      setPaymentOptions(updatedOptions); // Update list with new option
      setSelected(newOption); // Select the new option
      setNewOption("");
    }
    setIsAddingNew(false);
    setShowDropdown(false);
  };

  // Close the dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Dropdown Input Field */}
      <div className="flex h-8 w-full rounded border border-gray-scale200 bg-white">
        <div
          className="flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded border-b border-gray-scale400 bg-white px-2"
          onClick={() => !isAddingNew && setShowDropdown(!showDropdown)}
        >
          {isAddingNew ? (
            <input
              type="text"
              value={newOption}
              onChange={(e) => setNewOption(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
              placeholder="Enter new payment mode"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddNewOption();
                }
              }}
            />
          ) : (
            <span>{selected}</span>
          )}
          {isAddingNew ? (
            <Check
              className="h-4 w-4 cursor-pointer text-green-500"
              onClick={handleAddNewOption}
            />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-500" />
          )}
        </div>
      </div>

      {/* Dropdown List */}
      {showDropdown && (
        <div className="dropdown-box-shadow absolute left-0 z-10 mt-[2px] w-full rounded-[8px] border border-gray-dashColor bg-white p-1 shadow-lg">
          {paymentOptions.map((option) => (
            <div
              key={option}
              onClick={() => handleSelect(option)}
              className={`flex h-8 cursor-pointer items-center justify-between rounded py-1 pl-3 pr-2 text-sm hover:underline ${
                selected === option
                  ? "bg-primary-100 text-foreground"
                  : "text-gray-scale700 hover:bg-gray-50"
              }`}
            >
              {option}
              {selected === option && (
                <img src={checkmarkIcon} alt="checkmarkIcon" />
              )}
            </div>
          ))}

          {/* Add New Payment Mode Button */}
          {!isAddingNew && (
            <button
              onClick={() => {
                setIsAddingNew(true);
                setShowDropdown(false);
              }}
              className="mt-[2px] flex h-8 w-full items-center justify-center gap-1 rounded border-t border-dashed px-3 py-1 text-primary hover:bg-gray-50"
            >
              <Plus className="h-4 w-4" /> Create new payment mode
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentMethodDropdownWithAdd;
