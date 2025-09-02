import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    // Handle form submission here
    console.log(data);
    navigate("/auth/reset-password");
  };

  return (
    <div className="flex w-full flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <AuthTitle
          title="Forgot password?"
          des="No worries, we'll send you reset instructions."
        />
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-6">
          <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="email"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              Email address
            </label>
            <div className="border-gray-scale200 h-8 w-full rounded-[4px] border-l border-r border-t">
              <Input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                placeholder="yourname@mail.com"
                className="border-gray-scale400 h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-1 sm:space-y-2">
            <Button
              type="submit"
              className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-semibold"
            >
              Reset password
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

export default ForgotPasswordPage;
