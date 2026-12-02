import { configureStore } from "@reduxjs/toolkit";
import langReducer from "../features/lang/langSlice";
import toastReducer from "../features/toast/toastSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    lang: langReducer,
    toast: toastReducer,
    ui: uiReducer,
  },
});
