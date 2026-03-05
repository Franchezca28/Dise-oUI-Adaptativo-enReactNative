import React from "react";
import { View, Text, FlatList, useWindowDimensions, StyleSheet } from "react-native";

import { stats } from "../data/stats";
import StatCard from "../components/StatCard";
import { getLayoutMode } from "../utils/layout";

export default function AdaptiveDashboardScreen() {

  const { width } = useWindowDimensions();

  const mode = getLayoutMode(width);

  const numColumns = mode === "tablet" ? 2 : 1;

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Dashboard</Text>

      <Text style={styles.info}>
        Ancho: {Math.round(width)} | Modo: {mode} | Columnas: {numColumns}
      </Text>

      <FlatList
        data={stats}
        numColumns={numColumns}
        key={numColumns}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <StatCard
              label={item.label}
              value={item.value}
              hint={item.hint}
            />
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },

  title: {
    fontSize: 24,
    fontWeight: "bold"
  },

  info: {
    marginBottom: 10
  },

  cardWrap: {
    flex: 1,
    padding: 6
  }
});