import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import logger from "redux-logger";

const customLogger = (store) => (next) => (action) => {
  console.log("%c Custom Logger:", "color: green; font-weight: bold;", action);
  return next(action);
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(customLogger, logger),
});
