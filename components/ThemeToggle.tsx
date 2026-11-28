import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import tw from 'twrnc';
import { RootState } from '../redux/store';
import { setThemePreference, ThemePreference } from '../redux/slices/settingsSlice';
import { useAppTheme } from '../theme/ThemeContext';
import { BRAND } from '../theme/colors';

const OPTIONS: Array<{ value: ThemePreference; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
  { value: 'system', label: 'System', icon: 'phone-portrait-outline' },
  { value: 'light', label: 'Hell', icon: 'sunny-outline' },
  { value: 'dark', label: 'Dunkel', icon: 'moon-outline' },
];

// Segment-Umschalter für das Farbschema: Geräte-Einstellung / Hell / Dunkel.
export default function ThemeToggle() {
  const dispatch = useDispatch();
  const preference = useSelector((state: RootState) => state.settings.themePreference);
  const dark = useAppTheme() === 'dark';

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel="Darstellung"
      style={[tw`flex-row rounded-xl p-1`, dark ? tw`bg-neutral-800` : tw`bg-neutral-100`]}
    >
      {OPTIONS.map(({ value, label, icon }) => {
        const active = preference === value;
        const color = active ? (dark ? '#ffffff' : BRAND.primary) : dark ? '#a3a3a3' : '#737373';
        return (
          <Pressable
            key={value}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            accessibilityLabel={`Darstellung: ${label}`}
            onPress={() => dispatch(setThemePreference(value))}
            style={[
              tw`flex-1 flex-row items-center justify-center rounded-lg py-2`,
              active && (dark ? tw`bg-neutral-700` : tw`bg-white shadow-sm`),
            ]}
          >
            <Ionicons name={icon} size={16} color={color} />
            <Text style={[tw`ml-1.5 text-xs font-medium`, { color }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
