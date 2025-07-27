import axios from "axios";
export const BASE_URL = import.meta.env.VITE_BACKEND_API;
import { convertJsonToFormData } from "../utils/convertJsonToFormData";

export const createComplianceOrUpdateName = async (userId, formData, token) => {
  try {
    const multiPartFormData = convertJsonToFormData(formData);
    const response = await axios.post(
      `${BASE_URL}/compliance/create/${userId}`,
      multiPartFormData,
      {
        headers: {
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
      "An unknown error occurred during Compliance creation";
    console.error("Compliance create error:", message);
    return message;
  }
};