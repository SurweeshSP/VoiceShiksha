import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SpeakingScreen() {
  const [recording, setRecording] = useState(false);
  const [letterIndex, setLetterIndex] = useState(0);

  // Hindi letters (Swars) with practice hints
  const letters = [
    { char: "अ", hint: 'Say "A" like in "Apple"' },
    { char: "आ", hint: 'Say "Aa" like in "Arm"' },
    { char: "इ", hint: 'Say "I" like in "Ink"' },
    { char: "ई", hint: 'Say "Ee" like in "See"' },
    { char: "उ", hint: 'Say "U" like in "Put"' },
    { char: "ऊ", hint: 'Say "Oo" like in "School"' },
    { char: "ए", hint: 'Say "E" like in "Red"' },
    { char: "ऐ", hint: 'Say "Ai" like in "Air"' },
    { char: "ओ", hint: 'Say "O" like in "Go"' },
    { char: "औ", hint: 'Say "Au" like in "Cow"' },
    { char: "अं", hint: 'Say "An" like in "Sang"' },
    { char: "अः", hint: "Say 'Ah' (Visarga sound)" },
  ];

  const currentLetter = letters[letterIndex];

  const startRecording = () => {
    setRecording(true);
    // TODO: integrate Expo Audio recording here
  };

  const stopRecording = () => {
    setRecording(false);
    // TODO: stop recording logic
  };

  const nextLetter = () => {
    setLetterIndex((prev) => (prev + 1) % letters.length);
  };

  return (
    <LinearGradient colors={["#6a11cb", "#2575fc"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🎤 Voice Practice</Text>
        <Text style={styles.subtitle}>{currentLetter.hint}</Text>

        {/* Letter Card */}
        <LinearGradient
          colors={["#ff6f61", "#ff9a9e"]}
          style={styles.letterCard}
        >
          <Text style={styles.letter}>{currentLetter.char}</Text>
        </LinearGradient>

        {/* Buttons */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#20C997" }]}
          onPress={startRecording}
        >
          <Text style={styles.buttonText}>🎙 Start Recording</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#FFD43B" }]}
          onPress={stopRecording}
        >
          <Text style={styles.buttonText}>⏹ Stop Recording</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#6f42c1" }]}
          onPress={nextLetter}
        >
          <Text style={styles.buttonText}>➡ Next Letter</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    width: "85%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6a11cb",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#444",
    marginBottom: 20,
    textAlign: "center",
  },
  letterCard: {
    width: "100%",
    borderRadius: 15,
    paddingVertical: 40,
    marginBottom: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  letter: {
    fontSize: 60,
    fontWeight: "bold",
    color: "#fff",
  },
  button: {
    width: "90%",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
});
