import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import useAuthentication from "@/hooks/use-authentication";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router";

const SetPasswordPage = () => {
  const navigate = useNavigate();

  const { setPasswordMutation, isSettingPassword, currentUser, isLoadingUser } =
    useAuthentication();

  // Check if user is authenticated
  useEffect(() => {
    const accessToken = Cookies.get("accessToken");
    if (!accessToken) {
      // Redirect to login if no access token
      navigate("/auth/sign-in");
    }
  }, [navigate]);

  // Create a simple form for password input
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Password validation
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long";
    } else if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password)) {
      newErrors.password =
        "Password must contain at least one letter and one number";
    }

    // Confirm password validation
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      // Call setUserPassword API with the password
      await setPasswordMutation.mutateAsync({
        password: password,
        // Add user ID if required by your API
        userId: currentUser?.data?.id || currentUser?.id,
      });

      // Navigate to create mess profile on success
      navigate("/auth/create-mess-profile");
    } catch (error) {
      console.error("Set password failed:", error);
      setErrors({
        submit: error?.message || "Failed to set password. Please try again.",
      });
    }
  };

  // Show loading if checking user status
  if (isLoadingUser) {
    return (
      <div className="flex w-full flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
        <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
          <div className="flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <AuthTitle
          title="Set password"
          des="Create a secure password for your account"
        />

        <form onSubmit={onSubmit} className="space-y-3 sm:space-y-6">
          <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="password"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              New password
            </label>
            <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password}</p>
            )}
          </div>

          <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="confirmPassword"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              Confirm password
            </label>
            <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="********"
                className="h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-500">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Display API error if setting password fails */}
          {(setPasswordMutation.isError || errors.submit) && (
            <div className="rounded-md bg-red-50 p-3">
              <p className="text-sm text-red-600">
                {errors.submit ||
                  setPasswordMutation.error?.message ||
                  "Failed to set password. Please try again."}
              </p>
            </div>
          )}

          {/* Display success message */}
          {setPasswordMutation.isSuccess && (
            <div className="rounded-md bg-green-50 p-3">
              <p className="text-sm text-green-600">
                Password set successfully!
              </p>
            </div>
          )}

          <div className="space-y-1 sm:space-y-2">
            <Button
              type="submit"
              disabled={isSettingPassword}
              className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-semibold disabled:opacity-50"
            >
              {isSettingPassword ? "Setting password..." : "Set password"}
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
      </div>
      <TrustedUser />
    </div>
  );
};

export default SetPasswordPage;
