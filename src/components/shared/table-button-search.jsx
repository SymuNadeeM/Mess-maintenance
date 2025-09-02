import { Input } from "@/components/ui/input";
import { CgSortAz } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";


const TableHeadSearchButton = () => {
  return (
    <div className="flex w-full items-center justify-between p-4 bg-white">
      <div className="h-8 w-[256px] rounded-[4px] border-l border-r border-t border-gray-scale200">
        <div className="flex h-full w-full items-center gap-2 rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white py-2.5 pl-3 pr-[9px]">
          <Input
            placeholder="Search in table"
            className="h-full w-full px-0 border-none bg-transparent font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <CiSearch />
        </div>
      </div>
      <div className="flex items-center">
        <div className="flex items-center gap-1">
          <button className="flex h-8 w-8 items-center justify-center rounded bg-gray-overlay text-text-primary duration-300 hover:bg-gray-scale200 hover:text-primary">
            <CgSortAz size={24} />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded bg-gray-overlay text-text-primary duration-300 hover:bg-gray-scale200 hover:text-primary">
            <IoSettingsOutline size={20} />
          </button>
        </div>
        <div className="mx-4 h-[32px] w-[1px] bg-gray-overlay"></div>
        <div className="flex items-center gap-1">
          <button className="flex h-8 w-8 items-center justify-center rounded bg-gray-overlay text-text-primary duration-300 hover:bg-gray-scale200 hover:text-primary">
            <FiArrowLeft size={20} />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded bg-gray-overlay text-text-primary duration-300 hover:bg-gray-scale200 hover:text-primary">
            <FiArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TableHeadSearchButton;
