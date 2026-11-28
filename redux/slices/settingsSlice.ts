import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 'system' = Einstellung des Geräts übernehmen, sonst fest Hell/Dunkel.
export type ThemePreference = 'system' | 'light' | 'dark';

interface SettingsState {
  themePreference: ThemePreference;
}

const initialState: SettingsState = {
  themePreference: 'system',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setThemePreference: (state, action: PayloadAction<ThemePreference>) => {
      state.themePreference = action.payload;
    },
  },
});

export const { setThemePreference } = settingsSlice.actions;
export default settingsSlice.reducer;
