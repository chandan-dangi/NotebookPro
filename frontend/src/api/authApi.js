import apiService from "./axios";

export const authService = {
  // 1. Signup: New user signup (Create)
  signupPost: async (signup) => {
    try {
      const response = await apiService.post("/signup", signup);
      return response;
    } catch (error) {
      console.error(
        "Signup error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // 2. OTP verify
  verifyOtpPost: async (signupEmail, verifyOtp) => {
    console.log("Api Service :", { email: signupEmail, otp: verifyOtp });
    try {
      const response = await apiService.post("/otp-verify", {
        email: signupEmail,
        otp: verifyOtp,
      });
      return response;
    } catch (error) {
      console.error(
        "OTP verify error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // 3. PUT/PATCH: Data update garna (Update)
  loginPost: async (login) => {
    try {
      const response = await apiService.post("/login", login, {
        withCredentials: true,
      });
      return response;
    } catch (error) {
      console.error("Login error throw", error.response?.data || error.message);
      throw error; // Component error handle throw
    }
  },

  // 4. forgot password email otp send
  forgotPassword: async (email) => {
    try {
      const response = await apiService.post("/forgot-password", email);
      return response;
    } catch (error) {
      console.error(
        "Forgot Password error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // 5. Forgot pssword change
  forgotPasswordChange: async (data) => {
    try {
      const response = await apiService.put("/forgot-password/change", data);
      return response;
    } catch (error) {
      console.error(
        "Forgot Password change error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // 4. DELETE: Data hatauna (Delete)
  deletePost: async (id) => {
    try {
      const response = await apiService.delete(`/posts/${id}`);
      return response.data;
    } catch (error) {
      console.error(
        "Delete post error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // 5. Logout: User logout (Delete cookie)
  logout: async () => {
    try {
      const res = await apiService.post("/logout", null);
      return res;
    } catch (error) {
      console.error(
        "Logout error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },
};
