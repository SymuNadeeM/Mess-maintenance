import AuthTitle from "@/components/shared/auth-title";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { useState } from "react";
import { BiInfoCircle } from "react-icons/bi";
import { useNavigate } from "react-router";

const InviteUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    role: "",
    emails: [],
    currentEmail: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    role: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleRoleChange = (value) => {
    setFormData((prev) => ({ ...prev, role: value }));
    setErrors((prev) => ({ ...prev, role: "" }));
  };

  const handleEmailChange = (e) => {
    setFormData((prev) => ({ ...prev, currentEmail: e.target.value }));
    setErrors((prev) => ({ ...prev, email: "" }));
  };

  const addEmail = (email) => {
    if (!validateEmail(email)) {
      setErrors((prev) => ({
        ...prev,
        email: "Please enter a valid email address",
      }));
      return false;
    }
    if (formData.emails.includes(email)) {
      setErrors((prev) => ({ ...prev, email: "Email already added" }));
      return false;
    }
    if (formData.emails.length >= 10) {
      setErrors((prev) => ({ ...prev, email: "Maximum 10 emails allowed" }));
      return false;
    }
    return true;
  };

  const handleKeyDown = (e) => {
    if (e.key === "," || e.key === "Enter") {
      e.preventDefault();
      const email = formData.currentEmail.trim();
      if (email && addEmail(email)) {
        setFormData((prev) => ({
          ...prev,
          emails: [...prev.emails, email],
          currentEmail: "",
        }));
      }
    }
  };

  const removeEmail = (emailToRemove) => {
    setFormData((prev) => ({
      ...prev,
      emails: prev.emails.filter((email) => email !== emailToRemove),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.role) {
      setErrors((prev) => ({ ...prev, role: "Please select a role" }));
      return;
    }
    if (formData.emails.length === 0) {
      setErrors((prev) => ({
        ...prev,
        email: "Please add at least one email",
      }));
      return;
    }

    setIsLoading(true);
    try {
      // Add your API call here
      console.log("Form submitted:", {
        role: formData.role,
        emails: formData.emails,
      });
      navigate("/user/profile");
      setFormData({ role: "", emails: [], currentEmail: "" });
    } catch (error) {
      console.error("Error inviting users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8 lg:w-[640px]">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 sm:space-y-8 sm:rounded-3xl sm:p-8">
        <AuthTitle
          title="Invite user"
          des="Type the email of the person to invite and pick their access level."
        />
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <Select value={formData.role} onValueChange={handleRoleChange}>
              <SelectTrigger
                className={`w-full rounded border border-gray-200 bg-white px-4 text-base ${
                  errors.role ? "border-red-500" : ""
                }`}
              >
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent className="w-full bg-white shadow">
                <SelectGroup>
                  <SelectItem value="resident">Resident</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            {errors.role && (
              <p className="text-sm text-red-500">{errors.role}</p>
            )}
          </div>

          <div className="space-y-1">
            <div
              className={`min-h-[100px] rounded border border-gray-200 bg-white p-3 ${
                errors.email ? "border-red-500" : ""
              }`}
            >
              <div className="flex flex-wrap gap-2">
                {formData.emails.map((email, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1"
                  >
                    <span className="text-sm">{email}</span>
                    <button
                      type="button"
                      onClick={() => removeEmail(email)}
                      className="ml-1 text-gray-500 hover:text-gray-700"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                <textarea
                  value={formData.currentEmail}
                  onChange={handleEmailChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter email here"
                  className="flex-1 resize-none border-none bg-transparent p-0 text-base focus:outline-none"
                  rows={1}
                  disabled={formData.emails.length >= 10}
                />
              </div>
            </div>
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
            <p className="flex items-center gap-1 text-sm text-gray-500">
              <BiInfoCircle className="text-red-600" />
              Add multiple emails by separating them with ( , ) commas.
            </p>
          </div>

          <div className="space-y-3 pt-8 lg:pt-12">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded bg-primary text-base font-medium text-white hover:bg-[#4338CA]"
            >
              {isLoading ? "Sending..." : "Send request"}
            </Button>
            <div className="text-center">
              <Link
                href="/"
                className="inline-block text-center text-base font-medium text-gray-600"
              >
                Skip now
              </Link>
            </div>
          </div>
        </form>
      </div>
      <TrustedUser />
    </div>
  );
};

export default InviteUser;
