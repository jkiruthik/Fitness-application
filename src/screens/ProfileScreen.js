import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { currentUserId, subscriptions, users } from "../data/sampleData";

export default function ProfileScreen() {
  const user = users.find((item) => item.id === currentUserId);
  const subscription = subscriptions.find((item) => item.userId === currentUserId);
  return <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>Profile</Text>
    <View style={styles.header}><View style={styles.avatar}><Text style={styles.avatarText}>{user?.name?.charAt(0) ?? "U"}</Text></View><View><Text style={styles.name}>{user?.name ?? "User"}</Text><Text style={styles.detail}>Member since {user?.signupDate ?? "—"}</Text></View></View>
    <Section title="Membership"><Row label="Plan" value={subscription?.priceTier ?? "Free"} /><Row label="Billing" value={subscription?.renewalCadence ?? "—"} /><Row label="Status" value={subscription?.status ?? "inactive"} active /></Section>
    <Section title="Account"><Row label="Plan type" value={user?.planType ?? "—"} /><Row label="How you joined" value={user?.acquisitionChannel ?? "—"} /></Section>
  </ScrollView>;
}
function Section({ title, children }) { return <View style={styles.card}><Text style={styles.cardTitle}>{title}</Text>{children}</View>; }
function Row({ label, value, active }) { return <View style={styles.row}><Text style={styles.label}>{label}</Text><Text style={[styles.value, active && styles.active]}>{value}</Text></View>; }
const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 32 }, title: { color: "#162033", fontSize: 28, fontWeight: "700" }, header: { alignItems: "center", flexDirection: "row", marginTop: 22 }, avatar: { alignItems: "center", backgroundColor: "#216EFD", borderRadius: 30, height: 60, justifyContent: "center", width: 60 }, avatarText: { color: "#FFF", fontSize: 25, fontWeight: "700" }, name: { color: "#162033", fontSize: 20, fontWeight: "700", marginLeft: 14 }, detail: { color: "#697386", fontSize: 13, marginLeft: 14, marginTop: 4 },
  card: { backgroundColor: "#FFF", borderRadius: 14, marginTop: 22, paddingHorizontal: 18, paddingVertical: 8 }, cardTitle: { color: "#162033", fontSize: 17, fontWeight: "700", paddingVertical: 12 }, row: { alignItems: "center", borderTopColor: "#EDF0F5", borderTopWidth: 1, flexDirection: "row", justifyContent: "space-between", paddingVertical: 14 }, label: { color: "#697386", fontSize: 14 }, value: { color: "#344054", fontSize: 14, fontWeight: "600", textTransform: "capitalize" }, active: { color: "#07835E", fontWeight: "700" },
});
