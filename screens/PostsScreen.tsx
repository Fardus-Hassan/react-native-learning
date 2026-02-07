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
import { fetchPosts } from "../store/slices/postsSlice";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";
import type { Post } from "../types";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Posts">;
};

function PostCard({
  post,
  onPress,
}: {
  post: Post;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white mx-4 mb-3 rounded-xl p-4 shadow-sm border border-slate-100"
      activeOpacity={0.7}
    >
      <Text className="font-semibold text-slate-800" numberOfLines={2}>
        {post.title}
      </Text>
      <Text className="text-slate-500 text-sm mt-2" numberOfLines={3}>
        {post.body}
      </Text>
      <Text className="text-violet-500 text-xs mt-2">Post #{post.id}</Text>
    </TouchableOpacity>
  );
}

export function PostsScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector((s) => s.posts);

  const load = useCallback(() => dispatch(fetchPosts()), [dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center px-4">
        <Text className="text-red-500 text-center mb-4">{error}</Text>
        <TouchableOpacity onPress={load} className="bg-violet-500 px-6 py-3 rounded-lg">
          <Text className="text-white font-medium">Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <View className="px-4 py-3 border-b border-slate-200 bg-white">
        <Text className="text-xl font-bold text-slate-800">All posts</Text>
        <Text className="text-slate-500 text-sm mt-0.5">
          {list.length} posts from JSONPlaceholder
        </Text>
      </View>

      {loading && list.length === 0 ? (
        <View className="flex-1 justify-center">
          <ActivityIndicator size="large" color="#8b5cf6" />
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <PostCard
              post={item}
              onPress={() => navigation.navigate("PostDetail", { postId: item.id })}
            />
          )}
          contentContainerStyle={{ paddingVertical: 12, paddingBottom: 24 }}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={load} colors={["#8b5cf6"]} />
          }
        />
      )}
    </SafeAreaView>
  );
}
