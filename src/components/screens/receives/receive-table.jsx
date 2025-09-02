import TableHeadSearchButton from "@/components/shared/table-button-search";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import useActionMenu from "@/hooks/use-action-menu";
import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { PiDotsThreeVerticalBold } from "react-icons/pi";
import { RiDeleteBinLine } from "react-icons/ri";
import { receive } from "../../../data/receives";
import ReceivedPersonModal from "./received-person-modal";

function ReceiveTable() {
  const [selectedItem, setSelectedItem] = useState(null);
  const { actionOpen, toggleAction, actionRef } = useActionMenu();
  return (
    <div className="flex h-[calc(100vh-184px)] flex-col">
      <div className="flex-1 pb-10">
        <TableHeadSearchButton />
        <Table className="bg-white">
          <TableHeader className="border-b border-t-0">
            <TableRow className="!border-b-0">
              <TableHead>Txn #</TableHead>
              <TableHead>From</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Payment Mode</TableHead>
              <TableHead>Deposited To</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {receive.map((item) => (
              <TableRow
                key={item.id}
                onClick={(e) => {
                  if (!e.target.closest(".action-btn")) {
                    setSelectedItem(item);
                  }
                }}
                className="cursor-pointer border-0 bg-white hover:border-b hover:border-black hover:bg-primary-100"
              >
                <TableCell className="font-medium">{item.txn}</TableCell>
                <TableCell>
                  {item.from.map((fromItem) => (
                    <div
                      key={fromItem.u_id}
                      className="flex items-center gap-2"
                    >
                      <img
                        src={fromItem.user_img}
                        alt=""
                        className="h-8 w-8 rounded-full"
                      />

                      <div>
                        <p>{fromItem.f_name}</p>
                        <div className="flex items-center gap-1">
                          <p className="text-xs text-text-secondary">
                            {fromItem.u_id}
                          </p>
                          {fromItem.category && (
                            <div className="rounded-full bg-gray-overlay px-1.5 py-1">
                              <p className="text-xs uppercase text-text-secondary">
                                {fromItem.category}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </TableCell>
                <TableCell className="text-right text-base font-normal text-text-primary">
                  {item.amount} ৳
                </TableCell>
                <TableCell>{item.date}</TableCell>
                <TableCell>{item.payMode}</TableCell>
                <TableCell>{item.depositedTo}</TableCell>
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
      {/* pagination */}
      <div className="flex h-12 w-full items-center justify-between border-t bg-background px-4 py-2 text-sm font-normal text-gray-scale700">
        <p>Showing 10 out of 96</p>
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
      {selectedItem && (
        <ReceivedPersonModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}

export default ReceiveTable;
