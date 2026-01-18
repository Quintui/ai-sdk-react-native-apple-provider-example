import { View, Text } from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

type ChatMessageProps = {
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
};

export function ChatMessage({ role, content, isStreaming = false }: ChatMessageProps) {
  const isUser = role === 'user';

  return (
    <Animated.View
      entering={FadeInDown.duration(400).springify()}
      className={`mb-4 ${isUser ? 'items-end' : 'items-start'}`}>
      {/* Role indicator */}
      <Text className="mb-1.5 px-1 text-2xs font-medium uppercase tracking-widest text-text-tertiary">
        {isUser ? 'You' : 'Apple Intelligence'}
      </Text>

      {/* Message bubble */}
      <View
        className={`max-w-[85%] rounded-3xl px-5 py-4 ${
          isUser
            ? 'bg-accent/90 rounded-br-lg'
            : 'rounded-bl-lg border border-border bg-bg-tertiary'
        }`}>
        <Text
          className={`text-base leading-relaxed ${isUser ? 'text-white' : 'text-text-primary'}`}>
          {content}
        </Text>

        {/* Streaming indicator */}
        {isStreaming && !isUser && (
          <Animated.View entering={FadeIn.duration(300)} className="mt-2 flex-row items-center">
            <View className="mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-ai" />
            <View className="mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-ai" />
            <View className="h-1.5 w-1.5 animate-pulse rounded-full bg-ai" />
          </Animated.View>
        )}
      </View>
    </Animated.View>
  );
}
