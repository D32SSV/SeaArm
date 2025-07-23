import axios from "axios";
export const BASE_URL = import.meta.env.VITE_BACKEND_API;
import { convertJsonToFormData } from "../utils/convertJsonToFormData";

export const createLead = async (userId, formData, token) => {
  try {
    const multiPartFormData = convertJsonToFormData(formData);
    const response = await axios.post(
      `${BASE_URL}/lead/create/${userId}`,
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
      "An unknown error occurred during Event creation";
    console.error("Event create error:", message);
    return message;
  }
};

export const updateLead = async (userId, formData, token) => {
  try {
    const multiPartFormData = convertJsonToFormData(formData);
    const response = await axios.put(
      `${BASE_URL}/lead/update/${userId}`,
      multiPartFormData,
      {
        headers: {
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
      "An unknown error occurred during Lead updation";
    console.error("Lead update error:", message);
    return error;
  }
};