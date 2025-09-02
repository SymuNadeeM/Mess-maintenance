import TableHeadSearchButton from "@/components/shared/table-button-search";
import useActionMenu from "@/hooks/use-action-menu";
import { CiEdit } from "react-icons/ci";
import { PiDotsThreeVerticalBold } from "react-icons/pi";
import { RiDeleteBinLine } from "react-icons/ri";
import { expensesData } from "../../../data/expenses.data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

function ExpensesTable() {
  const { actionOpen, toggleAction, actionRef } = useActionMenu();

  return (
    <div className="flex h-[calc(100vh-184px)] flex-col">
      <div className="flex-1 pb-10">
        <TableHeadSearchButton />
        <Table className="w-full table-fixed">
          <TableHeader className="border-b border-t-0">
            <TableRow className="!border-b-0">
              <TableHead className="w-[15%]">Txn #</TableHead>
              <TableHead className="w-[30%]">Expense Account</TableHead>
              <TableHead className="w-[15%] text-right">Amount</TableHead>
              <TableHead className="w-[15%]">Date</TableHead>
              <TableHead className="w-[20%]">Paid Through</TableHead>
              <TableHead className="w-[10%] text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expensesData.map((item) => (
              <TableRow key={item.id} className="border-0 even:bg-[#FBFBFB]">
                <TableCell className="font-medium">{item.txn}</TableCell>
                {/* Fixed width with ellipsis */}
                <TableCell className="max-w-[30%] overflow-hidden truncate">
                  {item.expense_account}
                </TableCell>
                <TableCell className="text-right text-base font-normal text-text-primary">
                  {item.amount} ৳
                </TableCell>
                <TableCell>{item.date}</TableCell>
                <TableCell>{item.paid_through}</TableCell>
                <TableCell
                  className="action-btn pr-6 text-right"
                  ref={actionRef}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleAction(item.id);
                    }}
                    className="rounded p-2 hover:bg-gray-100"
                  >
                    <PiDotsThreeVerticalBold size={18} />
                  </button>
                  {actionOpen === item.id && (
                    <div className="absolute right-5 mt-2 w-[128px] rounded-[8px] border border-gray-overlay bg-white p-1 shadow-lg">
                      <div className="border-b border-dashed border-gray-dashColor pb-[2px]">
                        <button
                          className="flex h-8 w-full items-center gap-2 py-2 pl-3 pr-2 text-sm text-gray-scale700 hover:bg-gray-100"
                          onClick={() => alert(`Edit ${item.txn}`)}
                        >
                          <CiEdit className="h-4 w-4" />
                          Edit
                        </button>
                      </div>
                      <div className="mt-[2px]">
                        <button
                          className="flex h-8 w-full items-center gap-2 py-2 pl-3 pr-2 text-sm text-red-red600 hover:bg-gray-100"
                          onClick={() => alert(`Delete ${item.txn}`)}
                        >
                          <RiDeleteBinLine className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex h-12 w-full items-center justify-between border-t bg-background px-4 py-2 text-sm font-normal text-gray-scale700">
        <p>Showing 10 out of 98 </p>
        <div className="flex items-center gap-2">
          <p>Page</p>
          <div className="w-[50px]">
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
          <p>of 9</p>
        </div>
      </div>
    </div>
  );
}

export default ExpensesTable;
