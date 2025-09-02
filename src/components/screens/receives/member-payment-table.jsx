import { memberPaymentData } from "../../../data/member-payment.data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

function MemberPaymentTable() {
  return (
    <div className="bg-white space-y-3">
      <h4 className="font-semibold text-text-primary">Last 5 Payments</h4>
      <Table className="rounded-[8px] border">
        <TableHeader className="rounded-tl-[8px] rounded-tr-[8px]">
          <TableRow className="">
            <TableHead>Txn #</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Payment Mode</TableHead>
            <TableHead>Deposited To</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {memberPaymentData.map((item) => (
            <TableRow key={item.id} className="border-0 even:bg-[#FBFBFB]">
              <TableCell>{item.txn}</TableCell>

              <TableCell>{item.amount} ৳</TableCell>
              <TableCell>{item.date}</TableCell>
              <TableCell>{item.payMode}</TableCell>
              <TableCell>{item.depositedTo}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default MemberPaymentTable;
