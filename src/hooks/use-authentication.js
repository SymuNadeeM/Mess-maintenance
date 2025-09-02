import { pathnames } from "@/constants/pathnames.constants";
import {
  changeUserPassword,
  getCurrentUser,
  refreshAccessToken,
  registerUser,
  sendForgotPasswordEmail,
  sendVerificationEmail,
  setUserPassword,
  signInWithEmailPassword,
  signInWithPhone,
  verifyEmailOTP,
  verifyForgotPasswordOTP,
} from "@/services/queries/auth-services";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const useAuthentication = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Login form
  const loginForm = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Register form
  const registerForm = useForm({
    defaultValues: {
      email: "",
      phone: "",
      role: `${import.meta.env.VITE_DEFAULT_ROLE}`,
    },
  });

  // Phone login form
  const phoneLoginForm = useForm({
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  // Forgot password form
  const forgotPasswordForm = useForm({
    defaultValues: {
      email: "",
    },
  });

  // OTP verification form for forgot password
  const otpForm = useForm({
    defaultValues: {
      otp: 0,
      email: "",
      password: "",
    },
  });

  // Change password form
  const changePasswordForm = useForm({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
    },
  });

  // Email login mutation
  const loginMutation = useMutation({
    mutationFn: signInWithEmailPassword,
    onSuccess: (data) => {
      const accessToken = data.data?.accessToken;
      const refreshToken = data.data?.refreshToken;

      if (accessToken) {
        Cookies.set("accessToken", accessToken, { expires: 7 });
      }
      if (refreshToken) {
        Cookies.set("refreshToken", refreshToken, { expires: 30 });
      }

      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      navigate(pathnames.root.home);
    },
    onError: (error) => {
      console.error("Login failed:", error.message);
    },
  });

  // Phone login mutation
  const phoneLoginMutation = useMutation({
    mutationFn: signInWithPhone,
    onSuccess: (data) => {
      const accessToken = data.data?.accessToken;
      const refreshToken = data.data?.refreshToken;

      if (accessToken) {
        Cookies.set("accessToken", accessToken, { expires: 7 });
      }
      if (refreshToken) {
        Cookies.set("refreshToken", refreshToken, { expires: 30 });
      }

      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      navigate(pathnames.root.home);
    },
    onError: (error) => {
      console.error("Phone login failed:", error.message);
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      console.log("Registration successful:", data);

      // Extract tokens from the nested response structure
      const accessToken = data.data?.accessToken;
      const refreshToken = data.data?.refreshToken;

      if (accessToken) {
        Cookies.set("accessToken", accessToken, { expires: 7 });
      }
      if (refreshToken) {
        Cookies.set("refreshToken", refreshToken, { expires: 30 });
      }

      // Invalidate current user query to refetch with new token
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
    },
    onError: (error) => {
      console.error("Registration failed:", error.message);
    },
  });

  // Refresh token mutation
  const refreshTokenMutation = useMutation({
    mutationFn: refreshAccessToken,
    onSuccess: (data) => {
      Cookies.set("accessToken", data.accessToken, { expires: 7 });
      if (data.refreshToken) {
        Cookies.set("refreshToken", data.refreshToken, { expires: 30 });
      }
    },
    onError: (error) => {
      console.error("Token refresh failed:", error.message);
      // Clear cookies and redirect to login
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
      navigate(pathnames.auth.login);
    },
  });

  // Forgot password mutation
  const forgotPasswordMutation = useMutation({
    mutationFn: sendForgotPasswordEmail,
    onSuccess: (data) => {
      console.log("Forgot password email sent:", data);
    },
    onError: (error) => {
      console.error("Forgot password failed:", error.message);
    },
  });

  // Verify forgot password OTP mutation
  const verifyForgotPasswordMutation = useMutation({
    mutationFn: verifyForgotPasswordOTP,
    onSuccess: (data) => {
      console.log("Password reset successful:", data);
      navigate(pathnames.auth.login);
    },
    onError: (error) => {
      console.error("Password reset failed:", error.message);
    },
  });

  // Set password mutation
  const setPasswordMutation = useMutation({
    mutationFn: setUserPassword,
    onSuccess: (data) => {
      console.log("Password set successfully:", data);
    },
    onError: (error) => {
      console.error("Set password failed:", error.message);
    },
  });

  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: changeUserPassword,
    onSuccess: (data) => {
      console.log("Password changed successfully:", data);
    },
    onError: (error) => {
      console.error("Change password failed:", error.message);
    },
  });

  // Send verification email mutation
  const sendVerificationMutation = useMutation({
    mutationFn: sendVerificationEmail,
    onSuccess: (data) => {
      console.log("Verification email sent:", data);
    },
    onError: (error) => {
      console.error("Send verification email failed:", error.message);
    },
  });

  // Verify email OTP mutation
  const verifyEmailMutation = useMutation({
    mutationFn: verifyEmailOTP,
    onSuccess: (data) => {
      console.log("Email verified successfully:", data);
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
    },
    onError: (error) => {
      console.error("Email verification failed:", error.message);
    },
  });

  // Get current user query
  const {
    data: currentUser,
    isLoading: isLoadingUser,
    error: userError,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    enabled: !!Cookies.get("accessToken"),
    staleTime: 1000 * 60 * 5, // 5 minutes
    cacheTime: 1000 * 60 * 30, // 30 minutes
    onError: (error) => {
      if (error.status === 401) {
        const refreshToken = Cookies.get("refreshToken");
        if (refreshToken) {
          refreshTokenMutation.mutate(refreshToken);
        } else {
          Cookies.remove("accessToken");
          navigate(pathnames.auth.login);
        }
      }
    },
  });

  // Form submit handlers
  const onSubmitLogin = async (data) => {
    loginMutation.mutate(data);
  };

  const onSubmitPhoneLogin = async (data) => {
    phoneLoginMutation.mutate(data);
  };

  const onSubmitRegister = async (data) => {
    registerMutation.mutate(data);
  };

  const onSubmitForgotPassword = async (data) => {
    forgotPasswordMutation.mutate(data.email);
  };

  const onSubmitVerifyForgotPassword = async (data) => {
    verifyForgotPasswordMutation.mutate(data);
  };

  const onSubmitSetPassword = async (data) => {
    setPasswordMutation.mutate(data);
  };

  const onSubmitChangePassword = async (data) => {
    changePasswordMutation.mutate(data);
  };

  const onSubmitSendVerification = async (data) => {
    sendVerificationMutation.mutate(data.email);
  };

  const onSubmitVerifyEmail = async (data) => {
    verifyEmailMutation.mutate(data);
  };

  const logout = () => {
    Cookies.remove("accessToken");
    Cookies.remove("refreshToken");
    queryClient.clear();
    navigate(pathnames.auth.login);
  };

  return {
    // React Hook Form functions
    // Login form
    register: loginForm.register,
    handleSubmit: loginForm.handleSubmit,
    errors: loginForm.formState.errors,

    // Register form
    registerFormRegister: registerForm.register,
    registerFormHandleSubmit: registerForm.handleSubmit,
    registerFormErrors: registerForm.formState.errors,

    // Phone login form
    phoneLoginRegister: phoneLoginForm.register,
    phoneLoginHandleSubmit: phoneLoginForm.handleSubmit,
    phoneLoginErrors: phoneLoginForm.formState.errors,

    // Forgot password form
    forgotPasswordRegister: forgotPasswordForm.register,
    forgotPasswordHandleSubmit: forgotPasswordForm.handleSubmit,
    forgotPasswordErrors: forgotPasswordForm.formState.errors,

    // OTP form
    otpRegister: otpForm.register,
    otpHandleSubmit: otpForm.handleSubmit,
    otpErrors: otpForm.formState.errors,

    // Change password form
    changePasswordRegister: changePasswordForm.register,
    changePasswordHandleSubmit: changePasswordForm.handleSubmit,
    changePasswordErrors: changePasswordForm.formState.errors,

    // Forms (if you need the full form objects)
    loginForm,
    registerForm,
    phoneLoginForm,
    forgotPasswordForm,
    otpForm,
    changePasswordForm,

    // Mutations
    loginMutation,
    phoneLoginMutation,
    registerMutation,
    refreshTokenMutation,
    forgotPasswordMutation,
    verifyForgotPasswordMutation,
    setPasswordMutation,
    changePasswordMutation,
    sendVerificationMutation,
    verifyEmailMutation,

    // Current user data
    currentUser,
    isLoadingUser,
    userError,

    // Submit handlers
    onSubmitLogin,
    onSubmitPhoneLogin,
    onSubmitRegister,
    onSubmitForgotPassword,
    onSubmitVerifyForgotPassword,
    onSubmitSetPassword,
    onSubmitChangePassword,
    onSubmitSendVerification,
    onSubmitVerifyEmail,

    // Utility functions
    logout,

    // Loading states
    isLoading: loginMutation.isLoading || phoneLoginMutation.isLoading,
    isRegistering: registerMutation.isLoading,
    isSendingForgotPassword: forgotPasswordMutation.isLoading,
    isVerifyingForgotPassword: verifyForgotPasswordMutation.isLoading,
    isSettingPassword: setPasswordMutation.isLoading,
    isChangingPassword: changePasswordMutation.isLoading,
    isSendingVerification: sendVerificationMutation.isLoading,
    isVerifyingEmail: verifyEmailMutation.isLoading,
  };
};

export default useAuthentication;
