import { AiOutlineAlert, AiOutlineMail } from "react-icons/ai";
import { PiPhoneCall } from "react-icons/pi";
import { useLocation } from "react-router-dom";
import profile from "../../../assets/images/receives/profile.svg";


const ReceiveProfile = () => {
  const location = useLocation();
  const { name, u_id } = location.state || {};
  return (
    <div>
      <div className="flex items-start gap-2 sm:gap-6">
        <div className="w-[128px] h-[128px]">
          <img src={profile} alt="profile" className="w-full h-full" />
        </div>
        <div className="space-y-1 sm:space-y-2">
          <h3 className="text-base sm:text-2xl font-semibold text-text-primary">{name}</h3>
          <p className="text-sm sm:text-base font-normal text-text-secondary">{u_id}</p>
          <div className="flex flex-wrap gap-1">
            <div className="px-2 sm:px-3 py-1.5 sm:py-2 rounded flex items-center gap-2 bg-gray-overlay">
              <PiPhoneCall size={20} className="text-gray-scale700" />
              <p className="text-sm sm:text-base text-text-primary">+8801798107302</p>
            </div>
            <div className="px-2 sm:px-3 py-1.5 sm:py-2 rounded flex items-center gap-2 bg-gray-overlay">
              <AiOutlineMail size={20} className="text-gray-scale700" />
              <p className="text-sm sm:text-base text-text-primary">abirhossain2564@gmail.com</p>
            </div>
            <div className="px-2 sm:px-3 py-1.5 sm:py-2 rounded flex items-center gap-2 bg-gray-overlay">
              <AiOutlineAlert size={20} className="text-gray-scale700" />
              <p className="text-sm sm:text-base text-text-primary">+8801715287824</p>
              <p className="text-xs text-text-secondary">(Emergency)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiveProfile;
