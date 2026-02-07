import { useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchUsers } from "../store/slices/usersSlice";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";
import type { User } from "../types";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Users">;
};

function UserCard({
  user,
  onPress,
}: {
  user: User;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white mx-4 mb-3 rounded-xl p-4 flex-row items-center shadow-sm border border-slate-100"
      activeOpacity={0.7}
    >
      <View className="w-14 h-14 rounded-full bg-emerald-500 items-center justify-center">
        <Text className="text-white font-bold text-xl">
          {user.name.charAt(0)}
        </Text>
      </View>
      <View className="ml-4 flex-1">
        <Text className="font-semibold text-slate-800">{user.name}</Text>
        <Text className="text-slate-500 text-sm">@{user.username}</Text>
        <Text className="text-slate-400 text-xs mt-0.5" numberOfLines={1}>
          {user.email}
        </Text>
      </View>
      <Text className="text-emerald-500 font-medium">→</Text>
    </TouchableOpacity>
  );
}

export function UsersScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector((s) => s.users);

  const load = useCallback(() => dispatch(fetchUsers()), [dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center px-4">
        <Text className="text-red-500 text-center mb-4">{error}</Text>
        <TouchableOpacity onPress={load} className="bg-emerald-500 px-6 py-3 rounded-lg">
          <Text className="text-white font-medium">Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <View className="px-4 py-3 border-b border-slate-200 bg-white">
        <Text className="text-xl font-bold text-slate-800">Users</Text>
        <Text className="text-slate-500 text-sm mt-0.5">
          {list.length} users from JSONPlaceholder
        </Text>
      </View>

      {loading && list.length === 0 ? (
        <View className="flex-1 justify-center">
          <ActivityIndicator size="large" color="#10b981" />
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <UserCard
              user={item}
              onPress={() =>
                navigation.navigate("UserProfile", { userId: item.id })
              }
            />
          )}
          contentContainerStyle={{ paddingVertical: 12, paddingBottom: 24 }}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={load}
              colors={["#10b981"]}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}
