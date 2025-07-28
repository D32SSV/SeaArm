import axios from "axios";
import { BASE_URL } from "./authApi";

export const createProcessor = async (userId, formData, token) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/processor/create/${userId}`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (response.status === 200 || response.success) {
      return response.data;
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Processor Card creation";
    console.error("Processor create error:", message);
    return message;
  }
};
