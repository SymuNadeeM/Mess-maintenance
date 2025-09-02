import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import tickMark from "../assets/icons/tick-mark.svg";

const ResetDonePage = () => {
  const navigate = useNavigate();
  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <div className="space-y-3 sm:space-y-6">
          <div className="flex items-center justify-center">
            <img src={tickMark} alt="tickMark" />
          </div>
          <div className="space-y-2 sm:space-y-4">
            <h4 className="text-center font-sf-pro-display text-2xl font-bold text-text-primary">
              Done!
            </h4>
            <p className="mx-auto max-w-[352px] text-center font-sf-pro-display text-sm text-text-secondary">
              Your password has been reset. You can now log in with your new
              password.
            </p>
          </div>
        </div>
        <Button
          onClick={() => navigate("/auth/sign-in")}
          className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-semibold"
        >
          Go to login
        </Button>
      </div>
      <TrustedUser />
    </div>
  );
};

export default ResetDonePage;
