import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { removeFromCart, updateQuantity } from "../../store/slices/cartSlice";
import type { CartItem as CartItemType } from "../../types/product";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { BottomTabParamList } from "../../navigation/types";

type CartNavProp = BottomTabNavigationProp<BottomTabParamList, "Cart">;

function CartRow({
  item,
  onRemove,
  onUpdateQty,
}: {
  item: CartItemType;
  onRemove: () => void;
  onUpdateQty: (qty: number) => void;
}) {
  return (
    <View className="flex-row bg-white rounded-xl p-3 mb-3 border border-slate-100">
      <Image
        source={{ uri: item.product.image }}
        className="w-20 h-20 rounded-lg bg-slate-50"
        resizeMode="contain"
      />
      <View className="flex-1 ml-3 justify-between">
        <Text className="text-slate-800 font-semibold text-sm" numberOfLines={2}>
          {item.product.title}
        </Text>
        <Text className="text-amber-600 font-bold">${item.product.price.toFixed(2)}</Text>
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onUpdateQty(item.quantity - 1)}
            className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center"
          >
            <Text className="text-slate-700 font-bold">−</Text>
          </TouchableOpacity>
          <Text className="text-slate-800 font-semibold mx-3 min-w-[24px] text-center">
            {item.quantity}
          </Text>
          <TouchableOpacity
            onPress={() => onUpdateQty(item.quantity + 1)}
            className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center"
          >
            <Text className="text-slate-700 font-bold">+</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onRemove} className="ml-4 py-1">
            <Text className="text-red-500 text-sm font-medium">Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export function CartScreen({ navigation }: { navigation: CartNavProp }) {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((s) => s.cart);

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  if (items.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
        <View className="px-4 py-4 border-b border-slate-200 bg-white">
          <Text className="text-slate-800 font-bold text-lg">Cart</Text>
        </View>
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-20 h-20 rounded-full bg-slate-200 items-center justify-center mb-4">
            <Text className="text-3xl">🛒</Text>
          </View>
          <Text className="text-slate-800 font-semibold text-lg text-center">
            Your cart is empty
          </Text>
          <Text className="text-slate-500 text-center mt-2">
            Add items from Shop or Home to see them here.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <View className="px-4 py-4 border-b border-slate-200 bg-white">
        <Text className="text-slate-800 font-bold text-lg">Cart</Text>
        <Text className="text-slate-500 text-sm">{items.length} items</Text>
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.product.id)}
        renderItem={({ item }) => (
          <CartRow
            item={item}
            onRemove={() => dispatch(removeFromCart(item.product.id))}
            onUpdateQty={(qty) =>
              dispatch(updateQuantity({ productId: item.product.id, quantity: qty }))
            }
          />
        )}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
      />
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 pt-4 pb-8">
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-slate-600 font-medium">Total</Text>
          <Text className="text-slate-800 font-bold text-xl">
            ${total.toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity className="bg-slate-800 py-4 rounded-xl items-center active:opacity-90">
          <Text className="text-white font-bold text-base">Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
