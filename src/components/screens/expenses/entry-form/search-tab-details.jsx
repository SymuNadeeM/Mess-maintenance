import { Input } from "@/components/ui/input";
import { CiSearch } from "react-icons/ci";

const SearchTabDetails = () => {
  const items = [
    { english: "Electricity Bill", bangla: "বিদ্যুৎ বিল" },
    { english: "Water Bill", bangla: "পানি বিল" },
    { english: "Gas Bill", bangla: "গ্যাস বিল" },
    { english: "Internet Bill", bangla: "ইন্টারনেট বিল" },
    { english: "Garbage Collection Fee", bangla: "ময়লা পরিষ্কার ফি" },
    { english: "Rent", bangla: "বাড়ি ভাড়া" },
    { english: "Potatoes", bangla: "আলু" },
    { english: "Onions", bangla: "পেঁয়াজ" },
    { english: "Garlic", bangla: "রসুন" },
    { english: "Tomatoes", bangla: "টমেটো" },
    { english: "Cabbage", bangla: "বাঁধাকপি" },
    { english: "Papayas", bangla: "পেঁপে" },
    { english: "Rohu Fish", bangla: "রুই মাছ" },
    { english: "Chicken", bangla: "মুরগি" },
    { english: "Rice", bangla: "চাল" },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
        <div className="flex h-full w-full items-center gap-2 rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white py-2.5 pl-3 pr-[9px]">
          <Input
            placeholder="Search in table"
            className="h-full w-full border-none bg-transparent px-0 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <CiSearch />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {items.map((item, index) => (
          <div key={index} className="rounded bg-gray-overlay p-3">
            <p className="text-sm font-medium text-text-primary">
              {item.english} ({item.bangla})
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchTabDetails;
