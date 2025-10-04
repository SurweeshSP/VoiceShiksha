import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SongScreen() {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setBeat((b) => b + 1), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <LinearGradient colors={["#6a11cb", "#ff6f61"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🎶 Sing Along!</Text>
        <Text style={styles.subtitle}>
          Follow the rhythm and sing the letters you learned!
        </Text>

        <Text style={styles.songText}>
          {["अ", "आ", "इ", "ई", "उ", "ऊ"][beat % 6]}
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#20C997" }]}
        >
          <Text style={styles.buttonText}>🏁 Finish & Restart</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    width: "85%",
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#6a11cb", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#444", textAlign: "center", marginBottom: 30 },
  songText: { fontSize: 60, fontWeight: "bold", color: "#ff6f61", marginBottom: 30 },
  button: {
    backgroundColor: "#20C997",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 30,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
