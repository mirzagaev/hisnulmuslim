import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import Startseite from '../screens/Startseite';
import Suche from '../screens/Suche';
import CategoryTabShell from './CategoryTabShell';

// Zeigt bei aktiver Suche die Suchergebnisse, sonst die Startseite. Der Wechsel
// passiert bewusst nur hier innerhalb des "home"-Tabs: Würde stattdessen der ganze
// Tab-Navigator ausgetauscht, würde er beim ersten Buchstaben neu gemountet – das
// Kategorien-Karussell (react-native-tab-view) ruft beim Mounten Keyboard.dismiss()
// auf, und die Suchleiste verliert den Fokus.
function StartseiteOderSuche(props) {
  const searchTerm = useSelector((state: RootState) => state.kapiteln.searchTerm);
  return searchTerm ? <Suche {...props} /> : <Startseite {...props} />;
}

export default function Kategorien({ navigation }) {
  return <CategoryTabShell contentName="home" content={StartseiteOderSuche} navigation={navigation} />;
}
