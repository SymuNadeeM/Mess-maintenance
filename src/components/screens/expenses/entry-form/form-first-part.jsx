import ExpensesMethodDropdownWithAdd from "@/components/shared/expenses-method-with-add-dropdown";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";

const FormFirstPart = () => {
  const [rows, setRows] = useState([
    { expenseAccount: "", quantity: "", notes: "", amount: "" },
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

  return (
    <div className="bg-gray-overlay p-4 xl:p-8">
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-4 sm:gap-2">
        <div>
          <label
            htmlFor="Expense Account"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Expense Account
          </label>

          <ExpensesMethodDropdownWithAdd
            options={["Bazaar", "House Rent", "Electricity Rent", "Gas Rent"]}
          />
        </div>
        <div>
          <label
            htmlFor="Quantity"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Quantity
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
        <div>
          <label
            htmlFor="Resident"
            className="pl-1 text-sm font-medium text-gray-scale700"
          >
            Notes
          </label>
          <textarea
            placeholder="Max 500 characters"
            className="h-16 w-full rounded border border-gray-scale200 bg-white py-2 pl-3 pr-2 text-sm outline-none placeholder:text-sm"
          ></textarea>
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
                placeholder="0"
                className="h-8 w-full bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="my-2 h-[1px] w-full bg-gray-overlay"></div>
      {/* Dynamic rows */}
      {rows.map((row, index) => (
        <div key={index}>
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-4 sm:gap-2">
            <div>
              <ExpensesMethodDropdownWithAdd
                options={[
                  "Bazaar",
                  "House Rent",
                  "Electricity Rent",
                  "Gas Rent",
                ]}
                value={row.expenseAccount}
                onChange={(selectedValue) =>
                  handleInputChange(index, "expenseAccount", selectedValue)
                }
              />
            </div>
            <div className="border-top-left-right">
              <div className="border-bottom-only">
                <input
                  type="text"
                  placeholder="Quantity"
                  value={row.quantity}
                  onChange={(e) =>
                    handleInputChange(index, "quantity", e.target.value)
                  }
                  className="h-8 w-full bg-transparent text-sm placeholder:text-gray-scale500A focus:outline-none"
                />
              </div>
            </div>
            <textarea
              placeholder="Notes"
              value={row.notes}
              onChange={(e) =>
                handleInputChange(index, "notes", e.target.value)
              }
              className="h-16 w-full rounded border border-gray-scale200 bg-white py-2 pl-3 pr-2 text-sm outline-none placeholder:text-sm"
            ></textarea>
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
          <div className="my-2 h-[1px] w-full bg-gray-overlay"></div>
        </div>
      ))}

      {/* Add row button */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:gap-1">
        <Button
          onClick={handleAddRow}
          className="rounded bg-transparent font-semibold text-foreground hover:bg-gray-100"
        >
          <FiPlus size={22} />
          Add row
        </Button>
        <div className="flex min-w-[234px] items-center justify-between rounded-[8px] bg-gray-overlay p-3 xl:p-6">
          <h4 className="font-semibold text-text-primary">Total Expense</h4>
          <h4 className="font-semibold text-text-primary">0 ৳</h4>
        </div>
      </div>
    </div>
  );
};

export default FormFirstPart;
