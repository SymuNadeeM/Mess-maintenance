import DynamicSingleDropdown from "@/components/shared/dynamic-single-dropdown";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const AddNewTabForm = () => {
  const residentOptions = ["Expense", "bKash", "Bank"];
  const ParentAccount = ["Parent account", "bKash", "Bank"];
  return (
    <div>
      <div className="space-y-6 p-6">
        <div className="space-y-2">
          <label
            htmlFor="Resident"
            className="flex items-center pl-1 text-sm font-medium text-gray-scale700"
          >
            Account type
            <span className="text-red-red700 ml-2 text-xs">required</span>
          </label>
          <DynamicSingleDropdown data={residentOptions} />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="Quantity"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Account name{" "}
            <span className="text-red-red700 ml-2 text-xs">required</span>
          </label>
          <div className="border-top-left-right">
            <div className="border-bottom-only">
              <input
                type="text"
                className="h-8 w-full bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox checked className="h-4 w-4 rounded" />
            <p className="text-sm text-foreground">Make as sub-account</p>
          </div>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="Resident"
            className="flex items-center pl-1 text-sm font-medium text-gray-scale700"
          >
            Parent account
            <span className="text-red-red700 ml-2 text-xs">required</span>
          </label>
          <DynamicSingleDropdown data={ParentAccount} />
        </div>
      </div>
      <div className="w-full border-[1px] border-dashed border-gray-dashColor"></div>
      <div className="space-y-6 p-6">
        <div className="space-y-2">
          <label
            htmlFor="Account"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Account code
          </label>
          <div className="border-top-left-right">
            <div className="border-bottom-only">
              <input
                type="text"
                className="h-8 w-full bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="Description"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Description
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
      </div>
      <div className="h-[1px] w-full bg-gray-overlay"></div>
      <div className="flex items-center gap-1 p-6">
        <Button className="h-8 rounded px-5">Save & Select</Button>
        <Button className="h-8 rounded bg-transparent px-5 text-text-primary">
          Reset
        </Button>
      </div>
    </div>
  );
};

export default AddNewTabForm;
