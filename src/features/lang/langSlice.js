import { createSlice } from "@reduxjs/toolkit";

const savedLang = localStorage.getItem("app_lang");
const initialLang = savedLang === "en" || savedLang === "ar" ? savedLang : "ar";

const langSlice = createSlice({
  name: "lang",
  initialState: {
    currentLang: initialLang,
    dir: initialLang === "ar" ? "rtl" : "ltr",
  },
  reducers: {
    toggleLanguage(state) {
      state.currentLang = state.currentLang === "ar" ? "en" : "ar";
      state.dir = state.currentLang === "ar" ? "rtl" : "ltr";
      localStorage.setItem("app_lang", state.currentLang);
    },
    setLanguage(state, action) {
      state.currentLang = action.payload === "en" ? "en" : "ar";
      state.dir = state.currentLang === "ar" ? "rtl" : "ltr";
      localStorage.setItem("app_lang", state.currentLang);
    },
  },
});

export const { toggleLanguage, setLanguage } = langSlice.actions;
export default langSlice.reducer;
