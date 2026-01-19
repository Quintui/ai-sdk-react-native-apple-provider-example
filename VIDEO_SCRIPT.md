# Apple Intelligence + React Native Demo Video

**Target Length:** 3-5 minutes  
**Audience:** General developers  
**Main Angle:** Free & private, right tool for the job, subtle UX enhancement

---

## QUICK TEASE (0:00 - 0:15)

**[Screen recording: Type "Lunch with Sarah Tuesday 1pm at Blue Bottle" → instantly extracts into event card]**

> "This is Apple Intelligence running on-device in a React Native app. No API. No server. Let me show you why that matters."

---

## INTRO + iOS 26 CONTEXT (0:15 - 0:45)

> "Today I want to show you how to use Apple Intelligence with React Native and the AI SDK."
>
> "Quick context: this requires iOS 26 or later — that's the version where Apple ships their on-device foundation model. It's a 3 billion parameter model that runs entirely on the device."
>
> "But before I show you how to use it — I need to explain **why** you'd want this. Because it's probably not what you think."

---

## THE REFRAME (0:45 - 1:30)

> "When most people hear 'AI in your app', they imagine chatbots. Conversations. 'Ask me anything' interfaces."
>
> "But that's not what this is for."
>
> "Let's be honest: a 3 billion parameter model isn't going to out-think Claude or GPT-4. It's not designed to."

**[SHOW: [video-assets/03-not-for.md](video-assets/03-not-for.md)]**

> "But here's what it **can** do:"

**[SHOW: [video-assets/01-benefits.md](video-assets/01-benefits.md)]**

> "So the question isn't 'can it replace my cloud AI?' — the question is 'what can a small, fast, private model do that I'm not doing today?'"

---

## THE USE CASES (1:30 - 2:00)

> "The answer: **all the small stuff**."

**[SHOW: [video-assets/02-use-cases.md](video-assets/02-use-cases.md)]**

> "These aren't glamorous. But they're the kind of features that make an app feel **intelligent** without the user ever thinking about AI."

---

## DEMO 1: EVENT EXTRACTION (2:00 - 3:00)

**[Open app → Structured Output → Event demo]**

> "Let me show you. Say you're building a calendar app."

**[Type: "Lunch with Sarah next Tuesday at 1pm at Blue Bottle Coffee"]**

> "Instead of making the user tap through a form — date picker, time picker, location field — you just let them type naturally."

**[Tap "Extract Event" → show result card]**

> "The model extracts the title, date, time, location — all structured, all typed with Zod schemas. Ready to save directly to your database."
>
> "This took maybe 500 milliseconds. On device. No API call. No cost."

---

## DEMO 2: NOTE TAGGING (3:00 - 4:00)

**[Switch to Note Tags demo]**

> "Here's another one. Note-taking apps have a problem: users dump text in and never organize it."

**[Type: "Need to follow up on the Q3 budget proposal before Friday meeting"]**

> "What if the app could suggest organization automatically?"

**[Tap "Suggest Tags" → show result]**

> "Tags: work, finance. Folder: Work / Finance. Priority: high. And it even suggests a reminder — Friday 9am."
>
> "This is classification. Categorization. Exactly what small models are good at. You're not asking it to be creative — you're asking it to understand and sort. And it does that well."

---

## THE CODE (4:00 - 4:30)

**[Show code briefly]**

> "If you're familiar with Vercel's AI SDK, the code looks exactly like what you'd expect."

```tsx
import { apple } from '@react-native-ai/apple';

const { output } = await generateText({
  model: apple(),
  output: Output.object({ schema: EventSchema }),
  prompt: userInput,
});
```

> "Same patterns. Same Zod schemas. Just a different provider. Swap `openai()` for `apple()` and you're running on-device."

---

## CLOSING (4:30 - 5:00)

**[SHOW: [video-assets/05-mental-shift.md](video-assets/05-mental-shift.md)]**

> "Here's the mental shift I want you to take away:"
>
> "Stop asking 'what can AI generate for me?' and start asking 'where in my app is the user doing tedious work that a model could shortcut?'"
>
> "Apple Intelligence isn't trying to replace your cloud AI. It's filling a different gap — the small, fast, private tasks that weren't worth an API call before."
>
> "Now they're free. So use them."

**[SHOW: [video-assets/04-requirements.md](video-assets/04-requirements.md)]**

> "Remember: iOS 26 or later. Link to the package in the description."

**[End card: @react-native-ai/apple / repo link]**

---

## VIDEO ASSETS (on-screen graphics)

| File                                                               | When to show                          |
| ------------------------------------------------------------------ | ------------------------------------- |
| [video-assets/01-benefits.md](video-assets/01-benefits.md)         | THE REFRAME - "what it can do"        |
| [video-assets/02-use-cases.md](video-assets/02-use-cases.md)       | THE USE CASES - "all the small stuff" |
| [video-assets/03-not-for.md](video-assets/03-not-for.md)           | THE REFRAME - before benefits         |
| [video-assets/04-requirements.md](video-assets/04-requirements.md) | CLOSING - requirements reminder       |
| [video-assets/05-mental-shift.md](video-assets/05-mental-shift.md) | CLOSING - key takeaway                |

---

## NOTES & IDEAS

- Consider showing the home screen briefly with the "Apple Intelligence Ready" badge
- Maybe add quick comparison showing this vs API call (cost, latency, privacy)
- Could show the Zod schema definition briefly to emphasize type safety
- Potential B-roll: typing on phone, form fields auto-filling
- Could mention streaming/chat exists but isn't the focus

---

## REQUIREMENTS MENTIONED

- iOS 26+ (mentioned in intro and closing)
- Package: `@react-native-ai/apple`

---

## OPEN QUESTIONS

1. Do we want any on-screen text/graphics or keep it pure screen recording + voiceover?
2. Should we show the chat demo briefly to acknowledge it exists?
3. Any specific call-to-action at the end? (Star the repo, try it out, etc.)
4. Do we want to show the Zod schema to emphasize type safety?
