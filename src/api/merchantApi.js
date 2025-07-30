import axios from "axios";
export const BASE_URL = import.meta.env.VITE_BACKEND_API;

export const createMerchant = async (userId, formData, token) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/merchant/create/${userId}`,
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
    } else {
      return response;
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Merchant creation";
    console.error("Merchant create error:", message);
    return error;
  }
};

export const updateMerchant = async (userId, formData, token) => {
  try {
    const response = await axios.put(
      `${BASE_URL}/merchant/update/${userId}`,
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
    } else {
      return response;
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Merchant creation";
    console.error("Merchant update error:", message);
    return error;
  }
};
