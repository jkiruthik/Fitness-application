import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { currentUserId, streakHistory, workoutLogs } from "../data/sampleData";

export default function StreakScreen() {
  const streak = streakHistory.find((item) => item.userId === currentUserId);
  const completed = workoutLogs.filter((item) => item.userId === currentUserId && item.status === "completed");
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>Your streak</Text><Text style={styles.subtitle}>Small, consistent sessions add up.</Text>
    <View style={styles.hero}><Text style={styles.emoji}>🔥</Text><Text style={styles.number}>{streak?.currentStreakDays ?? 0}</Text><Text style={styles.streakLabel}>day current streak</Text><Text style={styles.best}>Personal best: {streak?.longestStreakDays ?? 0} days</Text></View>
    <View style={styles.card}><Text style={styles.cardTitle}>This week</Text><View style={styles.week}>{days.map((day, index) => <View key={`${day}-${index}`} style={styles.day}><View style={[styles.dot, index < 5 && styles.done]}><Text style={styles.check}>{index < 5 ? "✓" : ""}</Text></View><Text style={styles.dayLabel}>{day}</Text></View>)}</View></View>
    <View style={styles.card}><Text style={styles.cardTitle}>Activity summary</Text><View style={styles.summary}><Metric value={completed.length} label="workouts logged" /><Metric value={streak?.recoveriesLast30Days ?? 0} label="recovery days" /><Metric value={streak?.breaksLast30Days ?? 0} label="missed days" /></View></View>
  </ScrollView>;
}

function Metric({ value, label }) { return <View><Text style={styles.metric}>{value}</Text><Text style={styles.metricLabel}>{label}</Text></View>; }
const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 32 }, title: { color: "#162033", fontSize: 28, fontWeight: "700" }, subtitle: { color: "#596276", fontSize: 15, marginTop: 6 },
  hero: { alignItems: "center", backgroundColor: "#E9F0FF", borderRadius: 16, marginTop: 22, padding: 24 }, emoji: { fontSize: 34 }, number: { color: "#216EFD", fontSize: 48, fontWeight: "700", marginTop: 4 }, streakLabel: { color: "#344054", fontSize: 15, fontWeight: "600" }, best: { color: "#596276", fontSize: 13, marginTop: 12 },
  card: { backgroundColor: "#FFF", borderRadius: 14, marginTop: 18, padding: 18 }, cardTitle: { color: "#162033", fontSize: 17, fontWeight: "700" }, week: { flexDirection: "row", justifyContent: "space-between", marginTop: 18 }, day: { alignItems: "center" }, dot: { alignItems: "center", backgroundColor: "#E8EDF7", borderRadius: 18, height: 36, justifyContent: "center", width: 36 }, done: { backgroundColor: "#216EFD" }, check: { color: "#FFF", fontWeight: "700" }, dayLabel: { color: "#697386", fontSize: 12, marginTop: 7 },
  summary: { flexDirection: "row", justifyContent: "space-between", marginTop: 18 }, metric: { color: "#216EFD", fontSize: 22, fontWeight: "700" }, metricLabel: { color: "#697386", fontSize: 12, marginTop: 3 },
});
