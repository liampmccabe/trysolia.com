export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  readTime: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "introducing-solia",
    title: "I Built a Fitness App in 7 Days Using AI",
    description:
      "I was using ChatGPT as my fitness coach, but it kept forgetting everything. So I built an app that remembers your entire health journey.",
    date: "2025-01-15",
    author: "Liam McCabe",
    readTime: "4 min read",
    content: `
I was using ChatGPT as my fitness coach. Every morning, I'd paste my weight, yesterday's meals, my workout, and ask for advice. It worked surprisingly well - personalized recommendations, macro calculations, motivation when I needed it.

Then I realized the problem: ChatGPT forgets everything.

![Solia Dashboard showing nutrition tracking and AI insights](placeholder-dashboard)

## The Memory Problem

Every conversation started from scratch. I'd have to re-explain my goals, my dietary restrictions, my workout history. "I'm trying to lose 10kg while building muscle. I do strength training 3x/week. I'm vegetarian. My TDEE is around 2400 calories..."

Copy. Paste. Every. Single. Day.

I wanted an AI coach that actually remembered me. One that knew I'd been crushing my protein goals this week. That I skipped leg day on Tuesday. That my weight had plateaued for 2 weeks.

So I built one.

## 7 Days, One App

Using Claude as my coding partner and Cursor as my IDE, I built Solia in 7 days. Not a prototype - a full app with:

- **AI Food Analysis**: Snap a photo, get instant nutrition breakdown
- **Workout Tracking**: 9 exercise types with Apple Watch companion
- **Health Dashboard**: Weight, body composition, blood pressure, sleep, menstrual cycle
- **15 Fitness Goals**: From weight loss to heart health
- **AI Coaching**: Personalized insights based on your actual data

The key difference? It remembers everything. Every meal. Every workout. Every weigh-in. When the AI gives you advice, it's based on weeks or months of your real data, not a context window you have to manually fill.

![AI Food Analysis - snap a photo and get instant nutrition breakdown](placeholder-food-analysis)

## Replacing Multiple Apps

I used to juggle MyFitnessPal for food, Strong for workouts, and Apple Health for everything else. Now it's all in one place, with AI that actually understands the connections between your nutrition, training, and progress.

![Apple Watch workout tracking with real-time metrics](placeholder-apple-watch)

## Built for Privacy

All your health data stays on your device and syncs through your personal iCloud account. I literally can't see your health information - and that's by design.

## Try It Free

The core features are completely free. Premium unlocks AI-powered features like food photo analysis, recipe generation, and smart coaching at $9.99/month.

If you've ever wished ChatGPT could remember your fitness journey, this is the app I built for both of us.
    `,
  },
  {
    slug: "ai-calorie-tracking",
    title: "How AI Makes Calorie Tracking Effortless",
    description:
      "Why I stopped using MyFitnessPal and built an AI-powered alternative that takes 5 seconds instead of 5 minutes.",
    date: "2025-01-10",
    author: "Liam McCabe",
    readTime: "4 min read",
    content: `
I've been tracking calories on and off for years. MyFitnessPal, Lose It, Cronometer - I've tried them all. And I always quit within a few weeks.

The reason? Traditional calorie tracking is a part-time job.

![Side-by-side comparison of traditional food logging vs AI photo analysis](placeholder-comparison)

## The Problem I Kept Running Into

Every meal became a research project:

1. Search through thousands of food entries
2. Find the right brand and variation (is this Tesco hummus or Sabra hummus?)
3. Guess portion sizes (what even is "1 serving"?)
4. Manually enter everything
5. Repeat 3-5 times per day, every day

By the time I finished logging lunch, my food was cold and my motivation was gone.

## What ChatGPT Got Right (and Wrong)

When I started using ChatGPT as a nutrition coach, I'd describe my meals and it would estimate the macros. "Had a chicken salad with olive oil dressing" → instant breakdown.

But ChatGPT has no memory. Every conversation started fresh. And I couldn't just show it a photo.

## Building the Solution

So I built Solia with AI food analysis at its core. Now tracking looks like this:

1. Take a photo
2. Review the AI's estimate
3. Done

That's it. 5 seconds instead of 5 minutes.

![AI analyzing a meal photo and detecting multiple food items](placeholder-ai-detection)

## The Technology

Modern vision models can identify multiple foods in a single image, estimate portions from visual cues, and even recognize branded products and restaurant meals.

Is it perfect? No. But here's the thing - it doesn't need to be.

## Why 80% Accuracy Beats 100%

Controversial take: perfect accuracy matters less than consistency.

If you track every meal at 80% accuracy, you'll see better results than someone who tracks perfectly for two weeks and quits.

AI food analysis is good enough. More importantly, it's sustainable. When logging takes 5 seconds, you actually do it.

## The Missing Piece: Memory

The other apps have AI food recognition now. But Solia does something they don't - it remembers everything.

Every meal you log feeds into AI coaching that understands your patterns. "You've been under on protein the last 3 days" or "Your calorie average is trending up this week."

It's like having a nutritionist who's reviewed your entire food diary before giving advice.

![AI coaching insights based on your nutrition patterns](placeholder-ai-coaching)

## Try It Free

The basic tracking is completely free. AI food analysis and coaching is part of Premium at $9.99/month.

If you've quit calorie tracking before, give this a shot. It might actually stick this time.
    `,
  },
  {
    slug: "building-solia",
    title: "From ChatGPT to App Store in 7 Days",
    description:
      "How I used Claude and Cursor to build a complete iOS fitness app in one week. A technical deep-dive for indie hackers.",
    date: "2025-01-05",
    author: "Liam McCabe",
    readTime: "6 min read",
    content: `
Seven days. That's how long it took to go from "I should build this" to "Available on the App Store."

Here's exactly how I did it.

![The complete Solia running on iPhone and Apple Watch](placeholder-devices)

## Day 1-2: Core Data Model & Basic UI

I started with the foundation: SwiftUI views and SwiftData models for food entries, workouts, and user profiles.

The tech stack:
- **SwiftUI**: Apple's declarative UI framework
- **SwiftData**: Local persistence (it's like Core Data but actually pleasant to use)
- **CloudKit**: iCloud sync without running servers
- **HealthKit**: Apple Health integration

Claude was my pair programmer throughout. I'd describe what I wanted, it would write the code, I'd refine and integrate. Cursor's inline AI made this seamless.

## Day 3: AI Food Analysis

This was the core feature - take a photo, get nutrition info.

I integrated OpenAI's GPT-4 Vision API. Send the image, get structured JSON back with calories, protein, carbs, fat. Added a quick correction UI for when the AI gets it wrong (it happens, but less often than you'd think).

![AI food analysis showing detected items and nutrition breakdown](placeholder-food-detection)

## Day 4: Health Dashboard & Goals

Built out the health tracking: weight, body composition, blood pressure, sleep metrics, menstrual cycle tracking. All syncing with Apple Health where applicable.

Added the 15 fitness goals with automatic calorie/macro calculations. Pick "Lose Weight" and your activity level, it figures out your targets.

## Day 5: Apple Watch App

This was harder than I expected. The Watch has strict memory limits and users expect instant response.

Built a standalone workout companion with:
- 9 workout types
- Real-time metrics (heart rate, pace, distance)
- GPS route tracking
- Voice coaching
- Automatic split detection

Had to optimize aggressively for battery life while keeping everything responsive.

![Apple Watch app showing workout tracking with heart rate and pace](placeholder-watch-workout)

## Day 6: AI Coaching & Polish

Integrated the AI coaching that ties everything together. It looks at your food log, workout history, weight trends, and gives personalized insights.

This is where "memory" matters. The AI knows you've been consistent with protein this week, or that your weight loss has plateaued, or that you skipped workouts after bad sleep nights.

Spent the rest of the day on polish - animations, haptics, edge cases.

## Day 7: App Store Submission

Screenshots, descriptions, privacy labels, TestFlight, review submission.

Got approved on the first try (honestly surprised by that).

![Solia on the App Store](placeholder-app-store)

## What Made This Possible

Three things:

1. **AI-assisted coding**: Claude wrote probably 70% of the code. I directed, reviewed, and integrated. Cursor made the workflow seamless.

2. **Native iOS focus**: SwiftUI + SwiftData + CloudKit is an incredibly productive stack. No backend to build or maintain.

3. **Scope discipline**: I shipped the core features, not every feature I could imagine. Perfect is the enemy of shipped.

## Lessons for Indie Hackers

1. **Use AI tools**: Seriously. Claude + Cursor changed what's possible for a solo developer.

2. **Pick the right stack**: Native iOS meant I could leverage Apple's entire ecosystem. The Watch app would have been impossible with cross-platform tools.

3. **Ship fast, iterate later**: The app I shipped on Day 7 wasn't perfect. But it was good enough to use, and now I can improve it based on real feedback.

4. **Privacy as a feature**: All data stays on-device and syncs through iCloud. Users love this, and I don't have to run servers.

5. **Solve your own problem**: I built this because I wanted it. That made every decision easier.

## Try It

Solia is free on the App Store. Premium unlocks AI features at $9.99/month.

If you're an indie hacker thinking about building something, just start. The tools have never been better.
    `,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
