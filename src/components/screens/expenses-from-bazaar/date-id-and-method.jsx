import DynamicSingleDropdown from "@/components/shared/dynamic-single-dropdown";
import { Button } from "@/components/ui/button";

const DateIdAndMethod = () => {
  const residentOptions = ["Petty Cash", "bKash", "Bank"];
  return (
    <div className="pb-10">
      <div className="mt-6 space-y-4 px-4 xl:space-y-6 xl:px-8">
        <div className="max-w-[324px]">
          <label
            htmlFor="Date"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Date
          </label>
          <div className="border-top-left-right">
            <div className="border-bottom-only">
              <input
                type="date"
                placeholder="0"
                className="h-8 w-full bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div className="max-w-[324px]">
          <label
            htmlFor="Payment Date"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Transaction No.
          </label>
          <input
            type="text"
            value="RCV0000011"
            className="h-8 w-full border border-gray-overlay bg-gray-overlay py-2.5 pl-3 pr-2 text-sm placeholder:text-gray-scale1000 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="Resident"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Paid Through
          </label>
          <DynamicSingleDropdown data={residentOptions} />
        </div>
      </div>
      <div className="my-4 w-full border-[1px] border-dashed border-gray-dashColor sm:my-6"></div>
      <div className="space-y-4 px-4 xl:space-y-6 xl:px-8">
        <div>
          <label
            htmlFor="Resident"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Notes
            <span className="pl-2 text-xs text-gray-scale500">optional</span>
          </label>
          <div className="border-top-left-right-textarea">
            <div className="border-bottom-only-textarea">
              <textarea
                name=""
                id=""
                className="min-h-16 w-full rounded bg-white py-2 pl-3 pr-2 outline-none"
              ></textarea>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button className="h-8 rounded px-5">Save</Button>
          <Button className="h-8 rounded bg-transparent px-5 text-text-primary">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DateIdAndMethod;
