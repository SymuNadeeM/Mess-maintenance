import DynamicSingleDropdown from "@/components/shared/dynamic-single-dropdown";
import { Button } from "@/components/ui/button";
import ExpenseTrackerIncomplete from "./expense-tracker-incomplete";

const BazaarInCompletedPage = () => {
  const inCharge = [
    "Abir Hossain - 10234567",
    "Sajid Alom - 10234577",
    "Qadir Hossain - 10234237",
  ];
  return (
    <div className="flex h-[calc(100vh-104px)] flex-col">
      <div className="flex-1 overflow-y-auto p-4 xl:p-8">
        <div className="flex flex-col lg:flex-row items-center gap-3 bg-gray-overlay px-2 py-4 xl:px-6 xl:py-6">
          <div className="w-full lg:w-[324px]">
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
          <div className="w-full">
            <label
              htmlFor="Bazaar In-Charge"
              className="pl-1 text-sm font-medium text-gray-scale700"
            >
              Bazaar In-Charge
            </label>
            <DynamicSingleDropdown data={inCharge} />
          </div>
        </div>
        <ExpenseTrackerIncomplete />
      </div>
      <div className="bg-secondaryLight flex h-16 xl:h-20 w-full items-center justify-between px-2 lg:px-4 xl:px-8 py-4 xl:py-6">
        <div className="flex items-center gap-3 xl:gap-16">
          <div className="flex gap-1 xl:gap-2">
            <p className="text-sm font-normal text-gray-scale700">Item</p>
            <h3 className="xl:text-2xl font-semibold text-text-primary">07</h3>
          </div>
          <div className="flex gap-1 xl:gap-2">
            <p className="text-sm font-normal text-gray-scale700">Amount</p>
            <h3 className="xl:text-2xl font-semibold text-text-primary">
              1,325 ৳
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <div className="flex xl:h-5 xl:w-5 items-center justify-center">
              <div className="h-[10px] w-[10px] rounded-full bg-secondary"></div>
            </div>

            <p className="text-[10px] xl:text-xs font-semibold uppercase text-secondary">
              INCOMPLETE
            </p>
          </div>
        </div>
        <Button className="rounded px-2 h-8 xl:px-5 text-[10px] xl:text-sm font-semibold">
          Mark as complete
        </Button>
      </div>
    </div>
  );
};

export default BazaarInCompletedPage;
