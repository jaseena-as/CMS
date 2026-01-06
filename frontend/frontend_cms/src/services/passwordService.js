import api from "./api";

// STEP 1 → Send OTP
export const sendOtp = (email) => {
  return api.post("/send-otp/", { email });
};

// STEP 2 → Verify OTP
export const verifyOtp = (email, otp) => {
  return api.post("/verify-otp/", { email, otp });
};

// STEP 3 → Reset Password
export const resetPassword = (email, otp, newPassword) => {
  return api.post("/reset-password/", {
    email,
    otp,
    password: newPassword,
  });
};
