import requests from "../api/http-service";

// Register a new user
const registerUser = async (userData) => {
  const response = await requests.post("/auth/register", userData);
  return response;
};

// Login with email
const signInWithEmailPassword = async (credentials) => {
  const response = await requests.post("/auth/login/email", credentials);
  return response;
};

// Login with phone
const signInWithPhone = async (credentials) => {
  const response = await requests.post("/auth/login/phone", credentials);
  return response;
};

// Refresh access token
const refreshAccessToken = async (refreshToken) => {
  const response = await requests.post("/auth/refresh-tokens", {
    refreshToken,
  });
  return response;
};

// Send forgot password email
const sendForgotPasswordEmail = async (email) => {
  const response = await requests.post("/auth/forgot-password", { email });
  return response;
};

// Verify forgot password OTP and set new password
const verifyForgotPasswordOTP = async (otpData) => {
  const response = await requests.post("/auth/forgot-password-verify", otpData);
  return response;
};

// Set password for a user
const setUserPassword = async (passwordData) => {
  const response = await requests.post("/auth/set-password", passwordData);
  return response;
};

// Change user password
const changeUserPassword = async (passwordData) => {
  const response = await requests.post("/auth/change-password", passwordData);
  return response;
};

// Send verification email
const sendVerificationEmail = async (email) => {
  const response = await requests.post("/auth/send-verify-email", { email });
  return response;
};

// Verify email with OTP
const verifyEmailOTP = async (otpData) => {
  const response = await requests.post("/auth/verify-email", otpData);
  return response;
};

// Get current user information
const getCurrentUser = async () => {
  const response = await requests.get("/auth/me");
  return response;
};

export {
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
};
