import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import checkmarkIcon from "../../assets/icons/received/check-icon.svg";
const DynamicSingleDropdown = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(data[0]);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  const handleSelect = (item) => {
    setSelectedItem(item);
    setIsOpen(false);
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div className="flex h-8 w-full rounded border-b-0 border-l border-r border-t border-gray-scale200 bg-white">
        <div
          onClick={toggleDropdown}
          className="flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded border-b border-gray-scale400 bg-white px-2"
        >
          <input
            type="text"
            value={selectedItem}
            readOnly
            className="h-full w-[90%] cursor-pointer bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
          />
          <ChevronDown className="h-4 w-4 text-text-secondary" />
        </div>
      </div>
      {isOpen && (
        <ul className="auth-box-shadow absolute z-10 w-full rounded-[8px] border border-gray-dashColor bg-white p-1 space-y-[2px]">
          {data.map((item, index) => (
            <li
              key={index}
              onClick={() => handleSelect(item)}
              className={`flex cursor-pointer items-center justify-between rounded gap-1 h-8 py-2 pl-3 pr-2 text-sm hover:underline ${
                selectedItem === item
                  ? "bg-primary-100 text-foreground"
                  : "text-gray-scale700 hover:bg-gray-100"
              }`}
            >
              {item}
              {selectedItem === item && (
                <img
                  src={checkmarkIcon}
                  alt="checkmarkIcon"
                  className="w-4 h-4"
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DynamicSingleDropdown;
