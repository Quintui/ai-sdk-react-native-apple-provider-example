import { useState, useRef, useCallback, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useChat } from '@ai-sdk/react';
import { streamText, convertToModelMessages } from 'ai';
import { apple } from '@react-native-ai/apple';

import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { FeatureCard } from './components/FeatureCard';

import './global.css';

type Screen = 'home' | 'chat';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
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

  // Check availability on mount
  useEffect(() => {
    try {
      const available = apple.isAvailable();
      setIsAvailable(available);
    } catch {
      setIsAvailable(false);
    }
  }, []);

  const handleSendMessage = useCallback(
    (text: string) => {
      sendMessage({ text });
    },
    [sendMessage]
  );

  const startChat = useCallback(() => {
    setScreen('chat');
    setMessages([]);
  }, [setMessages]);

  const goHome = useCallback(() => {
    setScreen('home');
    setMessages([]);
  }, [setMessages]);

  const handleFeaturePress = useCallback(
    (prompt: string) => {
      setScreen('chat');
      setMessages([]);
      setTimeout(() => handleSendMessage(prompt), 300);
    },
    [handleSendMessage, setMessages]
  );

  // Home Screen
  if (screen === 'home') {
    return (
      <SafeAreaView className="flex-1 bg-bg-primary">
        <StatusBar style="light" />
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-6 pb-10"
          showsVerticalScrollIndicator={false}>
          {/* Hero Section */}
          <Animated.View entering={FadeInDown.duration(600)} className="mb-10 mt-6">
            {/* Status badge */}
            <View className="mb-6 self-start rounded-full border border-border bg-bg-tertiary px-4 py-2">
              <View className="flex-row items-center">
                <View
                  className={`mr-2 h-2 w-2 rounded-full ${
                    isAvailable === true
                      ? 'bg-success'
                      : isAvailable === false
                        ? 'bg-accent'
                        : 'bg-text-muted'
                  }`}
                />
                <Text className="text-xs font-medium text-text-secondary">
                  {isAvailable === true
                    ? 'Apple Intelligence Ready'
                    : isAvailable === false
                      ? 'iOS 26+ Required'
                      : 'Checking availability...'}
                </Text>
              </View>
            </View>

            {/* Title */}
            <Text className="mb-4 text-4xl font-bold tracking-tight text-text-primary">
              AI SDK{'\n'}
              <Text className="text-ai">Apple Provider</Text>
            </Text>

            {/* Subtitle */}
            <Text className="text-lg leading-relaxed text-text-secondary">
              Experience on-device AI with Apple Intelligence. Text generation, embeddings,
              transcription, and speech—all running locally.
            </Text>
          </Animated.View>

          {/* Features Section */}
          <Animated.View entering={FadeInDown.delay(200).duration(500)} className="mb-8">
            <Text className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-tertiary">
              Capabilities
            </Text>

            <FeatureCard
              icon="💬"
              title="Text Generation"
              description="Stream responses from Apple's on-device LLM"
              delay={300}
              onPress={() => handleFeaturePress('Explain quantum computing in simple terms')}
            />

            <FeatureCard
              icon="🧠"
              title="Structured Output"
              description="Generate typed data with Zod schemas"
              delay={400}
              onPress={() =>
                handleFeaturePress(
                  'Create a recipe for chocolate chip cookies with ingredients and cooking time'
                )
              }
            />

            <FeatureCard
              icon="🔧"
              title="Tool Calling"
              description="Let AI execute functions on your behalf"
              delay={500}
              onPress={() => handleFeaturePress('What tools can Apple Intelligence use?')}
            />

            <FeatureCard
              icon="🎙️"
              title="Transcription"
              description="Convert speech to text with SpeechAnalyzer"
              delay={600}
              onPress={() =>
                handleFeaturePress('How does audio transcription work with Apple Intelligence?')
              }
            />

            <FeatureCard
              icon="🔊"
              title="Speech Synthesis"
              description="Generate natural speech from text"
              delay={700}
              onPress={() => handleFeaturePress('Tell me about text-to-speech capabilities')}
            />
          </Animated.View>

          {/* Start Chat CTA */}
          <Animated.View entering={FadeInDown.delay(800).duration(500)}>
            <Pressable
              onPress={startChat}
              className="mb-6 items-center rounded-2xl bg-accent py-4 active:opacity-80">
              <Text className="text-lg font-semibold text-white">Start Chatting</Text>
            </Pressable>

            {/* Code snippet preview */}
            <View className="rounded-2xl border border-border bg-bg-tertiary p-5">
              <Text className="mb-3 text-xs font-medium text-text-tertiary">
                useChat with Custom Transport
              </Text>
              <Text className="font-mono text-sm leading-relaxed text-text-secondary">
                <Text className="text-accent">const</Text>
                {' { messages, sendMessage } = '}
                <Text className="text-success">useChat</Text>
                {'({\n'}
                {'  transport: {\n'}
                {'    sendMessages: '}
                <Text className="text-ai">async</Text>
                {' ({ messages }) => {\n'}
                {'      '}
                <Text className="text-accent">const</Text>
                {' stream = '}
                <Text className="text-success">streamText</Text>
                {'({\n'}
                {'        model: '}
                <Text className="text-success">apple</Text>
                {'(),\n'}
                {'        messages,\n'}
                {'      });\n'}
                {'      '}
                <Text className="text-ai">return</Text>
                {' stream.'}
                <Text className="text-success">toUIMessageStream</Text>
                {'();\n'}
                {'    }\n'}
                {'  }\n'});
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Chat Screen
  return (
    <SafeAreaView className="flex-1 bg-bg-primary" edges={['top']}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {/* Header */}
        <Animated.View
          entering={FadeIn.duration(300)}
          className="flex-row items-center justify-between border-b border-border-subtle bg-bg-secondary px-4 py-3">
          <Pressable onPress={goHome} className="p-2 active:opacity-60">
            <Text className="text-lg text-ai">← Back</Text>
          </Pressable>

          <View className="flex-row items-center">
            <View className={`mr-2 h-2 w-2 rounded-full ${isLoading ? 'bg-ai' : 'bg-success'}`} />
            <Text className="font-medium text-text-primary">
              {isLoading ? 'Generating...' : 'Apple Intelligence'}
            </Text>
          </View>

          <Pressable onPress={() => setMessages([])} className="p-2 active:opacity-60">
            <Text className="text-sm text-text-tertiary">Clear</Text>
          </Pressable>
        </Animated.View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          className="flex-1 px-4"
          contentContainerClassName="py-6"
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}>
          {messages.length === 0 ? (
            <Animated.View
              entering={FadeIn.duration(400)}
              className="flex-1 items-center justify-center py-20">
              <Text className="mb-2 text-5xl">🍎</Text>
              <Text className="mb-2 text-lg font-semibold text-text-primary">Ready to chat</Text>
              <Text className="text-center text-sm text-text-secondary">
                Ask anything—responses are generated{'\n'}entirely on your device.
              </Text>
            </Animated.View>
          ) : (
            messages.map((msg) => {
              // Extract text content from message parts
              const textContent = msg.parts
                .filter((part): part is { type: 'text'; text: string } => part.type === 'text')
                .map((part) => part.text)
                .join('');

              return (
                <ChatMessage
                  key={msg.id}
                  role={msg.role as 'user' | 'assistant'}
                  content={textContent}
                  isStreaming={
                    isLoading &&
                    msg.role === 'assistant' &&
                    msg.id === messages[messages.length - 1]?.id
                  }
                />
              );
            })
          )}
        </ScrollView>

        {/* Input */}
        <ChatInput
          onSend={handleSendMessage}
          isLoading={isLoading}
          disabled={isAvailable === false}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
