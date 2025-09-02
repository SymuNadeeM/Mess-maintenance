import DynamicSingleDropdown from "@/components/shared/dynamic-single-dropdown";
import { Link } from "@/components/ui/link";
import ExpenseTrackerCompleted from "./expense-tracker-completed";

const BazaarCompletedPage = () => {
  const inCharge = [
    "Sajid Alom - 10234577",
    "Abir Hossain - 10234567",
    "Qadir Hossain - 10234237",
  ];
  return (
    <div className="flex h-[calc(100vh-104px)] flex-col">
      <div className="flex-1 overflow-y-auto p-4 xl:p-8">
        <div className="flex flex-col items-center gap-3 bg-gray-overlay px-2 py-4 lg:flex-row xl:px-6 xl:py-6">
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
        <ExpenseTrackerCompleted />
      </div>
      <div className="flex h-16 w-full items-center justify-between bg-secondaryLight px-2 py-4 lg:px-4 xl:h-20 xl:px-8 xl:py-6">
        <div className="flex items-center gap-3 xl:gap-16">
          <div className="flex gap-1 xl:gap-2">
            <p className="text-sm font-normal text-gray-scale700">Item</p>
            <h3 className="font-semibold text-text-primary xl:text-2xl">07</h3>
          </div>
          <div className="flex gap-1 xl:gap-2">
            <p className="text-sm font-normal text-gray-scale700">Amount</p>
            <h3 className="font-semibold text-text-primary xl:text-2xl">
              1,325 ৳
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <div className="flex items-center justify-center xl:h-5 xl:w-5">
              <div className="h-[10px] w-[10px] rounded-full bg-success"></div>
            </div>

            <p className="text-[10px] font-semibold uppercase text-success xl:text-xs">
              COMPLETED
            </p>
          </div>
        </div>
        <Link
          href={"/expenses/expenses-from-bazaar"}
          className="flex h-8 items-center justify-center rounded bg-primary px-2 text-[10px] font-semibold text-white duration-300 hover:bg-primary-400 hover:underline xl:px-5 xl:text-sm"
        >
          Submit as expense
        </Link>
      </div>
    </div>
  );
};

export default BazaarCompletedPage;
