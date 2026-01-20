# AI SDK Apple Provider Demo

Use Apple's on-device AI models in React Native with the [Vercel AI SDK](https://sdk.vercel.ai).

**[Watch the video walkthrough](https://youtu.be/x7b-lpmeQgo)**

## Why On-Device AI?

This isn't about replacing cloud providers like Anthropic or OpenAI. A 3B parameter model won't handle complex reasoning, long-form content generation, or multi-step problem solving.

**But here's what it can do:**

- Auto-suggest tags and categories based on content
- Smart pre-fill forms from natural language input
- Quick inline clarifications
- Extract structured data from text

These small, fast, private features make your app feel intelligent without users even thinking about AI.

## Features

### Text Generation

Stream responses using `useChat` with a custom transport:

```tsx
import { useChat } from '@ai-sdk/react';
import { streamText, convertToModelMessages } from 'ai';
import { apple } from '@react-native-ai/apple';

const { messages, sendMessage } = useChat({
  transport: {
    sendMessages: async ({ messages }) => {
      const stream = streamText({
        model: apple(),
        messages: await convertToModelMessages(messages),
      });
      return stream.toUIMessageStream();
    },
    reconnectToStream: async () => {
      throw new Error('Not implemented');
    },
  },
});
```

### Structured Output

Extract typed data from natural language using Zod schemas:

```tsx
import { generateText, Output } from 'ai';
import { apple } from '@react-native-ai/apple';
import { z } from 'zod';

const EventSchema = z.object({
  title: z.string(),
  date: z.string(),
  time: z.string(),
  location: z.string().optional(),
});

const { output } = await generateText({
  model: apple(),
  output: Output.object({ schema: EventSchema }),
  prompt: 'Dentist appointment Friday morning 9am',
});

// output is typed as { title, date, time, location? }
```

### Check Availability

Verify Apple Intelligence is available on the device:

```tsx
import { apple } from '@react-native-ai/apple';

if (apple.isAvailable()) {
  // Apple Intelligence is ready
}
```

> **Note:** Requires iOS 26+ with Apple Intelligence enabled.

## Getting Started

```bash
# Install dependencies
bun install

# Prebuild native code
bun run prebuild

# Run on iOS
bun run ios
```

## Key Takeaway

Ask yourself: **Where is the user doing tedious work that a model could shortcut?**

That's where on-device AI shines.

## Tech Stack

- [Expo](https://expo.dev) - React Native framework
- [Vercel AI SDK](https://sdk.vercel.ai) - AI integration
- [@react-native-ai/apple](https://www.npmjs.com/package/@react-native-ai/apple) - Apple Intelligence provider
- [NativeWind](https://www.nativewind.dev) - Tailwind CSS for React Native
- [Zod](https://zod.dev) - Schema validation
