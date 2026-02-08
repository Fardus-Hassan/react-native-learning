import { TouchableOpacity, Text } from "react-native";

interface CategoryChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
}

export function CategoryChip({ label, selected, onPress }: CategoryChipProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`px-4 py-2.5 rounded-full mr-2 ${selected ? "bg-slate-800" : "bg-slate-100"}`}
      activeOpacity={0.8}
    >
      <Text
        className={`text-sm font-medium capitalize ${selected ? "text-white" : "text-slate-600"}`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
