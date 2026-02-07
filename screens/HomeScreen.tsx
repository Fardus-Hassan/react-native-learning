import { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchPosts } from "../store/slices/postsSlice";
import { fetchUsers } from "../store/slices/usersSlice";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

export function HomeScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { list: posts, loading } = useAppSelector((s) => s.posts);
  const { list: users } = useAppSelector((s) => s.users);

  useEffect(() => {
    dispatch(fetchPosts());
    dispatch(fetchUsers());
  }, [dispatch]);

  const recentPosts = posts.slice(0, 3);

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pb-6">
          <Text className="text-2xl font-bold text-slate-800">
            Fardus Learning
          </Text>
          <Text className="text-slate-500 mt-1">Your feed at a glance</Text>

          {/* Stats cards */}
          <View className="flex-row gap-3 mt-6">
            <View className="flex-1 bg-violet-500 rounded-xl p-4 shadow-sm">
              <Text className="text-white text-2xl font-bold">{posts.length || "—"}</Text>
              <Text className="text-violet-100 text-sm mt-1">Posts</Text>
            </View>
            <View className="flex-1 bg-emerald-500 rounded-xl p-4 shadow-sm">
              <Text className="text-white text-2xl font-bold">{users.length || "—"}</Text>
              <Text className="text-emerald-100 text-sm mt-1">Users</Text>
            </View>
          </View>

          {loading ? (
            <View className="py-12">
              <ActivityIndicator size="large" color="#8b5cf6" />
            </View>
          ) : (
            <>
              <View className="flex-row justify-between items-center mt-8 mb-3">
                <Text className="text-lg font-semibold text-slate-800">
                  Recent posts
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate("Posts")}
                  className="bg-violet-500 px-4 py-2 rounded-lg"
                >
                  <Text className="text-white font-medium">See all</Text>
                </TouchableOpacity>
              </View>

              {recentPosts.map((post) => (
                <TouchableOpacity
                  key={post.id}
                  onPress={() => navigation.navigate("PostDetail", { postId: post.id })}
                  className="bg-white rounded-xl p-4 mb-3 shadow-sm border border-slate-100"
                  activeOpacity={0.7}
                >
                  <Text className="font-semibold text-slate-800" numberOfLines={2}>
                    {post.title}
                  </Text>
                  <Text className="text-slate-500 text-sm mt-1" numberOfLines={2}>
                    {post.body}
                  </Text>
                </TouchableOpacity>
              ))}

              <TouchableOpacity
                onPress={() => navigation.navigate("Users")}
                className="bg-slate-800 rounded-xl p-4 mt-4 flex-row items-center justify-between"
                activeOpacity={0.8}
              >
                <Text className="text-white font-semibold text-lg">
                  Browse all users
                </Text>
                <Text className="text-slate-300">→</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
