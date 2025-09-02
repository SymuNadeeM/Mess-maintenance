import TableHeadSearchButton from "@/components/shared/table-button-search";
import useActionMenu from "@/hooks/use-action-menu";
import { CiEdit } from "react-icons/ci";
import { IoPower } from "react-icons/io5";
import { PiDotsThreeVerticalBold } from "react-icons/pi";
import { RiDeleteBinLine } from "react-icons/ri";
import changeRole from "../../../assets/icons/user-role.svg";
import { residentsTableData } from "../../../data/residents-table.data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

function ResidentsTable() {
  const { actionOpen, toggleAction, actionRef } = useActionMenu();

  return (
    <div className="flex h-[calc(100vh-184px)] flex-col">
      <div className="flex-1 pb-10">
        <TableHeadSearchButton />
        <Table>
          <TableHeader className="border-b border-t-0">
            <TableRow className="!border-b-0">
              <TableHead>#</TableHead>
              <TableHead>Residents</TableHead>
              <TableHead>Resident From</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Activity Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {residentsTableData.map((item) => (
              <TableRow key={item.id} className="border-0 even:bg-[#FBFBFB]">
                <TableCell className="font-medium">{item.txn}</TableCell>
                <TableCell>
                  {item.residents.map((fromItem) => (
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
                <TableCell className="text-base font-normal text-text-primary">
                  {item.resident_from}
                </TableCell>
                <TableCell>{item.role}</TableCell>

                <TableCell>
                  {item.activity.map((activity) => (
                    <div key={activity.a_id} className="flex gap-2.5">
                      <div className="mt-[5px] h-[10px] w-[10px] rounded-full bg-success"></div>

                      <div className="space-y-1">
                        <p>{activity.a_status}</p>
                        <p className="text-xs text-text-secondary">
                          Last active: {activity.a_time}
                        </p>
                      </div>
                    </div>
                  ))}
                </TableCell>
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
                    <div className="absolute right-5 mt-2 w-[144px] rounded-[8px] border border-gray-overlay bg-white p-1 shadow-lg">
                      <div className="border-b border-dashed border-gray-dashColor pb-[2px]">
                        <button
                          className="flex h-8 w-full items-center gap-2 py-2 pl-3 pr-2 text-sm text-gray-scale700 hover:bg-gray-100"
                          onClick={() => alert(`Edit ${item.txn}`)}
                        >
                          <CiEdit className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          className="flex h-8 w-full items-center gap-2 py-2 pl-3 pr-2 text-sm text-gray-scale700 hover:bg-gray-100"
                          onClick={() => alert(`Edit ${item.txn}`)}
                        >
                          <img src={changeRole} alt="changeRole" />
                          Change Role
                        </button>
                      </div>
                      <div className="mt-[2px]">
                        <button
                          className="flex h-8 w-full items-center gap-2 py-2 pl-3 pr-2 text-sm text-red-red600 hover:bg-gray-100"
                          onClick={() => alert(`Delete ${item.txn}`)}
                        >
                          <IoPower className="h-4 w-4" />
                          Deactivate
                        </button>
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
    </div>
  );
}

export default ResidentsTable;
