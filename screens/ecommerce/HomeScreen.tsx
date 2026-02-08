import { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProducts, fetchCategories } from "../../store/slices/productsSlice";
import { ProductCard } from "../../components/ProductCard";
import { ProductCardSkeleton } from "../../components/ProductCardSkeleton";
import { CategoryChip } from "../../components/CategoryChip";
import { Skeleton } from "../../components/Skeleton";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { RootStackParamList } from "../../navigation/types";
import type { BottomTabParamList } from "../../navigation/types";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

type HomeNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<BottomTabParamList, "Home">,
  NativeStackNavigationProp<RootStackParamList>
>;

const { width } = Dimensions.get("window");

export function HomeScreen({ navigation }: { navigation: HomeNavProp }) {
  const dispatch = useAppDispatch();
  const { list: products, categories, loading, loadingCategories } = useAppSelector(
    (s) => s.products
  );

  const load = () => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  };

  useEffect(() => {
    load();
  }, []);

  const featured = products.slice(0, 6);

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={load} colors={["#0f172a"]} />
        }
      >
        {/* Hero */}
        <View className="bg-slate-800 mx-4 mt-4 rounded-2xl overflow-hidden min-h-[140px]">
          <View className="p-6 flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-slate-300 text-sm font-medium">Welcome back</Text>
              <Text className="text-white text-xl font-bold mt-1">
                Discover products
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate("Shop")}
                className="bg-white mt-3 self-start px-4 py-2 rounded-lg"
              >
                <Text className="text-slate-800 font-semibold text-sm">
                  Shop now
                </Text>
              </TouchableOpacity>
            </View>
            <View className="w-24 h-24 rounded-full bg-slate-700 items-center justify-center">
              <Text className="text-3xl">🛒</Text>
            </View>
          </View>
        </View>

        {/* Categories */}
        <View className="mt-6 px-4">
          <Text className="text-slate-800 font-bold text-lg mb-3">Categories</Text>
          {loadingCategories ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} width={90} height={36} className="mr-2 rounded-full" />
              ))}
            </ScrollView>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <CategoryChip label="all" selected onPress={() => {}} />
              {categories.slice(0, 5).map((cat) => (
                <CategoryChip key={cat} label={cat} onPress={() => navigation.navigate("Shop")} />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Featured */}
        <View className="mt-6 px-4 pb-8">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-slate-800 font-bold text-lg">Featured</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Shop")}>
              <Text className="text-slate-600 text-sm font-medium">See all</Text>
            </TouchableOpacity>
          </View>

          {loading && featured.length === 0 ? (
            <View className="flex-row flex-wrap justify-between">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <View key={i} style={{ width: (width - 32) / 2 - 6 }} className="mb-4">
                  <ProductCardSkeleton />
                </View>
              ))}
            </View>
          ) : (
            <View className="flex-row flex-wrap justify-between">
              {featured.map((p) => (
                <View key={p.id} style={{ width: (width - 32) / 2 - 6 }} className="mb-4">
                  <ProductCard
                    product={p}
                    onPress={() =>
                      (navigation as any).getParent()?.navigate("ProductDetail", {
                        productId: p.id,
                        product: p,
                      })
                    }
                  />
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
