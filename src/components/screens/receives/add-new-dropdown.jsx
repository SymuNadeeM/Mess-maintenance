import { Link } from "@/components/ui/link";
import { receiveMemberData } from "@/data/receive-member.data";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";

const AddNewDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  // Close dropdown if clicking outside
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div className="mx-16 max-w-[672px]">
      <div className="relative w-full" ref={dropdownRef}>
        <label
          htmlFor="Resident"
          className="pl-1 text-sm font-medium text-gray-scale700"
        >
          Resident
        </label>
        <div className="flex h-8 w-full rounded border-b-0 border-l border-r border-t border-gray-scale200 bg-white">
          <div
            onClick={toggleDropdown}
            className="flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded border-b border-gray-scale400 bg-white px-2"
          >
            <input
              type="text"
              readOnly
              placeholder="Select a resident"
              className="h-full w-[90%] cursor-pointer bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
            />
            <ChevronDown className="h-4 w-4 text-text-secondary" />
          </div>
        </div>
        {isOpen && (
          <div className="auth-box-shadow absolute z-10 w-full rounded-[8px] border border-gray-dashColor bg-white p-1">
            {receiveMemberData.map((item) => (
              <Link
                to={item.link}
                state={{ name: item.f_name, u_id: item.u_id }}
                key={item.id}
                className="flex items-center gap-2 px-3 pl-2 pr-3 hover:bg-primary-50"
              >
                <img
                  src={item.user_img}
                  alt=""
                  className="h-8 w-8 rounded-full"
                />
                <div className="space-y-1">
                  <p className="text-sm font-normal text-text-primary">
                    {item.f_name}
                  </p>
                  <div className="flex items-center gap-1">
                    <p className="text-xs text-text-secondary">{item.u_id}</p>
                    {item.category && (
                      <div className="rounded-full bg-gray-overlay px-1.5 py-1">
                        <p className="text-xs uppercase text-text-secondary">
                          {item.category}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddNewDropdown;
