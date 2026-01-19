import { useRef, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useChat } from '@ai-sdk/react';
import { streamText, convertToModelMessages } from 'ai';
import { apple } from '@react-native-ai/apple';

import { ChatInput } from '../components/chat-input';

type Props = {
  onBack: () => void;
};

export function ChatDemo({ onBack }: Props) {
  const scrollViewRef = useRef<ScrollView>(null);

  const { messages, status, sendMessage, setMessages } = useChat({
    transport: {
      sendMessages: async ({ messages, abortSignal }) => {
        const stream = streamText({
          model: apple(),
          abortSignal,
          messages: await convertToModelMessages(messages),
        });
        return stream.toUIMessageStream();
      },
      reconnectToStream: async () => {
        throw new Error('Not implemented');
      },
    },
  });

  const isLoading = status === 'streaming' || status === 'submitted';

  const handleSendMessage = useCallback(
    (text: string) => {
      sendMessage({ text });
    },
    [sendMessage]
  );

  return (
    <SafeAreaView className="flex-1 bg-bg-primary" edges={['top']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {/* Header */}
        <Animated.View
          entering={FadeIn.duration(300)}
          className="flex-row items-center justify-between border-b border-border-subtle bg-bg-secondary px-5 py-4">
          <Pressable onPress={onBack} className="p-2 active:opacity-60">
            <Text className="text-xl text-ai">← Back</Text>
          </Pressable>

          <View className="flex-row items-center">
            <View className={`mr-3 h-3 w-3 rounded-full ${isLoading ? 'bg-ai' : 'bg-success'}`} />
            <Text className="text-lg font-medium text-text-primary">Text Generation</Text>
          </View>

          <Pressable onPress={() => setMessages([])} className="p-2 active:opacity-60">
            <Text className="text-base text-text-tertiary">Clear</Text>
          </Pressable>
        </Animated.View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          className="flex-1 px-5"
          contentContainerClassName="py-8"
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}>
          {messages.length === 0 ? (
            <Animated.View
              entering={FadeIn.duration(400)}
              className="flex-1 items-center justify-center py-24">
              <Text className="mb-4 text-5xl leading-tight">💬</Text>
              <Text className="mb-3 text-2xl font-semibold text-text-primary">
                Streaming Text Generation
              </Text>
              <Text className="text-center text-lg text-text-secondary">
                Uses streamText with apple() model.{'\n'}Responses stream in real-time.
              </Text>
            </Animated.View>
          ) : (
            messages.map((message) => {
              const isUser = message.role === 'user';
              const isStreaming =
                isLoading &&
                message.role === 'assistant' &&
                message.id === messages[messages.length - 1]?.id;

              return (
                <Animated.View
                  key={message.id}
                  entering={FadeInDown.duration(400).springify()}
                  className={`mb-5 ${isUser ? 'items-end' : 'items-start'}`}>
                  <Text className="mb-2 px-1 text-sm font-medium uppercase tracking-widest text-text-tertiary">
                    {isUser ? 'You' : 'Apple Intelligence'}
                  </Text>

                  <View
                    className={`max-w-[85%] rounded-3xl px-6 py-5 ${
                      isUser
                        ? 'bg-accent/90 rounded-br-lg'
                        : 'rounded-bl-lg border border-border bg-bg-tertiary'
                    }`}>
                    {message.parts.map((part, index) => {
                      switch (part.type) {
                        case 'text':
                          return (
                            <Text
                              key={index}
                              className={`text-lg leading-relaxed ${isUser ? 'text-white' : 'text-text-primary'}`}>
                              {part.text}
                            </Text>
                          );
                        default:
                          return null;
                      }
                    })}

                    {isStreaming && (
                      <Animated.View
                        entering={FadeIn.duration(300)}
                        className="mt-3 flex-row items-center">
                        <View className="mr-2 h-2 w-2 animate-pulse rounded-full bg-ai" />
                        <View className="mr-2 h-2 w-2 animate-pulse rounded-full bg-ai" />
                        <View className="h-2 w-2 animate-pulse rounded-full bg-ai" />
                      </Animated.View>
                    )}
                  </View>
                </Animated.View>
              );
            })
          )}
        </ScrollView>

        {/* Input */}
        <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
