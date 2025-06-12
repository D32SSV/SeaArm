import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import counterReducer from "./slice/counterSlice.js";
import authReducer from "./slice/authSlice.js";
import themeReducer from "./slice/themeSlice.js";

const rootReducer = combineReducers({
  counter: counterReducer,
  auth: authReducer,
  theme: themeReducer,
  // add other reducers here
});

const persistConfig = {
  key: "root",
  storage,
  // whitelist: ['counter'] // optionally persist only specific reducers
};
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
