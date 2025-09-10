import React from "react";
import { View, Text, Pressable, StyleSheet, StatusBar, Platform, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function HomePlaceholder({ navigation }) {
  return (
    <LinearGradient
      colors={["#e0f2fe", "#f3f4f6"]}
      style={styles.container}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={Platform.OS === "android" ? "#e0f2fe" : undefined}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Welcome to Our Shop!</Text>
        <Text style={styles.subtitle}>
          Explore our curated products and add them to your cart effortlessly.
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.btn,
            pressed && { transform: [{ scale: 0.96 }] },
          ]}
          onPress={() =>
            navigation.navigate("ProductDetails", { productId: "p1" })
          }
        >
          <LinearGradient
            colors={["#0b74f6", "#3b82f6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.btnGradient}
          >
            <Text style={styles.btnText}>Open Product</Text>
          </LinearGradient>
        </Pressable>

        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Fast Checkout</Text>
            <Text style={styles.infoText}>
              Add items to cart and pay securely within seconds.
            </Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Top Products</Text>
            <Text style={styles.infoText}>
              We offer high-quality products that you'll love.
            </Text>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#475569",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  btn: {
    borderRadius: 16,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginBottom: 32,
  },
  btnGradient: {
    paddingVertical: 16,
    paddingHorizontal: 36,
    borderRadius: 16,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 18,
  },
  infoContainer: {
    width: "100%",
  },
  infoCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
    color: "#1e293b",
  },
  infoText: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 20,
  },
});
