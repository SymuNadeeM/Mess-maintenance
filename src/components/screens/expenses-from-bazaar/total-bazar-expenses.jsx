import DynamicSingleDropdown from "@/components/shared/dynamic-single-dropdown";
import QuantityDropdown from "@/components/shared/quantity-dropdown";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
const TotalBazaarExpenses = () => {
  const [rows, setRows] = useState([
    { expenseAccount: "", quantity: "", notes: "", amount: "220 ৳" },
  ]);

  const handleAddRow = () => {
    setRows([
      ...rows,
      { expenseAccount: "", quantity: "", notes: "", amount: "" },
    ]);
  };

  const handleInputChange = (index, field, value) => {
    const updatedRows = rows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row,
    );
    setRows(updatedRows);
  };
  const expenseName = [
    "Potatoes (আলু)",
    "Onions (পেঁয়াজ)",
    "Garlic (রসুন)",
    "Lentils (ডাল)",
    "Sugar (চিনি)",
    "Rice (চাল)",
  ];
  return (
    <div className="bg-gray-overlay p-4 xl:p-8">
      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3 xl:gap-3">
        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
          <label
            htmlFor="Expense Account"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Expense Account
          </label>
          <div>
            <DynamicSingleDropdown data={expenseName} />
          </div>
        </div>
        <div>
          <label
            htmlFor="Resident"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Notes
          </label>
          <div className="border-top-left-right-textarea">
            <div className="border-bottom-only-textarea">
              <textarea
                placeholder="Max 500 characters"
                className="min-h-16 w-full rounded bg-white py-2 pl-3 pr-2 text-sm outline-none placeholder:text-gray-scale500A"
              ></textarea>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 xl:gap-3">
          <div>
            <label
              htmlFor="Quantity"
              className="pl-1 text-sm font-medium text-gray-scale700"
            >
              Quantity
            </label>
            <div className="flex h-8 w-full items-center">
              <div className="h-8 w-full rounded-bl rounded-tl border-b-0 border-l border-r border-t border-gray-scale200 bg-white">
                <div className="flex h-[31px] w-full cursor-pointer items-center justify-between rounded-bl rounded-tl border-b border-gray-scale400 bg-white py-2.5 pl-3 pr-2">
                  <input
                    type="text"
                    placeholder="0"
                    className="h-8 w-full min-w-[25px] bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
                  />
                </div>
              </div>
              <QuantityDropdown options={["kg", "gm"]} defaultOption="kg" />
            </div>
          </div>

          <div>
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
                  value={"140 ৳"}
                  className="h-8 w-full bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="my-3 h-[1px] w-full bg-gray-overlay"></div>
      {/* Dynamic rows */}
      {rows.map((row, index) => (
        <div key={index}>
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3 xl:gap-3">
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <DynamicSingleDropdown data={expenseName} />
            </div>
            <div className="border-top-left-right-textarea">
              <div className="border-bottom-only-textarea">
                <textarea
                  placeholder="Max 500 characters"
                  value={row.notes}
                  onChange={(e) =>
                    handleInputChange(index, "notes", e.target.value)
                  }
                  className="min-h-16 w-full rounded bg-white py-2 pl-3 pr-2 text-sm outline-none placeholder:text-gray-scale500A"
                ></textarea>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 xl:gap-3">
              <div className="flex h-8 w-full items-center">
                <div className="h-8 w-full rounded-bl rounded-tl border-b-0 border-l border-r border-t border-gray-scale200 bg-white">
                  <div className="flex h-[31px] w-full cursor-pointer items-center justify-between rounded-bl rounded-tl border-b border-gray-scale400 bg-white py-2.5 pl-3 pr-2">
                    <input
                      type="text"
                      value={row.quantity}
                      onChange={(e) =>
                        handleInputChange(index, "quantity", e.target.value)
                      }
                      placeholder="0"
                      className="h-8 w-full min-w-[25px] bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
                    />
                  </div>
                </div>
                <QuantityDropdown options={["kg", "gm"]} defaultOption="kg" />
              </div>

              <div className="border-top-left-right">
                <div className="border-bottom-only">
                  <input
                    type="text"
                    placeholder="Amount"
                    value={row.amount}
                    onChange={(e) =>
                      handleInputChange(index, "amount", e.target.value)
                    }
                    className="h-8 w-full bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="my-2 h-[1px] w-full bg-gray-overlay"></div>
        </div>
      ))}
      <div className="flex items-center justify-between">
        <Button
          onClick={handleAddRow}
          className="rounded bg-transparent font-semibold text-foreground hover:bg-gray-100"
        >
          <FiPlus size={22} />
          Add row
        </Button>

        <div className="flex min-w-[180px] items-center justify-between rounded-[8px] bg-gray-overlay p-2 sm:min-w-[265px] sm:p-4 lg:p-6">
          <h4 className="text-sm font-semibold text-text-primary sm:text-base">
            Total Expense
          </h4>
          <h4 className="text-sm font-semibold text-text-primary sm:text-base">
            1,095 ৳
          </h4>
        </div>
      </div>
    </div>
  );
};

export default TotalBazaarExpenses;
