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
import { fetchUserById, clearCurrentUser } from "../store/slices/usersSlice";
import { fetchPostsByUserId, clearUserPosts } from "../store/slices/postsSlice";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "UserProfile">;

export function UserProfileScreen({ route, navigation }: Props) {
  const { userId } = route.params;
  const dispatch = useAppDispatch();
  const { currentUser, loadingUser, list: users } = useAppSelector((s) => s.users);
  const { userPosts, loadingUserPosts } = useAppSelector((s) => s.posts);

  useEffect(() => {
    dispatch(fetchUserById(userId));
    dispatch(fetchPostsByUserId(userId));
    return () => {
      dispatch(clearCurrentUser());
      dispatch(clearUserPosts());
    };
  }, [dispatch, userId]);

  const user = currentUser ?? users.find((u) => u.id === userId);

  if (!user && !loadingUser) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center">
        <Text className="text-center text-slate-500">User not found</Text>
      </SafeAreaView>
    );
  }

  if (loadingUser && !user) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center">
        <ActivityIndicator size="large" color="#10b981" />
      </SafeAreaView>
    );
  }

  if (!user) return null;

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-2 pb-8">
          {/* Profile card */}
          <View className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <View className="items-center mb-4">
              <View className="w-20 h-20 rounded-full bg-emerald-500 items-center justify-center">
                <Text className="text-white font-bold text-3xl">
                  {user.name.charAt(0)}
                </Text>
              </View>
              <Text className="text-xl font-bold text-slate-800 mt-3">
                {user.name}
              </Text>
              <Text className="text-slate-500">@{user.username}</Text>
            </View>
            <View className="border-t border-slate-100 pt-4 gap-2">
              <Row label="Email" value={user.email} />
              {user.phone && <Row label="Phone" value={user.phone} />}
              {user.website && <Row label="Website" value={user.website} />}
              {user.company?.name && (
                <Row label="Company" value={user.company.name} />
              )}
              {user.address?.city && (
                <Row
                  label="City"
                  value={`${user.address.city}, ${user.address.zipcode}`}
                />
              )}
            </View>
          </View>

          {/* Posts by user */}
          <Text className="text-lg font-semibold text-slate-800 mt-6 mb-3">
            Posts by {user.name.split(" ")[0]}
          </Text>

          {loadingUserPosts ? (
            <View className="py-8">
              <ActivityIndicator size="small" color="#10b981" />
            </View>
          ) : (
            userPosts.map((post) => (
              <TouchableOpacity
                key={post.id}
                onPress={() =>
                  navigation.navigate("PostDetail", { postId: post.id })
                }
                className="bg-white rounded-xl p-4 mb-3 shadow-sm border border-slate-100"
                activeOpacity={0.7}
              >
                <Text
                  className="font-semibold text-slate-800"
                  numberOfLines={2}
                >
                  {post.title}
                </Text>
                <Text className="text-slate-500 text-sm mt-1" numberOfLines={2}>
                  {post.body}
                </Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between py-1">
      <Text className="text-slate-500 text-sm">{label}</Text>
      <Text className="text-slate-800 text-sm flex-1 text-right ml-2">
        {value}
      </Text>
    </View>
  );
}
