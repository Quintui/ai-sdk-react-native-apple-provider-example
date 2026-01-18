import { View, Text, Pressable } from 'react-native';
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  delay?: number;
  onPress?: () => void;
};

export function FeatureCard({ icon, title, description, delay = 0, onPress }: FeatureCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  return (
    <Animated.View entering={FadeInUp.delay(delay).duration(500).springify()}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
        className="bg-bg-tertiary/60 mb-3 rounded-2xl border border-border p-5 active:bg-surface-active">
        <View className="flex-row items-center">
          {/* Icon */}
          <View className="mr-4 h-12 w-12 items-center justify-center rounded-xl bg-ai-soft">
            <Text className="text-2xl">{icon}</Text>
          </View>

          {/* Content */}
          <View className="flex-1">
            <Text className="mb-0.5 text-base font-semibold text-text-primary">{title}</Text>
            <Text className="text-sm leading-snug text-text-secondary">{description}</Text>
          </View>

          {/* Arrow */}
          <Text className="text-lg text-text-tertiary">→</Text>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}
