import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Pressable,
  Animated,
  Alert,
  ToastAndroid,
  Platform,
  ScrollView,
  SafeAreaView,
  LayoutAnimation,
  UIManager,
} from "react-native";
import * as Haptics from "expo-haptics";
import { CartContext } from "../../App";
import { PRODUCTS, getProductById, getRelatedProducts } from "../data/products";
import ExpandableSection from "../components/ExpandableSection";
import RelatedProductCard from "../components/RelatedProductCard";
import { getImageSource } from "../helpers/imageHelper";

// Enable LayoutAnimation for Android
if (Platform.OS === "android") {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

export default function ProductDetailsScreen({ navigation, route }) {
  const { addItem } = useContext(CartContext);
  const [qty, setQty] = useState(1);
  const [unitIndex, setUnitIndex] = useState(0);

  const product = useMemo(() => {
    const pid = route?.params?.productId ?? "p1";
    return getProductById(pid) ?? PRODUCTS[0];
  }, [route?.params?.productId]);

  const related = useMemo(() => getRelatedProducts(product, 6), [product]);

  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const inc = () => setQty((q) => Math.min(99, q + 1));
  const dec = () => setQty((q) => Math.max(1, q - 1));
  const toggleUnit = () =>
    setUnitIndex((i) => (i + 1) % (product.unitOptions?.length || 1));

  const handleAdd = () => {
    Haptics.selectionAsync();
    const toAdd = {
      id: product.id,
      name: product.name,
      images: product.images,
      priceInr: product.priceInr,
      qty,
      unit: product.unitOptions ? product.unitOptions[unitIndex] : undefined,
    };
    addItem(toAdd);
    if (Platform.OS === "android")
      ToastAndroid.show("Added to cart", ToastAndroid.SHORT);
    else Alert.alert("Added to cart");
  };

  const totalPrice = (product.priceInr || 0) * qty;

  const handleAddToCart = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    handleAdd();
  };

  const handleToggleSection = (callback) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    callback();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        {/* Top bar */}
        <View style={styles.topbar}>
          <Pressable onPress={() => navigation.goBack()} style={styles.topIcon}>
            <Text style={{ fontSize: 20 }}>←</Text>
          </Pressable>
          <Pressable style={styles.topIcon}>
            <Text style={{ fontSize: 20 }}>🔍</Text>
          </Pressable>
        </View>

        {/* Image carousel */}
        <FlatList
          data={product.images || []}
          keyExtractor={(_, i) => i.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.heroWrap}
          renderItem={({ item }) => (
            <Image source={getImageSource(item)} style={styles.hero} resizeMode="contain" />
          )}
        />
        {product.discountPercent ? (
          <View style={styles.badge}>
            <Text style={{ color: "#fff", fontWeight: "800" }}>
              {product.discountPercent}% OFF
            </Text>
          </View>
        ) : null}
        <Pressable style={styles.heart}>
          <Text style={{ fontSize: 18 }}>♡</Text>
        </Pressable>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.title}>{product.name}</Text>
          {product.pack && <Text style={styles.pack}>{product.pack}</Text>}

          <View style={styles.rowSpace}>
            <Text style={styles.price}>₹ {product.priceInr?.toLocaleString("en-IN")}</Text>

            {/* Quantity + Unit */}
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <View style={styles.qty}>
                <Pressable onPress={dec} style={styles.qtyBtn}>
                  <Text style={styles.qtyTxt}>−</Text>
                </Pressable>
                <View style={styles.qtyVal}>
                  <Text style={{ fontWeight: "800" }}>{qty}</Text>
                </View>
                <Pressable onPress={inc} style={styles.qtyBtn}>
                  <Text style={styles.qtyTxt}>+</Text>
                </Pressable>
              </View>

              {product.unitOptions && (
                <Pressable onPress={toggleUnit} style={styles.unit}>
                  <Text style={{ fontWeight: "700" }}>{product.unitOptions[unitIndex]}</Text>
                  <Text style={{ color: "#6b7280", marginLeft: 8 }}>▾</Text>
                </Pressable>
              )}
            </View>
          </View>

          {/* Chat */}
          <Pressable style={styles.chat}>
            <Text style={{ color: "#036d2a", fontWeight: "800" }}>💬 Chat with us</Text>
          </Pressable>

          {/* Expandable sections */}
          <ExpandableSection
            title="Product Details"
            onToggle={(callback) => handleToggleSection(callback)}
          >
            <Text style={{ color: "#374151" }}>{product.details}</Text>
          </ExpandableSection>

          {product.specs && (
            <ExpandableSection
              title="Know your Product"
              onToggle={(callback) => handleToggleSection(callback)}
            >
              <Text style={{ color: "#374151" }}>
                {Object.entries(product.specs)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join("\n")}
              </Text>
            </ExpandableSection>
          )}

          {/* Related Products */}
          <View style={{ marginTop: 8 }}>
            <Text style={{ fontWeight: "800", fontSize: 16, marginBottom: 8 }}>Related Products</Text>
            <FlatList
              horizontal
              data={related}
              keyExtractor={(i) => i.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 16 }}
              renderItem={({ item }) => (
                <RelatedProductCard
                  item={item}
                  onPress={() =>
                    navigation.push("ProductDetails", { productId: item.id })
                  }
                />
              )}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom bar */}
      <View style={styles.bottomBarWrap}>
        <View style={styles.bottomInner}>
          <View>
            <Text style={{ color: "#6b7280", fontSize: 12 }}>
              ₹ {totalPrice.toLocaleString("en-IN")}
            </Text>
            <Text style={{ fontWeight: "800", fontSize: 16 }}>Total</Text>
          </View>

          <Animated.View style={{ transform: [{ scale }] }}>
            <Pressable onPress={handleAddToCart} style={styles.addBtn}>
              <Text style={{ color: "#fff", fontWeight: "800", fontSize: 16 }}>
                Add to Cart
              </Text>
            </Pressable>
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topbar: { paddingHorizontal: 12, paddingTop: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  topIcon: { backgroundColor: "#fff", padding: 8, borderRadius: 8 },
  heroWrap: { marginTop: 8, marginHorizontal: 12, borderRadius: 12 },
  hero: { width: 300, height: 220, marginRight: 12 },
  badge: { position: "absolute", top: 12, left: 22, backgroundColor: "#0b74f6", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  heart: { position: "absolute", top: 12, right: 22, backgroundColor: "#fff", padding: 8, borderRadius: 18, elevation: 2 },
  card: { marginTop: 12, marginHorizontal: 12, backgroundColor: "#fff", borderRadius: 12, padding: 14, elevation: 1 },
  title: { fontWeight: "800", fontSize: 18, marginBottom: 4 },
  pack: { color: "#6b7280", marginBottom: 8 },
  rowSpace: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  price: { color: "#0b5", fontWeight: "900", fontSize: 18 },
  qty: { flexDirection: "row", alignItems: "center", backgroundColor: "#f3f4f6", borderRadius: 10, overflow: "hidden" },
  qtyBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  qtyTxt: { fontSize: 18, fontWeight: "800" },
  qtyVal: { minWidth: 36, alignItems: "center", justifyContent: "center", paddingVertical: 6 },
  unit: { backgroundColor: "#fff", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: "#eef2f7", marginLeft: 8, flexDirection: "row", alignItems: "center" },
  chat: { marginTop: 12, backgroundColor: "#e6f6ec", padding: 12, borderRadius: 10, alignItems: "center" },
  bottomBarWrap: { position: "absolute", left: 0, right: 0, bottom: 10, paddingHorizontal: 12 },
  bottomInner: { backgroundColor: "#fff", borderRadius: 12, padding: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between", elevation: 4 },
  addBtn: { backgroundColor: "#0b74f6", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
});
