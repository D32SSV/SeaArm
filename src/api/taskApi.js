import axios from "axios";
import { BASE_URL } from "./authApi";

export const createTask = async (userId, formData, token) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/task/create/${userId}`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Could not create Task");
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Task creation";
    console.error("Task Create error:", message);
    throw new Error(message);
  }
};

export const editTask = async (userId, formData, token) => {
  try {
    const response = await axios.put(
      `${BASE_URL}/task/update/${userId}`,
      formData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Could not update Task");
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Task updation";
    console.error("Task Update error:", message);
    throw new Error(message);
  }
};

export const deleteTask = async (userId, formData, token) => {
  try {
    const response = await axios.delete(`${BASE_URL}/task/delete/${userId}`, {
      data: formData,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Could not delete Task");
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Task deletion";
    console.error("Task delete error:", message);
    throw new Error(message);
  }
};
