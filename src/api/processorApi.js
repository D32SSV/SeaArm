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

export const updateProcessor = async (userId, formData, token) => {
  try {
    console.log("HIT HERE");

    const response = await axios.put(
      `${BASE_URL}/processor/update/${userId}`,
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
      "An unknown error occurred during updating Processor Card";
    console.error("Processor update error:", message);
    return message;
  }
};
