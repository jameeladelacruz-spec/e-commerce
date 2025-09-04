import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Category } from "@/types/product";

interface CategoryCardProps {
  category: Category;
  onPress: (categoryId: string) => void;
}

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(category.id)}
      testID={`category-card-${category.id}`}
    >
      <Image source={{ uri: category.image }} style={styles.image} />
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.productCount}>{category.productCount} items</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 160,
    height: 120,
    borderRadius: 12,
    marginRight: 16,
    overflow: "hidden",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  content: {
    position: "absolute",
    bottom: 12,
    left: 12,
    right: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 2,
  },
  productCount: {
    fontSize: 12,
    color: "#e5e7eb",
  },
});