import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function ProgressScreen() {
  const [progress] = useState(new Animated.Value(0.7)); // 70% example progress
  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <LinearGradient colors={["#ff6f61", "#ff9a9e"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>📊 Your Progress</Text>
        <Text style={styles.subtitle}>You’re doing great!</Text>

        <View style={styles.progressBar}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
        <Text style={styles.percent}>70% Completed</Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#20C997" }]}
        >
          <Text style={styles.buttonText}>🎵 Next: Sing Along!</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    width: "85%",
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#ff6f61", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#444", marginBottom: 20 },
  progressBar: {
    width: "100%",
    height: 12,
    backgroundColor: "#eee",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 10,
  },
  progressFill: { height: "100%", backgroundColor: "#20C997" },
  percent: { fontSize: 14, color: "#333", marginBottom: 25 },
  button: {
    backgroundColor: "#20C997",
    paddingVertical: 14,
    borderRadius: 12,
    width: "90%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
