import axios from "axios";
import { BASE_URL } from "./authApi";

export const getTxnById = async (userId, txnId, token) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/txn/${userId}?txnId=${txnId}`,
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
      throw new Error("Could not find Transaction");
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred while finding Transaction";
    console.error("Something went wrong:", message);
    throw new Error(message);
  }
};

export const getFilteredTxns = async (userId, filter, token) => {
  try {
    const { merchant, limit, processor, startDate, endDate, status } = filter;
    const params = new URLSearchParams({
      merchant,
      limit,
      processor,
      startDate,
      endDate,
      status,
    });
    const response = await axios.get(
      `${BASE_URL}/txn/filter/${userId}?${params.toString()}`,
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
      throw new Error("Could not find filtered Transactions");
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred while finding filtered Transaction";
    console.error("Something went wrong:", message);
    throw new Error(message);
  }
};
