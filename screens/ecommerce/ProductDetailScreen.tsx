import { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProductById, clearCurrentProduct } from "../../store/slices/productsSlice";
import { addToCart } from "../../store/slices/cartSlice";
import { Skeleton } from "../../components/Skeleton";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "ProductDetail">;

export function ProductDetailScreen({ route, navigation }: Props) {
  const { productId, product: productParam } = route.params;
  const dispatch = useAppDispatch();
  const { currentProduct, loadingProduct, list } = useAppSelector((s) => s.products);

  const product = currentProduct ?? productParam ?? list.find((p) => p.id === productId);

  useEffect(() => {
    if (!product && productId) dispatch(fetchProductById(productId));
    return () => dispatch(clearCurrentProduct());
  }, [productId, product, dispatch]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({ product }));
      navigation.goBack();
    }
  };

  if (!product && loadingProduct) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <Skeleton height={320} className="m-4 rounded-2xl" />
          <View className="px-4">
            <Skeleton height={24} className="w-full mb-2" />
            <Skeleton height={24} className="w-3/4 mb-4" />
            <Skeleton height={16} className="w-full mb-2" />
            <Skeleton height={16} className="w-full mb-2" />
            <Skeleton height={16} className="w-2/3 mb-6" />
            <Skeleton height={52} className="rounded-xl" />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center">
        <Text className="text-slate-500">Product not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="bg-white m-4 rounded-2xl overflow-hidden border border-slate-100">
          <View className="bg-slate-50 h-72 items-center justify-center">
            <Image
              source={{ uri: product.image }}
              className="w-full h-full"
              resizeMode="contain"
            />
          </View>
        </View>
        <View className="px-4 pb-8">
          <Text className="text-slate-500 text-sm font-medium capitalize">
            {product.category}
          </Text>
          <Text className="text-slate-800 text-xl font-bold mt-1">
            {product.title}
          </Text>
          <View className="flex-row items-center mt-2">
            <Text className="text-amber-600 font-bold text-2xl">
              ${product.price.toFixed(2)}
            </Text>
            {product.rating && (
              <Text className="text-slate-400 text-sm ml-2">
                ★ {product.rating.rate} ({product.rating.count})
              </Text>
            )}
          </View>
          <Text className="text-slate-600 mt-4 leading-6">{product.description}</Text>
          <TouchableOpacity
            onPress={handleAddToCart}
            className="bg-slate-800 mt-6 py-4 rounded-xl items-center active:opacity-90"
          >
            <Text className="text-white font-bold text-base">Add to cart</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
