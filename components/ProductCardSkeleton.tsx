import { View } from "react-native";
import { Skeleton } from "./Skeleton";

export function ProductCardSkeleton() {
  return (
    <View className="bg-white rounded-2xl overflow-hidden border border-slate-100">
      <Skeleton height={160} className="rounded-none" />
      <View className="p-4">
        <Skeleton height={14} className="mb-2" style={{ width: "75%" }} />
        <Skeleton height={14} className="mb-3" style={{ width: "50%" }} />
        <Skeleton height={20} className="rounded-md" style={{ width: 64 }} />
      </View>
    </View>
  );
}
