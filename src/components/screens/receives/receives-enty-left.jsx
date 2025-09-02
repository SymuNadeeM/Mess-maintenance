import DepositToDropdown from "@/components/shared/deposit-to-dropdown";
import PaymentMethodDropdownWithAdd from "@/components/shared/payment-dropdown-with-add";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";
const ReceiveEntryLeft = () => {
  const location = useLocation();
  const { name, u_id } = location.state || {};

  return (
    <div>
      <form className="h-full w-full border-r border-gray-overlay py-8">
        <div className="mx-4 lg:mx-16">
          <label
            htmlFor="Resident"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Resident
          </label>
          <div className="border-top-left-right">
            <div className="border-bottom-only">
              <input
                type="text"
                readOnly
                value={name && u_id ? `${name} (${u_id})` : ""}
                placeholder="Select a resident"
                className="h-full w-[90%] cursor-pointer bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
              />
              <ChevronDown className="h-4 w-4 text-text-secondary" />
            </div>
          </div>
        </div>
        <div className="my-4 w-full border-[1px] border-dashed border-gray-dashColor lg:my-6"></div>
        <div className="space-y-4 px-4 lg:space-y-6 lg:px-16">
          <div className="max-w-[324px]">
            <label
              htmlFor="Amount"
              className="pl-1 text-sm font-medium text-gray-scale700"
            >
              Amount
            </label>
            <div className="border-top-left-right">
              <div className="border-bottom-only">
                <input
                  type="text"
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
              Payment Date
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
              Payment Date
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
              Payment Mode{" "}
              <span className="pl-2 text-xs text-gray-scale500">optional</span>
            </label>
            <PaymentMethodDropdownWithAdd options={["Cash", "bKash", "Bank"]} />
          </div>
          <div>
            <label
              htmlFor="Resident"
              className="pl-1 text-sm font-medium text-gray-scale700"
            >
              Deposit To
              <span className="pl-2 text-xs text-gray-scale500">optional</span>
            </label>
            <DepositToDropdown />
          </div>
        </div>
        <div className="my-4 w-full border-[1px] border-dashed border-gray-dashColor lg:my-6"></div>
        <div className="space-y-4 px-4 lg:space-y-6 lg:px-16">
          <div>
            <label
              htmlFor="Resident"
              className="pl-1 text-sm font-medium text-gray-scale700"
            >
              Notes
              <span className="pl-2 text-xs text-gray-scale500">optional</span>
            </label>
            <textarea
              name=""
              id=""
              className="h-16 w-full rounded border border-gray-scale200 bg-white py-2 pl-3 pr-2 outline-none"
            ></textarea>
          </div>
          <div className="flex items-center gap-1">
            <Button className="h-8 rounded px-5">Save</Button>
            <Button className="h-8 rounded bg-transparent px-5 text-text-primary">
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ReceiveEntryLeft;
