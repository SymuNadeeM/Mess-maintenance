import alarmICon from "../../../assets/icons/received/alarm-icon.svg";
import emailIcon from "../../../assets/icons/received/email-icon.svg";
import phoneIcon from "../../../assets/icons/received/phone.svg";
import entryByImg from "../../../assets/images/receives/entry-img.svg";
import userImg from "../../../assets/images/receives/profile.svg";
import AllPaymentsTable from "./all-payments-table";

const ReceivedModalPersonalInfo = ({ item }) => {
  return (
    <div>
      <div className="border-b border-[#091142]/[4%] pb-6">
        <div className="flex items-center gap-6">
          <img src={userImg} alt="userImg" />
          <div className="space-y-2">
            <h4 className="text-2xl font-semibold text-text-primary">
              {item.from.map((f) => f.f_name).join(", ")}
            </h4>
            <p className="text-text-secondary">ID: {item.txn}</p>
            <div className="flex flex-wrap items-center gap-1">
              <div className="modal-per-info-contact">
                <img src={phoneIcon} alt="phoneIcon" />
                <p className="text-text-primary">+8801798107302</p>
              </div>
              <div className="modal-per-info-contact">
                <img src={emailIcon} alt="emailIcon" />
                <p className="text-text-primary">abirhossain2564@gmail.com</p>
              </div>
              <div className="modal-per-info-contact">
                <img src={alarmICon} alt="alarmICon" />
                <p className="text-text-primary">+8801715287824</p>
                <p className="text-xs text-[#757995]">(Emergency)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 border-b border-[#091142]/[4%] pb-6">
        <div className="space-y-[2px] rounded-[8px] border border-gray-overlay">
          <div className="grid grid-cols-3 gap-[2px]">
            <div className="modal-personal-info-data">
              <p className="text-sm text-gray-scale700">Amount</p>
              <h4 className="text-xl text-text-primary">{item.amount} ৳</h4>
            </div>
            <div className="modal-personal-info-data">
              <p className="text-sm text-gray-scale700">Date</p>
              <h4 className="text-xl text-text-primary">{item.date}</h4>
            </div>
            <div className="modal-personal-info-data">
              <p className="text-sm text-gray-scale700">Transaction No.</p>
              <h4 className="text-xl text-text-primary">
                {item.from.map((f) => f.u_id).join(", ")}
              </h4>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[2px]">
            <div className="modal-personal-info-data">
              <p className="text-sm text-gray-scale700">Payment Mode</p>
              <h4 className="text-xl text-text-primary">{item.payMode}</h4>
            </div>
            <div className="modal-personal-info-data">
              <p className="text-sm text-gray-scale700">Deposited Account</p>
              <h4 className="text-xl text-text-primary">{item.depositedTo}</h4>
            </div>
          </div>

          <div className="modal-personal-info-data">
            <p className="text-sm text-gray-scale700">Note</p>
            <h4 className="text-xl text-text-primary">-</h4>
          </div>
          <div className="grid grid-cols-2 gap-[2px]">
            <div className="modal-personal-info-data-white rounded-bl-[8px]">
              <p className="text-sm text-gray-scale700">Entry By</p>

              <div className="flex items-center gap-2">
                <img
                  src={entryByImg}
                  alt="entryByImg"
                  className="h-8 w-8 rounded-full"
                />

                <div>
                  <p className="text-sm text-text-primary">Faiz Ahmed Jiad</p>
                  <div className="flex items-center gap-1">
                    <p className="text-xs text-text-secondary">ID:22351487</p>
                    <div className="rounded-full bg-gray-overlay px-1.5 py-1">
                      <p className="text-xs uppercase text-text-secondary">
                        Owner
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-personal-info-data-white rounded-br-[8px]">
              <p className="text-sm text-gray-scale700">Entry Date</p>
              <h4 className="text-xl text-text-primary">
                19 Dec 2024, 10:57 PM
              </h4>
            </div>
          </div>
        </div>
      </div>
      <AllPaymentsTable />
    </div>
  );
};

export default ReceivedModalPersonalInfo;
