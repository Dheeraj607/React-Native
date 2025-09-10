import React, { useState, useRef } from "react";
import { View, Text, Pressable, Animated, StyleSheet } from "react-native";

export default function ExpandableSection({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const anim = useRef(new Animated.Value(defaultOpen ? 1 : 0)).current;

  const toggle = () => {
    setOpen((o) => !o);
    Animated.timing(anim, {
      toValue: open ? 0 : 1,
      duration: 220,
      useNativeDriver: false,
    }).start();
  };

  const height = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 500] });

  return (
    <View style={styles.wrap}>
      <Pressable onPress={toggle} style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.chev}>{open ? "▲" : "▼"}</Text>
      </Pressable>
      <Animated.View style={{ overflow: "hidden", height }}>
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: "#fff", borderRadius: 12, marginVertical: 8, overflow: "hidden" },
  header: { flexDirection: "row", justifyContent: "space-between", padding: 14 },
  title: { fontWeight: "700" },
  chev: { color: "#6b7280" },
  content: { paddingHorizontal: 14, paddingBottom: 12, color: "#111827" },
});
