import { Input } from "@/components/ui/input";
import { CiSearch } from "react-icons/ci";

const QuickAddBazaar = () => {
  const items = [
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
    <div className="border-l border-gray-overlay bg-background">
      <div className="p-6">
        <h4 className="font-semibold text-gray-scale700">
          Quick add bazaar account
        </h4>
      </div>
      <div className="px-6 pb-6">
        <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
          <div className="flex h-full w-full items-center gap-2 rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white py-2.5 pl-3 pr-[9px]">
            <Input
              placeholder="Search"
              className="h-full w-full border-none bg-transparent px-0 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <CiSearch />
          </div>
        </div>
      </div>
      <div className="px-6">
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
    </div>
  );
};

export default QuickAddBazaar;
