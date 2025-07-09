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
    console.error("Note delete error:", message);
    return error;
  }
};

export const deleteNote = async (userId, formData, token) => {
  try {
    const response = await axios.delete(`${BASE_URL}/note/delete/${userId}`, {
      data: formData,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.status === 200) {
      return response.data;
    } else {
      return response;
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Note deletion";
    console.error("Note delete error:", message);
    return error;
  }
};

export const editNote = async (userId, formData, token) => {
  try {
    const response = await axios.put(
      `${BASE_URL}/note/edit/${userId}`,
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
      "An unknown error occurred during Note updation";
    console.error("Note update error:", message);
    return error;
  }
};
