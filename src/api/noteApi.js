import axios from "axios";
import { BASE_URL } from "./authApi";

export const createNote = async (userId, formData, token) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/note/create/${userId}`,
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
      "An unknown error occurred during Note creation";
    console.error("Task delete error:", message);
    return error;
  }
};

export const deleteNote = async () => {};
