import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function StatCard({ label, value, hint }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd"
  },

  label: {
    fontSize: 12
  },

  value: {
    fontSize: 22,
    fontWeight: "bold"
  },

  hint: {
    fontSize: 12,
    color: "gray"
  }
});