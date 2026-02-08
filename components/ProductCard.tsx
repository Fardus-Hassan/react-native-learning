import { View, Text, TouchableOpacity, Image } from "react-native";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 active:opacity-90"
      activeOpacity={0.9}
    >
      <View className="bg-slate-50 h-40 items-center justify-center">
        <Image
          source={{ uri: product.image }}
          className="w-full h-full resize-contain"
          resizeMode="contain"
        />
      </View>
      <View className="p-4">
        <Text className="text-slate-800 font-semibold text-sm" numberOfLines={2}>
          {product.title}
        </Text>
        <Text className="text-slate-500 text-xs mt-1 capitalize" numberOfLines={1}>
          {product.category}
        </Text>
        <Text className="text-amber-600 font-bold text-lg mt-2">
          ${product.price.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
