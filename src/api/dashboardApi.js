import axios from "axios";
import { BASE_URL } from "./authApi";

export const getTransactionsRatePerMinute = async (userId, token) => {
  try {
    const response = await axios.get(`${BASE_URL}/dashboard/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.status === 200 || response.success) {
      return response.data;
    }
  } catch (messageerror) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred while getting dashboard data";
    console.error("Dashboard error:", message);
    return message;
  }
};
