import { useState } from 'react';
import { View, TextInput, Pressable, Text, ActivityIndicator } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, useSharedValue } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ChatInputProps = {
  onSend: (message: string) => void;
  isLoading?: boolean;
  disabled?: boolean;
};

export function ChatInput({ onSend, isLoading = false, disabled = false }: ChatInputProps) {
  const [text, setText] = useState('');
  const scale = useSharedValue(1);

  const canSend = text.trim().length > 0 && !isLoading && !disabled;

  const handleSend = () => {
    if (!canSend) return;
    onSend(text.trim());
    setText('');
  };

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (canSend) {
      scale.value = withSpring(0.92, { damping: 15, stiffness: 400 });
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  return (
    <View className="border-t border-border-subtle bg-bg-secondary px-5 pb-8 pt-5">
      <View className="flex-row items-center rounded-3xl border border-border bg-bg-tertiary">
        {/* Text input */}
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Ask Apple Intelligence..."
          placeholderTextColor="rgba(245, 245, 247, 0.3)"
          multiline
          maxLength={2000}
          editable={!disabled}
          className="max-h-36 min-h-[56px] flex-1 px-6 text-lg text-text-primary"
          style={{ paddingTop: 16, paddingBottom: 16 }}
          onSubmitEditing={handleSend}
          blurOnSubmit={false}
        />

        {/* Send button */}
        <AnimatedPressable
          onPress={handleSend}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={!canSend}
          style={animatedButtonStyle}
          className={`m-3 h-14 w-14 items-center justify-center rounded-2xl ${
            canSend ? 'bg-accent' : 'bg-bg-elevated'
          }`}>
          {isLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text
              className={`text-2xl font-semibold ${canSend ? 'text-white' : 'text-text-muted'}`}>
              ↑
            </Text>
          )}
        </AnimatedPressable>
      </View>

      {/* Helper text */}
      <Text className="mt-4 text-center text-base text-text-tertiary">
        Powered by on-device Apple Intelligence • iOS 26+
      </Text>
    </View>
  );
}
