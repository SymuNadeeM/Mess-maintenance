import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const QuantityDropdown = ({ options, defaultOption, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(defaultOption);

  const handleSelect = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
    if (onSelect) onSelect(option);
  };

  return (
    <div className="relative">
      <div
        className="flex h-8 min-w-[40px] xl:min-w-[70px] rounded-tr rounded-br items-center gap-1 border justify-center border-gray-overlay bg-gray-overlay  px-2 xl:px-3 cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {selectedOption}
        <IoIosArrowDown />
      </div>
      {isOpen && (
        <div className="absolute mt-1 w-full rounded border border-gray-overlay bg-white shadow-lg z-10">
          {options.map((option) => (
            <div
              key={option}
              className="px-3 py-1 hover:bg-gray-200 cursor-pointer"
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuantityDropdown;
