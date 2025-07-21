import axios from "axios";
import { BASE_URL } from "./authApi";
import { convertJsonToFormData } from "../utils/convertJsonToFormData";

export const createEvent = async (userId, formData, token) => {
  try {
    const multiPartFormData = convertJsonToFormData(formData);
    const response = await axios.post(
      `${BASE_URL}/event/create/${userId}`,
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
      "An unknown error occurred during Event creation";
    console.error("Event create error:", message);
    return error;
  }
};

export const updateEvent = async (userId, formData, token) => {
  try {
    const multiPartFormData = convertJsonToFormData(formData);
    const response = await axios.put(
      `${BASE_URL}/event/update/${userId}`,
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
      "An unknown error occurred during Event updation";
    console.error("Event update error:", message);
    return error;
  }
};
