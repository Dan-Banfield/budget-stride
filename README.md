<div align="center">
  <h1>Budget Stride</h1>
  <p><strong>Real-time spending accountability from a monocle-wearing horse.</strong></p>
  <p>A React Native mobile app built for the Dundee hackathon that connects to your bank feed and sends instant push notifications judging your purchases against your savings goals.</p>

  <p>
    <img src="https://img.shields.io/badge/Expo-54-000020?style=flat&logo=expo&logoColor=white" alt="Expo 54" />
    <img src="https://img.shields.io/badge/React_Native-0.81-61DAFB?style=flat&logo=react&logoColor=111" alt="React Native 0.81" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Supabase-Auth_%26_DB-3ECF8E?style=flat&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Groq-LLM_API-F55036?style=flat" alt="Groq API" />
    <img src="https://img.shields.io/badge/Express_%2B_Socket.IO-Webhook_Relay-404D59?style=flat" alt="Express and Socket.IO" />
  </p>

  <img src="docs/media/hero-preview.png" alt="Budget Stride mobile UI renders showing onboarding, live push notification roast, and goal selection" width="100%" />
</div>

*UI previews above and below are rendered from the React Native component layouts and colour tokens (`#F5F5DC`, `#E4D5B4`, `#A67B5B`) in this repository.*

## Why we built Budget Stride

Most budgeting apps tell you that you overspent at the end of the month, when the money is already gone. By the time a pie chart shows how much went to takeaways and pub tabs, the habit has already stuck.

Budget Stride was built for the Dundee hackathon to close that gap for university students and anyone working toward a savings goal. Instead of waiting for a monthly summary, the app connects to a bank webhook and reacts to each purchase as it happens. A named horse advisor sends a short push notification straight to your lock screen: supportive on groceries or rent, and pointedly critical when you tap your card on impulse buys.

We built the onboarding flow, Supabase data layer, Groq personalisation pipeline, and Starling Bank webhook relay over the hackathon weekend. The main post-onboarding tabs (`Budget`, `Spending`, `Recap`, `Account`) are wired in the tab navigator shell, with `app/(tabs)/budgets.tsx` left as a placeholder screen for future work.

## From first tap to live roast

### 1. Setting up your horse advisor

<img src="docs/media/onboarding-flow.png" alt="Budget Stride adaptive onboarding flow showing horse naming, age stepper, and lifestyle check-in" width="100%" />

New users start with a 22-question onboarding quiz rendered through `app/index.tsx`. You pick a username and password, name your monocle-wearing horse advisor, and answer questions about your income, housing, safety net, and spending habits.

The quiz adapts as you go. Questions about employers or additional support income only appear if you select an employed or working-student status, and questions about smoking, alcohol, and nights out only appear if you are 18 or older. At the end, you choose how hard the horse should push back: `Gently`, `Honestly`, `Brutally honestly`, or `Rudely`.

### 2. Real-time spending roasts

<img src="docs/media/live-roast-notification.png" alt="Starling Bank webhook payload flowing through Groq to a live Android push notification in Budget Stride" width="100%" />

When a card payment lands, Starling Bank posts the transaction to the Express webhook server, which broadcasts it to connected mobile clients over Socket.IO. The app loads the user's saved financial summary from Supabase and sends the purchase to Groq to generate a single notification capped at 120 characters.

The tone scales with the purchase. Essentials such as groceries, transport, or rent get neutral or encouraging feedback, while a £3 coffee draws a light tease and a £40 bar tab triggers a direct guilt trip delivered through `expo-notifications` on a high-priority Android channel.

## Under the hood

<img src="docs/media/architecture.png" alt="Budget Stride architecture showing Starling Bank webhook, Express Socket.IO relay, Expo app, Supabase, and Groq Cloud API" width="100%" />

1. Two-stage Groq prompt pipeline: On the final onboarding step, `services/generateContext.ts` calls `llama-3.3-70b-versatile` to condense the user's quiz answers into a factual profile under 1,000 characters and stores it in Supabase (`user_context.ai_context`). When a transaction arrives, `api/ai.ts` fetches that profile via `services/fetchUserContext.ts`, appends it to `PUSH_NOTIFICATION_PROMPT` in `constants/ai-prompts.ts`, and calls `openai/gpt-oss-120b` to produce a roast within 120 characters.
2. Starling Bank webhook relay: `backend/server.js` runs an Express 5 and Socket.IO server on port 3000. Incoming Starling payloads hit `POST /feed-item` and are immediately emitted to connected React Native clients on the `new-transaction` event.
3. Username-based Supabase authentication and hooks: `hooks/useAuth.ts` lets users sign up with a plain username (up to 16 characters, no spaces) by mapping it to `${username}@budgetstride.com` under the hood, with sessions persisted through `@react-native-async-storage/async-storage` in `lib/supabase.ts`. Dedicated hooks (`useBudget.ts`, `useSpending.ts`, `useHorseProfile.ts`, `useCategories.ts`, `useProfile.ts`) wrap CRUD calls against the `initialisation`, `user_context`, `new_budget`, `spending_instance`, `categories`, and `horse_personalities` tables.
4. Declarative conditional quiz engine: `services/onboarding-quiz.ts` defines every step as typed data with optional `shouldAsk(answers)` predicates and dynamic label functions. `components/ui/onboarding/question-renderer.tsx` dispatches each step to its matching native input (`onboarding-textbox.tsx`, `onboarding-password.tsx`, `onboarding-age.tsx`, `onboarding-boolean.tsx`, `onboarding-select.tsx`, or `onboarding-value.tsx`) inside a shared `OnboardingLayout`.

## Quick start

Budget Stride targets Android (emulator or Expo Go). Do not use the web build. For an emulator, Android Studio with a Pixel 8 running Android 15.0 is recommended.

### 1. Mobile app (Expo)

```bash
npm install
npx expo start --localhost
```

Press `a` in the terminal to launch on a linked Android emulator, or scan the QR code with Expo Go on an Android device.

### 2. Webhook relay backend

```bash
cd backend
npm install
node server.js
```

The relay listens on `http://localhost:3000` and accepts Starling Bank payloads at `POST /feed-item`.

### Available scripts

| Command | Directory | Purpose |
| --- | --- | --- |
| `npm start` | root | Start the Expo development server |
| `npm run android` | root | Start Expo and open on Android |
| `npm run ios` | root | Start Expo and open on iOS |
| `npm run lint` | root | Run `expo lint` |
| `node server.js` | `backend/` | Start the Express and Socket.IO webhook relay on port 3000 |

## Environment variables

Create a `.env` file in the repository root with the following Expo public keys:

| Variable | Used in | Description |
| --- | --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | `lib/supabase.ts` | Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | `lib/supabase.ts` | Supabase anonymous public key |
| `EXPO_PUBLIC_GROQ_API_KEY` | `api/ai.ts`, `services/generateContext.ts` | Groq Cloud API key for context summaries and push notifications |

## Project structure

```text
budget-stride/
├── api/
│   └── ai.ts                       # Groq chat completion call for transaction roasts
├── app/
│   ├── _layout.tsx                 # Root Expo Router stack and foreground notification handler
│   ├── index.tsx                   # Adaptive onboarding screen and signup flow
│   └── (tabs)/
│       ├── _layouts.tsx            # 4-tab bottom navigator (Budget, Spending, Recap, Account)
│       └── budgets.tsx             # Placeholder Budgets tab screen
├── assets/images/
│   └── horse-standard.png          # Monocle-wearing horse mascot
├── backend/
│   └── server.js                   # Express 5 + Socket.IO Starling webhook relay
├── components/ui/onboarding/       # Shared onboarding layout and typed input components
├── constants/
│   ├── ai-prompts.ts               # System prompt for 120-character transaction notifications
│   └── theme.ts                    # Light/dark theme tokens and platform fonts
├── docs/media/                     # Rendered UI previews and architecture diagram
├── hooks/                          # Supabase hooks (auth, budgets, spending, horse profile)
├── lib/
│   └── supabase.ts                 # Supabase client with AsyncStorage session persistence
└── services/
    ├── NotificationService.ts      # Android MAX-importance channel and local notification helper
    ├── fetchUserContext.ts         # Reads saved AI context from Supabase
    ├── generateContext.ts          # Summarises onboarding answers via Groq into Supabase
    ├── onboarding-quiz.ts          # 22-step conditional onboarding quiz definition
    └── onboarding.types.ts         # TypeScript types for onboarding answers
```

## Contributors

Built for the Dundee hackathon by:

- [Dan Banfield](https://github.com/Dan-Banfield)
- [Harry Tennant](https://github.com/Harryt3nn)
- [Ben H](https://github.com/b3n-hash)
