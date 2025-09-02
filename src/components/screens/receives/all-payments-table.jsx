import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { paymentsData } from "@/data/payment-data";

const AllPaymentsTable = () => {
  return (
    <div className="mt-6 space-y-3">
      <p className="font-semibold text-text-primary">All Payments</p>
      <div className="rounded-[8px] border border-gray-overlay">

     
      <Table className="rounded-[8px] bg-white">
        <TableHeader className="border-b border-t-0">
          <TableRow className="!border-b-0">
            <TableHead className="rounded-tl-[8px]">Txn #</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Payment Mode</TableHead>
            <TableHead className="rounded-tr-[8px]">Deposited To</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paymentsData.map((payment, index) => (
            <TableRow key={payment.txn} className={index === paymentsData.length - 1 ? "!border-b-0" : ""}>
              <TableCell className={index === paymentsData.length - 1 ? "rounded-bl-[8px]" : ""}>{payment.txn}</TableCell>
              <TableCell>{payment.amount}</TableCell>
              <TableCell>{payment.date}</TableCell>
              <TableCell>{payment.mode}</TableCell>
              <TableCell className={index === paymentsData.length - 1 ? "rounded-br-[8px]" : ""}>
                {payment.deposited}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      </div>
    </div>
  );
};

export default AllPaymentsTable;
