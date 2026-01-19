import { useState, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { generateText, Output } from 'ai';
import { apple } from '@react-native-ai/apple';
import { z } from 'zod';

type Props = {
  onBack: () => void;
};

// Demo type definitions
type DemoType = 'event' | 'notes';

const demoTypes: { id: DemoType; label: string; icon: string }[] = [
  { id: 'event', label: 'Event', icon: '📅' },
  { id: 'notes', label: 'Note Tags', icon: '🏷️' },
];

// === SCHEMAS ===

// Event schema - for smart form prefill
const EventSchema = z.object({
  title: z.string().describe('Short title for the event'),
  date: z.string().describe('Date in format like "Tuesday, Jan 21" or "Tomorrow"'),
  time: z.string().describe('Time in format like "1:00 PM"'),
  location: z.string().describe('Location or venue name').optional(),
  attendees: z.array(z.string()).describe('Names of people mentioned').optional(),
  notes: z.string().describe('Any additional details').optional(),
});

// Note tags schema - for quick categorization
const NoteTagsSchema = z.object({
  suggestedTags: z
    .array(z.string())
    .describe('2-4 relevant hashtags without the # symbol, e.g. ["work", "urgent"]'),
  folder: z.string().describe('Suggested folder path like "Work / Finance" or "Personal / Health"'),
  priority: z.enum(['low', 'medium', 'high']).describe('Suggested priority based on urgency'),
  reminderSuggestion: z
    .string()
    .describe('Optional reminder suggestion like "Friday 9am" if time-sensitive')
    .optional(),
});

type Event = z.infer<typeof EventSchema>;
type NoteTags = z.infer<typeof NoteTagsSchema>;

// Example prompts for each demo type
const examplePrompts: Record<DemoType, { id: string; text: string }[]> = {
  event: [
    { id: 'lunch', text: 'Lunch with Sarah next Tuesday at 1pm at Blue Bottle Coffee' },
    { id: 'call', text: 'Call with Mike tomorrow 3:30pm to discuss project timeline' },
    { id: 'dentist', text: 'Dentist appointment Friday morning 9am' },
  ],
  notes: [
    { id: 'budget', text: 'Need to follow up on the Q3 budget proposal before Friday meeting' },
    { id: 'gym', text: 'Research new gym memberships, current one expires next month' },
    { id: 'idea', text: 'App idea: habit tracker with AI suggestions for improvement' },
  ],
};

// Prompts for each demo type
const systemPrompts: Record<DemoType, string> = {
  event: 'Extract event details from this text. Be concise.',
  notes: 'Analyze this note and suggest tags, folder, and priority. Be concise with tags.',
};

export function StructuredOutputDemo({ onBack }: Props) {
  const [demoType, setDemoType] = useState<DemoType>('event');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<Event | NoteTags | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    const generateEvent = async () => {
      const { output } = await generateText({
        model: apple(),
        output: Output.object({ schema: EventSchema }),
        prompt: `${systemPrompts.event}: ${trimmed}`,
      });
      return output;
    };

    const generateNoteTags = async () => {
      const { output } = await generateText({
        model: apple(),
        output: Output.object({ schema: NoteTagsSchema }),
        prompt: `${systemPrompts.notes}: ${trimmed}`,
      });
      return output;
    };

    try {
      const generators = {
        event: generateEvent,
        notes: generateNoteTags,
      };

      const output = await generators[demoType]();

      if (!output) {
        setError('No output generated');
        return;
      }

      setResult(output);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, demoType]);

  const handleDemoTypeChange = (type: DemoType) => {
    setDemoType(type);
    setPrompt('');
    setResult(null);
    setError(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-bg-primary" edges={['top']}>
      {/* Header */}
      <Animated.View
        entering={FadeIn.duration(300)}
        className="flex-row items-center justify-between border-b border-border-subtle bg-bg-secondary px-4 py-3">
        <Pressable onPress={onBack} className="p-2 active:opacity-60">
          <Text className="text-xl text-ai">← Back</Text>
        </Pressable>

        <View className="flex-row items-center">
          {isLoading && <View className="mr-2 h-3 w-3 animate-pulse rounded-full bg-ai" />}
          <Text className="text-lg font-medium text-text-primary">Structured Output</Text>
        </View>

        <View className="w-16" />
      </Animated.View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 py-6"
        showsVerticalScrollIndicator={false}>
        {/* Intro */}
        <Animated.View entering={FadeInDown.duration(400)} className="mb-6">
          <Text className="mb-3 text-3xl font-bold text-text-primary">Smart Prefill</Text>
          <Text className="text-lg leading-relaxed text-text-secondary">
            Type natural language → AI extracts structured data. Perfect for forms, tagging, and
            suggestions.
          </Text>
        </Animated.View>

        {/* Demo Type Selector */}
        <Animated.View entering={FadeInDown.delay(50).duration(400)} className="mb-6">
          <Text className="mb-3 text-sm font-semibold uppercase tracking-widest text-text-tertiary">
            Demo Type
          </Text>
          <View className="flex-row gap-3">
            {demoTypes.map((type) => (
              <Pressable
                key={type.id}
                onPress={() => handleDemoTypeChange(type.id)}
                className={`flex-1 items-center rounded-2xl py-4 ${
                  demoType === type.id
                    ? 'bg-ai/10 border border-ai'
                    : 'border border-border bg-bg-secondary'
                }`}>
                <Text className="mb-1 text-2xl">{type.icon}</Text>
                <Text
                  className={`text-base font-medium ${
                    demoType === type.id ? 'text-ai' : 'text-text-secondary'
                  }`}>
                  {type.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>

        {/* Prompt Input */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} className="mb-4">
          <Text className="mb-3 text-sm font-semibold uppercase tracking-widest text-text-tertiary">
            {demoType === 'event' ? 'Describe your event' : 'Write your note'}
          </Text>
          <TextInput
            value={prompt}
            onChangeText={setPrompt}
            placeholder={
              demoType === 'event'
                ? 'e.g. "Coffee with Jake tomorrow at 3pm at Starbucks"'
                : 'e.g. "Remember to book flights for summer vacation"'
            }
            placeholderTextColor="#666"
            multiline
            numberOfLines={3}
            className="rounded-2xl border border-border bg-bg-tertiary p-5 text-lg text-text-primary"
            style={{ minHeight: 100, textAlignVertical: 'top' }}
          />
        </Animated.View>

        {/* Example Prompts */}
        <Animated.View entering={FadeInDown.delay(150).duration(400)} className="mb-6">
          <View className="flex-row flex-wrap gap-3">
            {examplePrompts[demoType].map((example) => (
              <Pressable
                key={example.id}
                onPress={() => setPrompt(example.text)}
                className="rounded-xl bg-bg-secondary px-4 py-3">
                <Text className="text-base text-text-secondary" numberOfLines={1}>
                  {example.text.length > 30 ? example.text.slice(0, 30) + '...' : example.text}
                </Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>

        {/* Generate Button */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)} className="mb-6">
          <Pressable
            onPress={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className={`items-center rounded-2xl py-5 ${
              isLoading || !prompt.trim() ? 'bg-ai/50' : 'bg-ai active:opacity-80'
            }`}>
            <Text className="text-lg font-semibold text-white">
              {isLoading
                ? 'Extracting...'
                : demoType === 'event'
                  ? 'Extract Event'
                  : 'Suggest Tags'}
            </Text>
          </Pressable>
        </Animated.View>

        {/* Error */}
        {error && (
          <Animated.View
            entering={FadeIn.duration(300)}
            className="border-accent/30 bg-accent/10 mb-6 rounded-2xl border p-5">
            <Text className="text-base text-accent">{error}</Text>
          </Animated.View>
        )}

        {/* Results */}
        {result && demoType === 'event' && <EventCard event={result as Event} />}
        {result && demoType === 'notes' && <NoteTagsCard tags={result as NoteTags} />}
      </ScrollView>
    </SafeAreaView>
  );
}

// === RESULT CARDS ===

function EventCard({ event }: { event: Event }) {
  return (
    <Animated.View
      entering={FadeInDown.duration(400)}
      className="overflow-hidden rounded-3xl border border-border bg-bg-secondary">
      {/* Header */}
      <View className="border-b border-border-subtle bg-bg-tertiary p-5">
        <View className="mb-2 flex-row items-center">
          <Text className="mr-2 text-2xl">📅</Text>
          <Text className="text-sm font-medium uppercase tracking-wide text-ai">
            Event Extracted
          </Text>
        </View>
        <Text className="text-2xl font-bold text-text-primary">{event.title}</Text>
      </View>

      {/* Fields */}
      <View className="p-5">
        <View className="gap-5">
          <FormField label="Date" value={event.date} icon="📆" />
          <FormField label="Time" value={event.time} icon="🕐" />
          {event.location && <FormField label="Location" value={event.location} icon="📍" />}
          {event.attendees && event.attendees.length > 0 && (
            <FormField label="Attendees" value={event.attendees.join(', ')} icon="👥" />
          )}
          {event.notes && <FormField label="Notes" value={event.notes} icon="📝" />}
        </View>
      </View>
    </Animated.View>
  );
}

function FormField({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <View className="flex-row items-start">
      <Text className="mr-4 text-2xl">{icon}</Text>
      <View className="flex-1">
        <Text className="mb-1 text-sm text-text-tertiary">{label}</Text>
        <Text className="text-xl text-text-primary">{value}</Text>
      </View>
    </View>
  );
}

function NoteTagsCard({ tags }: { tags: NoteTags }) {
  const priorityColors = {
    low: 'bg-success/20 text-success',
    medium: 'bg-warning/20 text-warning',
    high: 'bg-accent/20 text-accent',
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(400)}
      className="overflow-hidden rounded-3xl border border-border bg-bg-secondary">
      {/* Header */}
      <View className="border-b border-border-subtle bg-bg-tertiary p-5">
        <View className="flex-row items-center">
          <Text className="mr-2 text-2xl">🏷️</Text>
          <Text className="text-sm font-medium uppercase tracking-wide text-ai">
            Suggested Organization
          </Text>
        </View>
      </View>

      <View className="p-5">
        {/* Tags */}
        <View className="mb-5">
          <Text className="mb-3 text-sm font-semibold uppercase tracking-widest text-text-tertiary">
            Tags
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {tags.suggestedTags.map((tag) => (
              <View key={tag} className="bg-ai/20 rounded-full px-4 py-2">
                <Text className="text-lg font-medium text-ai">#{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Folder */}
        <View className="mb-5">
          <Text className="mb-3 text-sm font-semibold uppercase tracking-widest text-text-tertiary">
            Folder
          </Text>
          <View className="flex-row items-center">
            <Text className="mr-3 text-2xl">📁</Text>
            <Text className="text-xl text-text-primary">{tags.folder}</Text>
          </View>
        </View>

        {/* Priority */}
        <View className="mb-5">
          <Text className="mb-3 text-sm font-semibold uppercase tracking-widest text-text-tertiary">
            Priority
          </Text>
          <View
            className={`self-start rounded-full px-4 py-2 ${priorityColors[tags.priority].split(' ')[0]}`}>
            <Text className={`text-lg font-medium ${priorityColors[tags.priority].split(' ')[1]}`}>
              {tags.priority.charAt(0).toUpperCase() + tags.priority.slice(1)}
            </Text>
          </View>
        </View>

        {/* Reminder Suggestion */}
        {tags.reminderSuggestion && (
          <View>
            <Text className="mb-3 text-sm font-semibold uppercase tracking-widest text-text-tertiary">
              Reminder Suggestion
            </Text>
            <View className="flex-row items-center">
              <Text className="mr-3 text-2xl">⏰</Text>
              <Text className="text-xl text-text-primary">{tags.reminderSuggestion}</Text>
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );
}
