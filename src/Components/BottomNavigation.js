import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../theme";

const items = [
  { label: "Home", icon: "⌂" },
  { label: "Analytics", icon: "◔" },
  { label: "Streak", icon: "♨" },
  { label: "Profile", icon: "◉" },
];

export default function BottomNavigation({ activeScreen, onChange }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
      {items.map((item) => {
        const isActive = item.label === activeScreen;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            key={item.label}
            onPress={() => onChange(item.label)}
            style={styles.item}
          >
            <Text style={[styles.icon, { color: colors.subtle }, isActive && { color: colors.primary }]}>{item.icon}</Text>
            <Text style={[styles.label, { color: colors.subtle }, isActive && { color: colors.primary }]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingBottom: 10,
    paddingTop: 8,
  },
  item: { alignItems: "center", minWidth: 60 },
  icon: { fontSize: 20, lineHeight: 22 },
  label: { fontSize: 11, marginTop: 2 },
});
