import { useEffect, useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ScrollView,
  RefreshControl,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProducts, fetchCategories } from "../../store/slices/productsSlice";
import { ProductCard } from "../../components/ProductCard";
import { ProductCardSkeleton } from "../../components/ProductCardSkeleton";
import { CategoryChip } from "../../components/CategoryChip";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { RootStackParamList } from "../../navigation/types";
import type { BottomTabParamList } from "../../navigation/types";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

type ShopNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<BottomTabParamList, "Shop">,
  NativeStackNavigationProp<RootStackParamList>
>;

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 32) / 2 - 6;

export function ShopScreen({ navigation }: { navigation: ShopNavProp }) {
  const dispatch = useAppDispatch();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { list: products, categories, loading, loadingCategories } = useAppSelector(
    (s) => s.products
  );

  const load = useCallback(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered =
    selectedCategory === null
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const rootNav = (navigation as any).getParent();

  const renderItem = ({ item }: { item: (typeof products)[0] }) => (
    <View style={{ width: CARD_WIDTH }} className="mb-4">
      <ProductCard
        product={item}
        onPress={() =>
          rootNav?.navigate("ProductDetail", { productId: item.id, product: item })
        }
      />
    </View>
  );

  const ListHeader = () => (
    <>
      {loadingCategories ? (
        <View className="flex-row flex-wrap mb-4">
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={{ width: 80 }} className="mr-2">
              <View className="bg-slate-200 h-9 rounded-full" />
            </View>
          ))}
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-4 -mx-1"
          contentContainerStyle={{ paddingHorizontal: 4 }}
        >
          <CategoryChip
            label="all"
            selected={selectedCategory === null}
            onPress={() => setSelectedCategory(null)}
          />
          {categories.map((cat) => (
            <CategoryChip
              key={cat}
              label={cat}
              selected={selectedCategory === cat}
              onPress={() => setSelectedCategory(cat)}
            />
          ))}
        </ScrollView>
      )}
    </>
  );

  if (loading && products.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
        <View className="px-4 pt-2">
          <View className="h-10 rounded-full bg-slate-200 w-48 mb-4" />
          <View className="flex-row flex-wrap justify-between">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <View key={i} style={{ width: CARD_WIDTH }} className="mb-4">
                <ProductCardSkeleton />
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <View className="px-4 py-2 border-b border-slate-200 bg-white">
        <Text className="text-slate-800 font-bold text-lg">Shop</Text>
        <Text className="text-slate-500 text-sm">
          {filtered.length} products
        </Text>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 24 }}
        ListHeaderComponent={ListHeader}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={load} colors={["#0f172a"]} />
        }
        ListEmptyComponent={
          <View className="py-12 items-center">
            <Text className="text-slate-500">No products in this category.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
