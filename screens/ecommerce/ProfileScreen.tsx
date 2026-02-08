import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { BottomTabParamList } from "../../navigation/types";

type ProfileNavProp = BottomTabNavigationProp<BottomTabParamList, "Profile">;

export function ProfileScreen({ navigation }: { navigation: ProfileNavProp }) {
  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <View className="px-4 py-4 border-b border-slate-200 bg-white">
        <Text className="text-slate-800 font-bold text-lg">Profile</Text>
      </View>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-4">
          <View className="bg-white rounded-2xl p-5 border border-slate-100">
            <View className="w-16 h-16 rounded-full bg-slate-200 items-center justify-center mb-4">
              <Text className="text-2xl">👤</Text>
            </View>
            <Text className="text-slate-800 font-bold text-lg">Guest User</Text>
            <Text className="text-slate-500 text-sm mt-1">guest@example.com</Text>
          </View>
          <View className="mt-4 bg-white rounded-2xl overflow-hidden border border-slate-100">
            <TouchableOpacity className="p-4 border-b border-slate-100 flex-row justify-between items-center">
              <Text className="text-slate-800 font-medium">Orders</Text>
              <Text className="text-slate-400">→</Text>
            </TouchableOpacity>
            <TouchableOpacity className="p-4 border-b border-slate-100 flex-row justify-between items-center">
              <Text className="text-slate-800 font-medium">Addresses</Text>
              <Text className="text-slate-400">→</Text>
            </TouchableOpacity>
            <TouchableOpacity className="p-4 flex-row justify-between items-center">
              <Text className="text-slate-800 font-medium">Settings</Text>
              <Text className="text-slate-400">→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
