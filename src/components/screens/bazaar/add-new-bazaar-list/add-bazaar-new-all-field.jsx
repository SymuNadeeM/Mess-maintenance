import DynamicSingleDropdown from "@/components/shared/dynamic-single-dropdown";
import { Button } from "@/components/ui/button";
import AddNewBazaarInputForm from "./add-new-bazaar-field";

const AddBazaarNewList = () => {
  const inCharge = [
    "Sajid Alom - 10234577",
    "Abir Hossain - 10234567",
    "Qadir Hossain - 10234237",
  ];
  return (
    <div className="flex h-[calc(100vh-104px)] flex-col bg-white">
      <div className="scrollbar-hide flex-1 overflow-y-auto pb-5 xl:pb-0">
        <div className="flex flex-col md:flex-row items-center gap-1 lg:gap-3 bg-gray-overlay px-4 xl:px-8 py-6">
          <div className="w-full md:w-[324px]">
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
        <AddNewBazaarInputForm />
      </div>
      <div className="flex h-20 w-full flex-col lg:flex-row lg:items-center lg:justify-between bg-secondaryLight px-8 py-2 xl:py-6 gap-2 lg:gap-0">
        <div className="flex items-center gap-4 xl:gap-16">
          <div className="flex gap-2">
            <p className="text-sm font-normal text-gray-scale700">Item</p>
            <h3 className="text-base xl:text-2xl font-semibold text-text-primary">04</h3>
          </div>
          <div className="flex gap-2">
            <p className="text-sm font-normal text-gray-scale700">Amount</p>
            <h3 className="text-base xl:text-2xl font-semibold text-text-primary">
              1,095 ৳
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center">
              <div className="h-[10px] w-[10px] rounded-full bg-secondary"></div>
            </div>

            <p className="text-xs font-semibold uppercase text-secondary">
              INCOMPLETE
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button className="flex h-8 items-center justify-center rounded border border-primary bg-white hover:text-white hover:underline duration-300 px-5 text-sm font-semibold text-text-primary">
            Save & mark as complete
          </Button>
          <Button className="flex h-8 items-center justify-center rounded px-5 text-sm font-semibold hover:underline duration-300">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddBazaarNewList;
