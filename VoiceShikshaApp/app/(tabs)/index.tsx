import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // 👈 import router

const { height } = Dimensions.get("window");

export default function VoiceShikshaScreen() {
  const router = useRouter(); // 👈 initialize

  return (
    <LinearGradient colors={["#aee1f9", "#89cff0"]} style={styles.container}>
      {/* ... clouds ... */}
      <View style={[styles.cloud, { top: "15%", left: "10%" }]}>
        <View style={[styles.cloudCircle, { width: 60, height: 60, top: 0, left: 20 }]} />
        <View style={[styles.cloudCircle, { width: 80, height: 80, top: -10, left: 50 }]} />
        <View style={[styles.cloudCircle, { width: 50, height: 50, top: 10, left: 90 }]} />
      </View>

      <View style={[styles.cloud, { top: "40%", left: "60%" }]}>
        <View style={[styles.cloudCircle, { width: 70, height: 70, top: 0, left: 20 }]} />
        <View style={[styles.cloudCircle, { width: 100, height: 100, top: -10, left: 50 }]} />
        <View style={[styles.cloudCircle, { width: 60, height: 60, top: 10, left: 100 }]} />
      </View>

      <View style={[styles.cloud, { top: "70%", left: "30%" }]}>
        <View style={[styles.cloudCircle, { width: 80, height: 80, top: 0, left: 30 }]} />
        <View style={[styles.cloudCircle, { width: 120, height: 120, top: -10, left: 70 }]} />
        <View style={[styles.cloudCircle, { width: 70, height: 70, top: 20, left: 120 }]} />
      </View>


      <ScrollView contentContainerStyle={styles.content}>
        <LinearGradient
          colors={["#ff9a9e", "#fad0c4", "#fad390"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headingContainer}
        >
          <Text style={styles.heading}>⭐ Voice Shiksha ⭐</Text>
        </LinearGradient>

        <Text style={styles.subheading}>
          Learn to Speak with Magic! ✨{"\n"}
          <Text style={styles.smallText}>
            Practice letters and words with your voice!
          </Text>
        </Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#FF6F61" }]}
            onPress={() => router.push("/Speak")} // 👈 navigate to Speaking tab
          >
            <Text style={styles.buttonText}>🎤 Start Speaking</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#20C997" }]}
            onPress={() => router.push("/Learn")} // 👈 navigate to Learn tab
          >
            <Text style={styles.buttonText}>📖 Learn ABC</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#FFD43B" }]}
            onPress={() => router.push("/Song")} // 👈 navigate to Songs tab
          >
            <Text style={styles.buttonText}>🎵 Songs & Rhymes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#FF7F50" }]}
            onPress={() => router.push("/Voicegame")} // 👈 navigate to Games tab
          >
            <Text style={styles.buttonText}>🎮 Voice Games</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#9B5DE5" }]}
            onPress={() => router.push("/Progress")} // 👈 navigate to Progress tab
          >
            <Text style={styles.buttonText}>🏆 My Progress</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    minHeight: height * 0.9,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  cloud: {
    position: "absolute",
    flexDirection: "row",
  },
  cloudCircle: {
    backgroundColor: "white",
    opacity: 0.2,
    borderRadius: 50,
    position: "absolute",
  },
  headingContainer: {
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
  },
  subheading: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
    color: "#fff",
    lineHeight: 26,
  },
  smallText: {
    fontSize: 14,
    color: "#f0f0f0",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  button: {
    borderRadius: 25,
    paddingHorizontal: 22,
    paddingVertical: 16,
    marginHorizontal: 10,
    minWidth: 150,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
});
