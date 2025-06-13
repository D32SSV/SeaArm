import axios from "axios";
const BASE_URL = import.meta.env.VITE_BACKEND_API;

export const login = async (formdata) => {
  try {
    const response = await axios.post(`${BASE_URL}/login`, formdata, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return response.data;
    } else {
      return response.data;
    }
  } catch (error) {}
};
