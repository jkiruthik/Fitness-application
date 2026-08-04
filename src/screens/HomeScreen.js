import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import RetentionCard from "../Components/RetentionCard";
import { currentUserId, streakHistory, subscriptions, users, workoutLogs } from "../data/sampleData";

export default function HomeScreen({ isWorkoutComplete, onCompleteWorkout }) {
  const user = users.find((item) => item.id === currentUserId);
  const streak = streakHistory.find((item) => item.userId === currentUserId);
  const subscription = subscriptions.find((item) => item.userId === currentUserId);
  const latestWorkout = workoutLogs.find((item) => item.userId === currentUserId && item.status === "completed");
  const weeklyProgress = isWorkoutComplete ? 80 : 60;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Fitness Tracker</Text>
      <Text style={styles.greeting}>Good morning, {user?.name ?? "there"} 👋</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔥 Current Streak</Text>
        <Text style={styles.bigText}>{streak?.currentStreakDays ?? 0} days</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today&apos;s Workout</Text>
        <Text style={styles.workout}>{latestWorkout?.workoutType ?? "Full body"} Workout</Text>
        <Text style={styles.bodyText}>Duration: {latestWorkout?.durationMinutes ?? 30} min</Text>
        <TouchableOpacity accessibilityRole="button" accessibilityState={{ disabled: isWorkoutComplete }} disabled={isWorkoutComplete} onPress={onCompleteWorkout} style={[styles.button, isWorkoutComplete && styles.completeButton]}>
          <Text style={styles.buttonText}>{isWorkoutComplete ? "Workout complete ✓" : "Complete Workout"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Weekly Progress</Text>
        <View style={styles.progressBar}><View style={[styles.progress, { width: `${weeklyProgress}%` }]} /></View>
        <Text style={styles.bodyText}>{weeklyProgress}% completed</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Subscription</Text>
        <Text style={styles.bodyText}>{subscription?.status === "active" ? subscription.priceTier : "Cancelled"} · {subscription?.renewalCadence ?? "monthly"}</Text>
      </View>

      <RetentionCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 32 },
  title: { color: "#162033", fontSize: 30, fontWeight: "700", marginBottom: 8 },
  greeting: { color: "#596276", fontSize: 17, marginBottom: 20 },
  card: { backgroundColor: "#FFF", borderRadius: 14, elevation: 2, marginBottom: 16, padding: 18, shadowColor: "#25324A", shadowOpacity: 0.08, shadowRadius: 10 },
  cardTitle: { color: "#162033", fontSize: 17, fontWeight: "700", marginBottom: 10 },
  bigText: { color: "#216EFD", fontSize: 32, fontWeight: "700" },
  workout: { color: "#162033", fontSize: 20, fontWeight: "600", marginBottom: 5 },
  bodyText: { color: "#596276", fontSize: 15 },
  button: { alignItems: "center", backgroundColor: "#216EFD", borderRadius: 10, marginTop: 16, padding: 13 },
  completeButton: { backgroundColor: "#07835E" },
  buttonText: { color: "#FFF", fontWeight: "700" },
  progressBar: { backgroundColor: "#E8EDF7", borderRadius: 99, height: 10, marginBottom: 10, overflow: "hidden" },
  progress: { backgroundColor: "#216EFD", height: "100%" },
});
