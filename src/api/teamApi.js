import axios from "axios";
const BASE_URL = import.meta.env.VITE_BACKEND_API;

export const createTeam = async (formData, token) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/crmTeam/createTeam/${formData.user}`,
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
      throw new Error("Could not create Team");
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Team creation";
    console.error("Team Create error:", message);
    throw new Error(message);
  }
};

export const editTeam = async (formData, token) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/crmTeam/editTeam/${formData.user}`,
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
      throw new Error("Could not create Team");
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred during Team creation";
    console.error("Team Create error:", message);
    throw new Error(message);
  }
};