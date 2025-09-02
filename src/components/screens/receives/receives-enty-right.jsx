import MemberPaymentTable from "./member-payment-table";
import PaymentDetails from "./payment-details";
import ReceiveProfile from "./receives-profile";

const ReceiveEntryRight = () => {
  return (
    <div className="bg-white px-4 py-8 lg:px-16">
      <ReceiveProfile />
      <div className="my-6 h-[1px] w-full bg-gray-overlay"></div>
      <PaymentDetails />
      <div className="my-6 h-[1px] w-full bg-gray-overlay"></div>
      <MemberPaymentTable />
    </div>
  );
};

export default ReceiveEntryRight;
