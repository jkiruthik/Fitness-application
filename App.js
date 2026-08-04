import React, { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import HomeScreen from "./src/screens/HomeScreen";
import AnalyticsScreen from "./src/screens/AnalyticsScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import StreakScreen from "./src/screens/StreakScreen";
import BottomNavigation from "./src/Components/BottomNavigation";
import { ThemeProvider, useTheme } from "./src/theme";

const screens = {
  Home: HomeScreen,
  Analytics: AnalyticsScreen,
  Streak: StreakScreen,
  Profile: ProfileScreen,
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState("Home");
  const [isWorkoutComplete, setIsWorkoutComplete] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const Screen = screens[activeScreen];

  return (
    <ThemeProvider isDark={isDark}>
      <AppContent activeScreen={activeScreen} setActiveScreen={setActiveScreen} isWorkoutComplete={isWorkoutComplete} onCompleteWorkout={() => setIsWorkoutComplete(true)} isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} Screen={Screen} />
    </ThemeProvider>
  );
}

function AppContent({ activeScreen, setActiveScreen, isWorkoutComplete, onCompleteWorkout, isDark, onToggleTheme, Screen }) {
  const { colors } = useTheme();
  return <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.appBackground }]}>
    <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
    <ExpoStatusBar style={isDark ? "light" : "dark"} />
    <View style={styles.content}><Screen isWorkoutComplete={isWorkoutComplete} onCompleteWorkout={onCompleteWorkout} isDark={isDark} onToggleTheme={onToggleTheme} /></View>
    <BottomNavigation activeScreen={activeScreen} onChange={setActiveScreen} />
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flex: 1 },
});
