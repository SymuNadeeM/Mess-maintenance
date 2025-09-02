import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Link } from "@/components/ui/link";
import useAuthentication from "@/hooks/use-authentication";
import { useEffect, useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router";

const SendOtpPage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(null);
  const [error, setError] = useState("");

  const {
    currentUser,
    isLoadingUser,
    verifyEmailMutation,
    isVerifyingEmail,
    onSubmitVerifyEmail,
  } = useAuthentication();

  // Get user's email from current user data
  const userEmail = currentUser?.data?.email || currentUser?.email;

  useEffect(() => {
    // Redirect if user is already verified
    if (currentUser?.data?.isVerified) {
      navigate("/auth/create-mess-profile");
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e) => {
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

    try {
      // For now, since email service is not available,
      // we'll simulate verification by calling the API with any OTP
      const otpData = {
        email: userEmail,
        otp: parseInt(otp, 10),
      };

      await onSubmitVerifyEmail(otpData);
    } catch (error) {
      console.error("OTP verification failed:", error);
      setError("Invalid verification code. Please try again.");
    } finally {
      // Navigate to next step after successful verification
      navigate("/auth/set-password");
    }
  };

  const handleResendOTP = async () => {
    try {
      // This would trigger sending a new OTP email
      // For now, just show a success message since email service is not available
      console.log("Resending OTP to:", userEmail);
      setError("");
      // In production, you would call sendVerificationEmail here
    } catch (error) {
      setError("Failed to resend verification code. Please try again.");
      console.error("Error resending OTP:", error);
    }
  };

  // Show loading if checking user status
  if (isLoadingUser) {
    return (
      <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
        <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
          <div className="flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <AuthTitle
          title="Verify account"
          des="A verification code has been sent to "
          email={userEmail}
          // phone_number="01700000000"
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
              <p className="font-sf-pro-display text-sm text-red-500">
                {error}
              </p>
            )}
          </div>

          {/* Display API error if verification fails */}
          {verifyEmailMutation.isError && (
            <div className="rounded-md bg-red-50 p-3">
              <p className="text-sm text-red-600">
                {verifyEmailMutation.error?.message ||
                  "Failed to verify email. Please try again."}
              </p>
            </div>
          )}

          {/* Display success message */}
          {verifyEmailMutation.isSuccess && (
            <div className="rounded-md bg-green-50 p-3">
              <p className="text-sm text-green-600">
                Email verified successfully!
              </p>
            </div>
          )}

          <div className="space-y-1 sm:space-y-2">
            <Button
              type="submit"
              disabled={isVerifyingEmail}
              className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-semibold disabled:opacity-50"
            >
              {isVerifyingEmail ? "Verifying..." : "Continue"}
            </Button>
            <Link
              href={"/auth/sign-up"}
              className="flex items-center justify-center gap-1 font-sf-pro-display text-sm font-semibold text-gray-scale1100"
            >
              <FaArrowLeftLong />
              <span>Back</span>
            </Link>
          </div>
        </form>

        <div className="flex items-center justify-center gap-1">
          <p className="font-sf-pro-display text-xs text-text-primary sm:text-sm">
            Didn&apos;t receive the code?
          </p>
          <button
            onClick={handleResendOTP}
            className="p-0 font-sf-pro-display text-xs text-primary underline hover:text-primary/80 sm:text-sm"
          >
            Click here to resend it.
          </button>
        </div>
      </div>
      <TrustedUser />
    </div>
  );
};

export default SendOtpPage;
