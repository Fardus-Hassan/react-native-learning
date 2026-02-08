import { useEffect, useRef } from "react";
import { View, Animated, type ViewStyle } from "react-native";

interface SkeletonProps {
  className?: string;
  style?: ViewStyle;
  width?: number | string;
  height?: number | string;
}

export function Skeleton({ className = "", style, width, height }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.35)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.35,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      className={`rounded-lg bg-slate-200 ${className}`}
      style={[
        style,
        width != null && { width },
        height != null && { height },
        { opacity },
      ]}
    />
  );
}
