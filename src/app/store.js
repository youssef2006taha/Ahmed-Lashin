import { configureStore } from "@reduxjs/toolkit";
import langReducer from "../features/lang/langSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    lang: langReducer,
    ui: uiReducer,
  },
});
