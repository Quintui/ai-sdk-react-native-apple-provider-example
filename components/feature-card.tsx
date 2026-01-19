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
        className="bg-bg-tertiary/60 mb-4 rounded-3xl border border-border p-6 active:bg-surface-active">
        <View className="flex-row items-center">
          {/* Icon */}
          <View className="mr-5 h-16 w-16 items-center justify-center rounded-2xl bg-ai-soft">
            <Text className="text-3xl">{icon}</Text>
          </View>

          {/* Content */}
          <View className="flex-1">
            <Text className="mb-1 text-xl font-semibold text-text-primary">{title}</Text>
            <Text className="text-base leading-snug text-text-secondary">{description}</Text>
          </View>

          {/* Arrow */}
          <Text className="text-2xl text-text-tertiary">→</Text>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}
