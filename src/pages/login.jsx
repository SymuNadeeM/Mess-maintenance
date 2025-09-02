import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import useAuthentication from "@/hooks/use-authentication";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import googleIcon from "../assets/icons/google-icon.svg";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    onSubmitLogin,
    loginMutation,
  } = useAuthentication();

  const onSubmit = async (data) => {
    try {
      await onSubmitLogin(data);
    } catch (error) {
      // Error is already handled in the hook
      console.error("Login failed:", error);
    }
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <AuthTitle
          title="Login"
          des="Enter your credentials to access your account"
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-3 sm:space-y-6"
        >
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
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  placeholder="yourname@mail.com"
                  className="h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              {errors.email && (
                <p className="pl-1 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div className="space-y-1 sm:space-y-2">
              <label
                htmlFor="password"
                className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
              >
                Password
              </label>
              <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
                <div className="flex h-full w-full items-center justify-between rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5">
                  <Input
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                    })}
                    type={showPassword ? "text" : "password"}
                    placeholder="• • • • • • • •"
                    className="w-[90%] border-none bg-transparent px-0 py-0 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  <div
                    className="cursor-pointer text-gray-scale700"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEye /> : <FiEyeOff />}
                  </div>
                </div>
              </div>
              {errors.password && (
                <p className="pl-1 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          {/* Display API error if login fails */}
          {loginMutation.isError && (
            <div className="rounded-md bg-red-50 p-3">
              <p className="text-sm text-red-600">
                {loginMutation.error?.message ||
                  "Login failed. Please check your credentials and try again."}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 sm:gap-3">
              <Checkbox
                // {...register("rememberMe")}
                className="rounded-[4px] border-[#09114252]"
              />
              <p className="font-sf-pro-display text-sm text-gray-scale700">
                Remember me
              </p>
            </div>
            <Link
              to={"/auth/forgot-password"}
              className="font-sf-pro-display text-sm text-primary"
            >
              Forgot password
            </Link>
          </div>
          <div className="space-y-2">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-semibold"
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
            <Button
              type="button"
              onClick={handleGoogleLogin}
              className="flex h-8 w-full items-center justify-center gap-1 rounded-[4px] border bg-white font-sf-pro-display text-sm font-semibold text-primary-900 hover:bg-white"
            >
              <img src={googleIcon} alt="googleIcon" /> Login with google
            </Button>
          </div>
        </form>

        <div className="flex items-center justify-center gap-1">
          <p className="font-sf-pro-display text-sm text-text-primary">
            New here? Then
          </p>
          <Link
            to={"/auth/sign-up"}
            className="p-0 font-sf-pro-display text-sm text-primary"
          >
            Create account
          </Link>
        </div>
      </div>
      <TrustedUser />
    </div>
  );
};

export default LoginPage;
