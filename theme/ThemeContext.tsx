import { createContext, useContext, useEffect } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';

export const ThemeContext = createContext<"light" | "dark">("light");
export const useAppTheme = () => useContext(ThemeContext);

// Ermittelt das tatsächlich aktive Farbschema aus der Nutzereinstellung
// (System / Hell / Dunkel). Bei "System" wird die Geräte-Einstellung übernommen.
export const useResolvedColorScheme = (): "light" | "dark" => {
  const preference = useSelector((state: RootState) => state.settings.themePreference);
  const systemScheme = useColorScheme();

  // Native Elemente (Statusleiste, Suchleiste, Tastatur, ...) ebenfalls umstellen.
  // 'unspecified' gibt die Steuerung wieder an das System zurück.
  useEffect(() => {
    try {
      Appearance.setColorScheme?.(preference === 'system' ? 'unspecified' : preference);
    } catch {
      // z.B. Web: nicht unterstützt - dann greift nur das App-eigene Styling
    }
  }, [preference]);

  if (preference === 'light' || preference === 'dark') return preference;
  return systemScheme === 'dark' ? 'dark' : 'light';
};
