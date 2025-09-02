import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Link } from "@/components/ui/link";
import { useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!otp) {
      setError("Please enter the verification code");
      return;
    }

    if (otp.length < 4) {
      setError("Please enter all 4 digits");
      return;
    }

    console.log("OTP submitted:", otp);
    navigate("/auth/set-new-password");
  };

  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <AuthTitle
          title="Password reset"
          des="A verification code has been sent to "
          email="yourname@mail.com."
        />
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-6">
          <div className="space-y-2">
            <InputOTP maxLength={4} value={otp} onChange={setOtp}>
              <InputOTPGroup className="inline-flex w-full items-center justify-between gap-2.5">
                {Array.from({ length: 4 }).map((_, index) => (
                  <InputOTPSlot
                    key={index}
                    index={index}
                    className="h-12 w-full rounded-[4px] border-gray-scale200 text-center text-2xl shadow-lg"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
            {error && (
              <p className="text-sm text-red-500 font-sf-pro-display">{error}</p>
            )}
          </div>
          <div className="space-y-1 sm:space-y-2">
            <Button
              type="submit"
              className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-semibold"
            >
              Continue
            </Button>
            <Link
              href={"/auth/sign-in"}
              className="flex items-center justify-center gap-1 font-sf-pro-display text-sm font-semibold text-gray-scale1100"
            >
              <FaArrowLeftLong />
              <span>Back to login</span>
            </Link>
          </div>
        </form>

        <div className="flex items-center justify-center gap-1">
          <p className="font-sf-pro-display text-xs text-text-primary sm:text-sm">
            Didn’t receive the code?
          </p>
          <Link
            href={"/auth/forgot-password"}
            className="p-0 font-sf-pro-display text-xs text-primary sm:text-sm"
          >
            Click here to resend it.
          </Link>
        </div>
      </div>
      <TrustedUser />
    </div>
  );
};

export default ResetPasswordPage;
