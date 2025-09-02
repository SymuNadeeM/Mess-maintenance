import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router";

const SetNewPasswordPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Limit input to 8 characters
    if (value.length <= 8) {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      if (name === "password") {
        setPasswordStrength(checkPasswordStrength(value));
        setErrors((prev) => ({ ...prev, password: "" }));
      }

      if (name === "confirmPassword") {
        setErrors((prev) => ({ ...prev, confirmPassword: "" }));
      }
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { password: "", confirmPassword: "" };

    if (!formData.password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (passwordStrength < 3) {
      newErrors.password = "Password is too weak";
      isValid = false;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      navigate("/auth/reset-done");
    }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;

    // Length check
    if (password.length >= 8) strength += 1;

    // Contains number
    if (/\d/.test(password)) strength += 1;

    // Contains lowercase
    if (/[a-z]/.test(password)) strength += 1;

    // Contains uppercase
    if (/[A-Z]/.test(password)) strength += 1;

    // Contains special character
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 1;

    return strength;
  };

  const getStrengthColor = (index) => {
    if (index < passwordStrength) {
      switch (passwordStrength) {
        case 1:
          return "bg-red-500";
        case 2:
          return "bg-orange-500";
        case 3:
          return "bg-yellow-500";
        case 4:
          return "bg-blue-500";
        case 5:
          return "bg-success";
        default:
          return "bg-gray-overlay";
      }
    }
    return "bg-gray-overlay";
  };

  /*   const getStrengthText = () => {
    switch (passwordStrength) {
      case 1: return "Very Weak";
      case 2: return "Weak";
      case 3: return "Medium";
      case 4: return "Strong";
      case 5: return "Very Strong";
      default: return "";
    }
  }; */

  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-12 sm:rounded-3xl sm:p-16">
        <AuthTitle
          title="Set new password"
          des="Use at least 8 characters with a mix of letters, numbers, and symbols. Avoid easy-to-guess details."
        />
        <form
          action="#"
          onSubmit={handleSubmit}
          className="space-y-3 sm:space-y-6"
        >
          {/* Password Input */}
          <div className="space-y-2 sm:space-y-3">
            <div className="space-y-1 sm:space-y-2">
              <label
                htmlFor="password"
                className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
              >
                Password
              </label>
              <div
                className={`h-8 w-full rounded-[4px] border-l border-r border-t ${
                  formData.password
                    ? "border-gray-scale500A ring-[4px] ring-[#e5e6fe]"
                    : "border-gray-scale200"
                }`}
              >
                <div
                  className={`flex h-8 w-full items-center justify-between gap-1 rounded-[4px] border-b-[2px] px-3 py-2.5 ${
                    formData.password
                      ? "border-primary"
                      : "border-gray-scale500A"
                  }`}
                >
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    maxLength={8}
                    placeholder="• • • • • • • •"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="h-full w-[90%] border-none bg-white font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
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
                <p className="text-sm text-red-500">{errors.password}</p>
              )}
            </div>
            <div className="space-y-1">
              <div className="grid grid-cols-5 gap-1">
                {[...Array(5)].map((_, index) => (
                  <div
                    key={index}
                    className={`h-1 w-full rounded-[4px] transition-colors ${getStrengthColor(index)}`}
                  />
                ))}
              </div>
              {/*   <p className="text-xs font-sf-pro-display text-gray-scale700">
                Password Strength: {getStrengthText()}
              </p> */}
            </div>
          </div>
          {/* Confirm Password Input */}
          <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="confirmPassword"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              Confirm Password
            </label>
            <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
              <div className="flex h-8 items-center justify-between rounded-[4px] border-b border-[#09114252] bg-white px-3 py-2.5">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  maxLength={8}
                  placeholder="Retype your password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-[90%] border-none bg-transparent px-0 py-0 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <div
                  className="cursor-pointer text-gray-scale700"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FiEye /> : <FiEyeOff />}
                </div>
              </div>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">{errors.confirmPassword}</p>
            )}
          </div>
          {/* Buttons and Links */}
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

export default SetNewPasswordPage;
