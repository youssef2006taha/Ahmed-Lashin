import { createSlice } from '@reduxjs/toolkit';

const initialTheme = localStorage.getItem('app_theme') === 'dark' ? 'dark' : 'light';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { theme: initialTheme, isMobileMenuOpen: false },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('app_theme', state.theme);
    },
    toggleMobileMenu(state) { state.isMobileMenuOpen = !state.isMobileMenuOpen; },
    closeMobileMenu(state) { state.isMobileMenuOpen = false; },
  },
});

export const { toggleTheme, toggleMobileMenu, closeMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;
