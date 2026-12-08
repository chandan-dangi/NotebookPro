export const logoutController = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false, // must be true in production with HTTPS
      samesite: "lax", // Adjust as needed for your frontend domain samesite: "none" if frontend is on a different domain and secure: true
      maxage: 0,
    });
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
      error: error.message,
    });
  }
};
