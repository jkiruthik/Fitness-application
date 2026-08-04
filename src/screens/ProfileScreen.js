import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { currentUserId, subscriptions, users } from "../data/sampleData";
import { useTheme } from "../theme";

export default function ProfileScreen({ isDark, onToggleTheme }) {
  const { colors } = useTheme();
  const user = users.find((item) => item.id === currentUserId);
  const subscription = subscriptions.find((item) => item.userId === currentUserId);
  return <ScrollView contentContainerStyle={styles.container}>
    <Text style={[styles.title, { color: colors.text }]}>Profile</Text>
    <View style={styles.header}><View style={[styles.avatar, { backgroundColor: colors.primary }]}><Text style={styles.avatarText}>{user?.name?.charAt(0) ?? "U"}</Text></View><View><Text style={[styles.name, { color: colors.text }]}>{user?.name ?? "User"}</Text><Text style={[styles.detail, { color: colors.subtle }]}>Member since {user?.signupDate ?? "—"}</Text></View></View>
    <Section title="Membership" colors={colors}><Row label="Plan" value={subscription?.priceTier ?? "Free"} colors={colors} /><Row label="Billing" value={subscription?.renewalCadence ?? "—"} colors={colors} /><Row label="Status" value={subscription?.status ?? "inactive"} active colors={colors} /></Section>
    <Section title="Account" colors={colors}><Row label="Plan type" value={user?.planType ?? "—"} colors={colors} /><Row label="How you joined" value={user?.acquisitionChannel ?? "—"} colors={colors} /></Section>
    <View style={[styles.themeRow, { backgroundColor: colors.surface }]}><View><Text style={[styles.themeTitle, { color: colors.text }]}>Dark theme</Text><Text style={[styles.themeDetail, { color: colors.subtle }]}>Use a darker color palette</Text></View><Pressable accessibilityRole="switch" accessibilityState={{ checked: isDark }} onPress={onToggleTheme} style={[styles.switch, { backgroundColor: isDark ? colors.primary : colors.track }]}><View style={[styles.knob, isDark && styles.knobOn]} /></Pressable></View>
  </ScrollView>;
}
function Section({ title, children, colors }) { return <View style={[styles.card, { backgroundColor: colors.surface }]}><Text style={[styles.cardTitle, { color: colors.text }]}>{title}</Text>{React.Children.map(children, (child) => child && React.cloneElement(child, { colors }))}</View>; }
function Row({ label, value, active, colors }) { return <View style={[styles.row, { borderTopColor: colors.border }]}><Text style={[styles.label, { color: colors.subtle }]}>{label}</Text><Text style={[styles.value, { color: active ? colors.success : colors.muted }]}>{value}</Text></View>; }
const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 32 }, title: { fontSize: 28, fontWeight: "700" }, header: { alignItems: "center", flexDirection: "row", marginTop: 22 }, avatar: { alignItems: "center", borderRadius: 30, height: 60, justifyContent: "center", width: 60 }, avatarText: { color: "#FFF", fontSize: 25, fontWeight: "700" }, name: { fontSize: 20, fontWeight: "700", marginLeft: 14 }, detail: { fontSize: 13, marginLeft: 14, marginTop: 4 },
  card: { borderRadius: 14, marginTop: 22, paddingHorizontal: 18, paddingVertical: 8 }, cardTitle: { fontSize: 17, fontWeight: "700", paddingVertical: 12 }, row: { alignItems: "center", borderTopWidth: 1, flexDirection: "row", justifyContent: "space-between", paddingVertical: 14 }, label: { fontSize: 14 }, value: { fontSize: 14, fontWeight: "600", textTransform: "capitalize" }, themeRow: { alignItems: "center", borderRadius: 14, flexDirection: "row", justifyContent: "space-between", marginTop: 22, padding: 18 }, themeTitle: { fontSize: 16, fontWeight: "700" }, themeDetail: { fontSize: 13, marginTop: 3 }, switch: { borderRadius: 18, padding: 3, width: 52 }, knob: { backgroundColor: "#FFF", borderRadius: 15, height: 30, width: 30 }, knobOn: { alignSelf: "flex-end" },
});
