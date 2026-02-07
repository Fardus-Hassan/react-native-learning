import { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchPostById, clearCurrentPost } from "../store/slices/postsSlice";
import { fetchUserById } from "../store/slices/usersSlice";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "PostDetail">;

export function PostDetailScreen({ route, navigation }: Props) {
  const { postId } = route.params;
  const dispatch = useAppDispatch();
  const { currentPost, loadingPost, error } = useAppSelector((s) => s.posts);
  const { currentUser, list: users } = useAppSelector((s) => s.users);

  useEffect(() => {
    dispatch(fetchPostById(postId));
    return () => {
      dispatch(clearCurrentPost());
    };
  }, [dispatch, postId]);

  useEffect(() => {
    if (currentPost?.userId) {
      const cached = users.find((u) => u.id === currentPost.userId);
      if (cached) return;
      dispatch(fetchUserById(currentPost.userId));
    }
  }, [currentPost?.userId, users, dispatch]);

  const author = currentUser ?? users.find((u) => u.id === currentPost?.userId);

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center px-4">
        <Text className="text-red-500 text-center">{error}</Text>
      </SafeAreaView>
    );
  }

  if (loadingPost && !currentPost) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center">
        <ActivityIndicator size="large" color="#8b5cf6" />
      </SafeAreaView>
    );
  }

  if (!currentPost) return null;

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-2 pb-8">
          <View className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <Text className="text-xl font-bold text-slate-800">
              {currentPost.title}
            </Text>
            <Text className="text-slate-600 mt-3 leading-6">
              {currentPost.body}
            </Text>
          </View>

          {author && (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("UserProfile", { userId: author.id })
              }
              className="mt-4 bg-slate-100 rounded-xl p-4 flex-row items-center"
              activeOpacity={0.7}
            >
              <View className="w-12 h-12 rounded-full bg-violet-500 items-center justify-center">
                <Text className="text-white font-bold text-lg">
                  {author.name.charAt(0)}
                </Text>
              </View>
              <View className="ml-3 flex-1">
                <Text className="font-semibold text-slate-800">{author.name}</Text>
                <Text className="text-slate-500 text-sm">@{author.username}</Text>
              </View>
              <Text className="text-violet-500">View profile →</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
