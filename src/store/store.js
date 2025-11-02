import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice"; // ✅ Import your reducer

export const store = configureStore({
  reducer: {
    auth: authReducer, // ✅ Register the auth slice
  },
});

export default store;