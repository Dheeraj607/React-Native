import React, { useContext } from "react";
import { View, Text, FlatList, Image, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartContext } from "../../App";
import { getImageSource } from "../helpers/imageHelper";

export default function CartScreen() {
  const { items, clear } = useContext(CartContext);

  const total = items.reduce(
    (s, it) => s + (it.priceInr || 0) * (it.qty || 1),
    0
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <View style={{ padding: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: "800" }}>Your Cart</Text>
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 18, fontWeight: "800" }}>Your cart is empty</Text>
          <Text style={{ color: "#6b7280", marginTop: 8 }}>Add items to get started</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(_, i) => String(i)}
            contentContainerStyle={{ padding: 12 }}
            renderItem={({ item }) => {
              // Use `images` property instead of imageUrl
              const imageArray = Array.isArray(item.images) ? item.images : [item.images];
              const imageSource = getImageSource(imageArray[0]);

              return (
                <View style={styles.row}>
                  <Image source={imageSource} style={styles.thumb} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: "800" }}>{item.name}</Text>
                    {item.unit && (
                      <Text style={{ color: "#6b7280", marginTop: 4 }}>{item.unit}</Text>
                    )}
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={{ fontWeight: "800" }}>
                      ₹ {(item.priceInr * item.qty).toLocaleString("en-IN")}
                    </Text>
                    <Text style={{ color: "#6b7280" }}>{item.qty} pcs</Text>
                  </View>
                </View>
              );
            }}
          />

          <View style={styles.footer}>
            <View>
              <Text style={{ color: "#6b7280" }}>Total</Text>
              <Text style={{ fontWeight: "900", fontSize: 18 }}>
                ₹ {total.toLocaleString("en-IN")}
              </Text>
            </View>
            <Pressable onPress={clear} style={styles.clear}>
              <Text style={{ color: "#fff", fontWeight: "800" }}>Clear Cart</Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  row: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    elevation: 1,
  },
  thumb: { width: 72, height: 72, borderRadius: 8, marginRight: 12 },
  footer: {
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    margin: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
  },
  clear: {
    backgroundColor: "#0b74f6",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 8,
  },
});
