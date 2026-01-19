import { useState, useCallback, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { apple } from '@react-native-ai/apple';

import { FeatureCard } from './components/feature-card';
import { ChatDemo } from './screens/chat-demo';
import { StructuredOutputDemo } from './screens/structured-output-demo';

import './global.css';

type Screen = 'home' | 'chat' | 'structured';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);

  // Check availability on mount
  useEffect(() => {
    try {
      const available = apple.isAvailable();
      setIsAvailable(available);
    } catch {
      setIsAvailable(false);
    }
  }, []);

  const goHome = useCallback(() => setScreen('home'), []);

  // Render demo screens
  if (screen === 'chat') return <ChatDemo onBack={goHome} />;
  if (screen === 'structured') return <StructuredOutputDemo onBack={goHome} />;

  // Home Screen
  return (
    <SafeAreaView className="flex-1 bg-bg-primary">
      <StatusBar style="light" />
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-12"
        showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <Animated.View entering={FadeInDown.duration(600)} className="mb-12 mt-8">
          {/* Status badge */}
          <View className="mb-8 self-start rounded-full border border-border bg-bg-tertiary px-5 py-3">
            <View className="flex-row items-center">
              <View
                className={`mr-3 h-3 w-3 rounded-full ${
                  isAvailable === true
                    ? 'bg-success'
                    : isAvailable === false
                      ? 'bg-accent'
                      : 'bg-text-muted'
                }`}
              />
              <Text className="text-base font-medium text-text-secondary">
                {isAvailable === true
                  ? 'Apple Intelligence Ready'
                  : isAvailable === false
                    ? 'iOS 26+ Required'
                    : 'Checking availability...'}
              </Text>
            </View>
          </View>

          {/* Title */}
          <Text className="mb-5 text-5xl font-bold tracking-tight text-text-primary">
            AI SDK{'\n'}
            <Text className="text-ai">Apple Provider</Text>
          </Text>

          {/* Subtitle */}
          <Text className="text-xl leading-relaxed text-text-secondary">
            Experience on-device AI with Apple Intelligence. Explore text generation, structured
            output, tool calling, transcription, and speech synthesis.
          </Text>
        </Animated.View>

        {/* Features Section */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)} className="mb-10">
          <Text className="mb-5 text-sm font-semibold uppercase tracking-widest text-text-tertiary">
            Demos
          </Text>

          <FeatureCard
            icon="💬"
            title="Text Generation"
            description="Stream responses using useChat with custom transport"
            delay={300}
            onPress={() => setScreen('chat')}
          />

          <FeatureCard
            icon="🧠"
            title="Structured Output"
            description="Generate typed data with generateObject + Zod schemas"
            delay={400}
            onPress={() => setScreen('structured')}
          />
        </Animated.View>

        {/* Footer */}
        <Animated.View entering={FadeInDown.delay(900).duration(500)} className="mt-10">
          <Text className="text-center text-base text-text-tertiary">
            Powered by @react-native-ai/apple{'\n'}
            All AI processing happens on-device
          </Text>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
