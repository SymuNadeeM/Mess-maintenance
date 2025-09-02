import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { Separator } from "@/components/ui/separator";
import useAuthentication from "@/hooks/use-authentication";
import { useNavigate } from "react-router-dom";
import googleIcon from "../assets/icons/google-icon.svg";

const RegisterPage = () => {
  const navigate = useNavigate();

  const {
    registerFormRegister,
    registerFormHandleSubmit,
    registerFormErrors,
    onSubmitRegister,
    isRegistering,
    registerMutation,
  } = useAuthentication();

  const onSubmit = async (data) => {
    // Transform phone_number to phone for API
    const transformedData = {
      email: data.email,
      // phone: data.phone,
      role: data.role,
    };

    try {
      await onSubmitRegister(transformedData);
      // Navigate to OTP page on successful registration
      navigate("/auth/send-otp");
    } catch (error) {
      // Error is already handled in the hook
      console.error("Registration failed:", error);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      // Implement Google signup logic
      // Example: await signInWithGoogle();
      navigate("/auth/send-otp");
    } catch (error) {
      console.error("Google signup failed:", error);
    }
  };

  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <AuthTitle
          title="Create account"
          des="Enter your credentials to create your account"
        />

        <form
          onSubmit={registerFormHandleSubmit(onSubmit)}
          className="space-y-3 sm:space-y-6"
        >
          <Button
            type="button"
            onClick={handleGoogleSignup}
            disabled={isRegistering}
            className="flex h-8 w-full items-center justify-center gap-1 rounded-[4px] border bg-white font-sf-pro-display text-sm font-semibold text-primary-900 hover:bg-white disabled:opacity-50"
          >
            <img src={googleIcon} alt="googleIcon" />
            {isRegistering ? "Processing..." : "Use google account"}
          </Button>
          <div className="relative my-4 flex items-center justify-center overflow-hidden">
            <Separator className="h-0 border-t border-dashed bg-transparent" />
            <div className="bg-transparent px-2 text-center text-sm text-[#757995]">
              OR
            </div>
            <Separator className="h-0 border-t border-dashed bg-transparent" />
          </div>
          <div className="space-y-2 sm:space-y-3">
            <div className="space-y-1 sm:space-y-2">
              <label
                htmlFor="email"
                className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
              >
                Email address
              </label>
              <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
                <Input
                  {...registerFormRegister("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="email"
                  placeholder="yourname@mail.com"
                  className="h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              {registerFormErrors.email && (
                <p className="pl-1 text-xs text-red-500">
                  {registerFormErrors.email.message}
                </p>
              )}
            </div>
            <div className="space-y-1 sm:space-y-2">
              <label
                htmlFor="phone"
                className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
              >
                Phone number
              </label>
              <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
                <div className="flex h-full w-full items-center justify-between rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5">
                  <Input
                    {...registerFormRegister("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[0-9]+$/,
                        message: "Please enter a valid phone number",
                      },
                      minLength: {
                        value: 11,
                        message: "Please enter a valid phone number",
                      },
                      maxLength: {
                        value: 11,
                        message: "Please enter a valid phone number",
                      },
                    })}
                    type="number"
                    name="phone"
                    maxLength={11}
                    placeholder="e.g. 01234567890"
                    className="w-[90%] appearance-none border-none bg-transparent px-0 py-0 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
              </div>
              {registerFormErrors.phone && (
                <p className="pl-1 text-xs text-red-500">
                  {registerFormErrors.phone.message}
                </p>
              )}
            </div>
          </div>

          {/* Display API error if registration fails */}
          {registerMutation.isError && (
            <div className="rounded-md bg-red-50 p-3">
              <p className="text-sm text-red-600">
                {registerMutation.error?.message ||
                  "Registration failed. Please try again."}
              </p>
            </div>
          )}

          {/* Display success message */}
          {registerMutation.isSuccess && (
            <div className="rounded-md bg-green-50 p-3">
              <p className="text-sm text-green-600">
                Registration successful! Verification email sent.
              </p>
            </div>
          )}

          <Button
            type="submit"
            disabled={isRegistering}
            className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-semibold disabled:opacity-50"
          >
            {isRegistering ? "Processing..." : "Sign up"}
          </Button>
        </form>

        <div className="flex items-center justify-center gap-1">
          <p className="font-sf-pro-display text-sm text-text-primary">
            Already have an account?
          </p>
          <Link
            to="/auth/sign-in"
            className="p-0 font-sf-pro-display text-sm text-primary"
          >
            Login
          </Link>
        </div>
      </div>
      <TrustedUser />
    </div>
  );
};

export default RegisterPage;
