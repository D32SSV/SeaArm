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

export const deleteCompianceDoc = async (userId, formData, token) => {
  try {
    const response = await axios.delete(
      `${BASE_URL}/compliance/delete/${userId}`,
      {
        data: formData,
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
      "An unknown error occurred during doc deletion";
    console.error("doc delete error:", message);
    return message;
  }
};

export const updateComplianceStatus = async (userId, formData, token) => {
  try {
    const response = await axios.put(
      `${BASE_URL}/compliance/update/${userId}`,
      formData,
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
      "An unknown error occurred while updating Compliance";
    console.error("Compliance update error:", message);
    return message;
  }
};
