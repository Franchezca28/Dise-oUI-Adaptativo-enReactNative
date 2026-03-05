import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Diseño Adaptativo</Text>

      <Text style={styles.text}>
        Esta pantalla muestra un dashboard que cambia su estructura
        dependiendo del tamaño de la pantalla.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("AdaptiveDashboard")}
      >
        <Text style={styles.buttonText}>Ir al Dashboard</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10
  },

  text: {
    textAlign: "center",
    marginBottom: 20
  },

  button: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 10
  },

  buttonText: {
    color: "white",
    fontWeight: "bold"
  }
});