import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { getImageSource } from "../helpers/imageHelper"; // import helper

export default function RelatedProductCard({ item, onPress }) {
  // Handle multiple images: pick first
  const imageArray = Array.isArray(item.images) ? item.images : [item.imageUrl];
  const imageSource = getImageSource(imageArray[0]);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={imageSource} style={styles.image} />
      <View style={{ padding: 10 }}>
        <Text numberOfLines={2} style={styles.name}>
          {item.name}
        </Text>
        <Text style={styles.price}>
          ₹ {item.priceInr?.toLocaleString("en-IN") ?? "—"}
        </Text>
        <Pressable style={styles.optionBtn}>
          <Text style={{ color: "#036d2a", fontWeight: "700", fontSize: 12 }}>
            Select Option
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 180,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginRight: 12,
    overflow: "hidden",
    elevation: 2,
  },
  image: { width: "100%", height: 110, backgroundColor: "#f1f5f9" },
  name: { fontWeight: "700", marginBottom: 6 },
  price: { color: "#0b5", fontWeight: "800", marginBottom: 8 },
  optionBtn: {
    backgroundColor: "#e6f6ec",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
});
