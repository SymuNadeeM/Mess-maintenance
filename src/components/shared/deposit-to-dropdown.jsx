import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import checkmarkIcon from "../../assets/icons/received/check-icon.svg";
import searchIcon from "../../assets/icons/received/search-icon.svg";

const DepositToDropdown = () => {
  const options = {
    Cash: ["Petty Cash", "Undeposited Funds"],
    Bank: ["bKash", "EBL Current Account"],
  };

  const [selected, setSelected] = useState("Petty Cash");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    setSelected(option);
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
      <div className="flex h-8 w-full rounded border-b-0 border-l border-r border-t border-gray-scale200 bg-white">
        <div
          className="flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded border-b border-gray-scale400 bg-white px-2"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <span className="text-sm">{selected}</span>
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </div>
      </div>

      {/* Dropdown List */}
      {showDropdown && (
        <div className="absolute left-0 z-10 mt-2 w-full rounded border bg-white p-1 shadow-lg">
          <div className="w-full rounded-tl rounded-tr bg-background p-2">
            <div className="flex h-8 w-full rounded border-b-0 border-l border-r border-t border-gray-scale200 bg-white">
              <div className="flex h-8 w-full cursor-pointer items-center justify-between gap-2.5 rounded border-b border-gray-scale400 bg-white pl-3 pr-[9px] py-2.5">
                <input type="text" className="w-full h-full outline-none bg-transparent text-sm placeholder:text-gray-scale500A" placeholder="Search" />
                <img src={searchIcon} alt="searchIcon" />
              </div>
            </div>
          </div>
          <div className="scrollbar-hide h-[150px] overflow-y-auto">
            {Object.entries(options).map(([category, items]) => (
              <div key={category}>
                <div className="flex items-center gap-2 py-1 font-medium text-gray-600">
                  <div className="mx-2 h-[1px] w-full bg-gray-300"></div>
                  <p>{category}</p>
                  <div className="mx-2 h-[1px] w-full bg-gray-300"></div>
                </div>
                <div>
                  {items.map((option) => (
                    <div
                      key={option}
                      onClick={() => handleSelect(option)}
                      className={`flex h-8 cursor-pointer items-center justify-between rounded px-3 text-sm hover:underline ${
                        selected === option
                          ? "bg-primary-100 text-foreground"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {option}
                      {selected === option && (
                        <img
                          src={checkmarkIcon}
                          alt="checkmarkIcon"
                          className="h-4 w-4"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DepositToDropdown;
