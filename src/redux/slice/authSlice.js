import { createSlice } from "@reduxjs/toolkit";
import deepMerge from "../../utils/DeepMerge";

const initialState = {
  isLoggedIn: false,
  token: null,
  user: null,
  data: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.data = action.payload.data;
    },

    logout: () => {
      return initialState;
    },
    updateData: (state, action) => {
      state.data = deepMerge(state.data, action.payload);
    },
  },
});

export const { login, logout, updateData } = authSlice.actions;

export default authSlice.reducer;
