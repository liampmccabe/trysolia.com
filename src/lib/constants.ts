export const APP_NAME = "Solia";
export const APP_TAGLINE = "The all-in-one health app, powered by AI";
export const APP_SUBTITLE = "Personalised insights across fitness, nutrition, and wellness. Track everything, understand everything.";
export const APP_STORE_URL = "#"; // Replace with actual App Store URL

export const FEATURES = [
  // === TOP FEATURES (shown prominently) ===
  {
    id: "ai-memory",
    title: "AI That Actually Remembers",
    description:
      "Your AI coach knows your entire journey - every meal, workout, and weigh-in. Get insights based on weeks of real data, not a blank conversation.",
    icon: "sparkles",
    isPremium: true,
  },
  {
    id: "ghost-racing",
    title: "Ghost Racing",
    description:
      "Race against your past self in real-time. Compete against your PR, last run, or average pace with live time differentials and motivational cues on your Apple Watch.",
    icon: "ghost",
    isPremium: false,
    isNew: true,
  },
  {
    id: "optimal-run-window",
    title: "Optimal Run Window",
    description:
      "AI-powered environmental scoring analyzes temperature, humidity, UV index, air quality, and wind to find the perfect time to run. 24-hour forecast with hour-by-hour scores.",
    icon: "sun",
    isPremium: false,
    isNew: true,
  },
  {
    id: "fatigue-detection",
    title: "Real-Time Fatigue Detection",
    description:
      "Monitors your running form metrics in real-time - cadence, ground contact, vertical oscillation. Get alerts when fatigue sets in before it leads to injury.",
    icon: "bolt",
    isPremium: false,
    isNew: true,
  },
  {
    id: "ai-meal-planning",
    title: "AI Meal Planning",
    description:
      "Generate complete weekly meal plans tailored to your goals and dietary preferences. Or photograph your groceries and let AI build a meal plan from what you have.",
    icon: "calendar",
    isPremium: true,
    isNew: true,
  },
  {
    id: "readiness",
    title: "Daily Readiness Score",
    description:
      "Know when to push hard and when to recover. Your personalized readiness score combines HRV, sleep, resting heart rate, and training load.",
    icon: "heart",
    isPremium: false,
  },
  {
    id: "race-predictions",
    title: "Race Time Predictions",
    description:
      "Get accurate predictions for 5K, 10K, half marathon, and marathon based on your recent performance using proven algorithms like Riegel and VDOT.",
    icon: "trophy",
    isPremium: false,
  },
  {
    id: "intervals",
    title: "Interval Workout Builder",
    description:
      "Pre-built interval sessions including 4x400m, 8x200m, tempo runs, pyramids, and Tabata. Audio and haptic cues guide you through every segment.",
    icon: "timer",
    isPremium: false,
  },
  {
    id: "workout-plans",
    title: "Workout Plans & Programs",
    description:
      "Follow pre-built programs or create custom plans. AI generates personalized workouts based on your goals, equipment, and fitness level.",
    icon: "clipboard",
    isPremium: false,
  },

  // === NUTRITION FEATURES ===
  {
    id: "nutrition",
    title: "AI Food Analysis",
    description:
      "Snap a photo, get instant nutrition. Barcode scanning, voice logging, and a verified database. Track macros, micros, and more.",
    icon: "utensils",
    isPremium: true,
  },
  {
    id: "barcode-scanner",
    title: "Barcode Scanner",
    description:
      "Instantly log packaged foods by scanning barcodes. Connected to a database of millions of products with accurate nutrition data.",
    icon: "barcode",
    isPremium: false,
  },
  {
    id: "recipes",
    title: "AI Recipe Generation",
    description:
      "Describe what you want or photograph your ingredients. AI creates personalized recipes matching your nutritional goals.",
    icon: "chef",
    isPremium: true,
  },

  // === HEALTH TRACKING ===
  {
    id: "cycle-tracking",
    title: "Menstrual Cycle Tracking",
    description:
      "Track your cycle with phase predictions, flow logging, and symptom tracking. Understand how your cycle affects training and recovery.",
    icon: "cycle",
    isPremium: false,
  },
  {
    id: "hydration",
    title: "Hydration Tracking",
    description:
      "Log water, coffee, tea, sports drinks, and more. Set daily goals and get smart reminders to stay hydrated throughout the day.",
    icon: "droplet",
    isPremium: false,
  },
  {
    id: "blood-pressure",
    title: "Blood Pressure Monitoring",
    description:
      "Track systolic and diastolic readings with automatic AHA guideline categorization. See trends and share reports with your doctor.",
    icon: "pulse",
    isPremium: false,
  },
  {
    id: "supplements",
    title: "Supplement Tracking",
    description:
      "Manage your supplement stack and log daily intake. Track vitamins, minerals, protein, creatine, and any custom supplements.",
    icon: "pill",
    isPremium: false,
  },
  {
    id: "body-composition",
    title: "Body Composition Analysis",
    description:
      "Track weight, body fat, lean mass, and BMI. See estimated muscle status and understand if you're losing fat or muscle.",
    icon: "body",
    isPremium: false,
  },
  {
    id: "cardio-fitness",
    title: "Cardio Fitness Level",
    description:
      "VO2 max tracking with age and gender-adjusted categories. See how your cardiovascular fitness compares and track improvements over time.",
    icon: "lungs",
    isPremium: false,
  },

  // === RUNNING & TRAINING ===
  {
    id: "segments",
    title: "Segment PRs & Detection",
    description:
      "Automatic segment detection recognizes your common routes and tracks personal records. Beat your best time on every hill, trail, or neighborhood loop.",
    icon: "map",
    isPremium: false,
  },
  {
    id: "live-beacon",
    title: "Live Safety Beacon",
    description:
      "Share your live location with trusted contacts during runs. They can track your progress in real-time for added safety on solo adventures.",
    icon: "location",
    isPremium: false,
  },
  {
    id: "running-form",
    title: "Running Form Metrics",
    description:
      "Track cadence, stride length, ground contact time, vertical oscillation, and running power from Apple Watch sensors. See quality assessments for each metric.",
    icon: "running",
    isPremium: false,
  },
  {
    id: "training-load",
    title: "Training Load & Recovery",
    description:
      "Track your acute vs chronic training load ratio. Avoid overtraining and injuries with science-based load management and recovery recommendations.",
    icon: "chart",
    isPremium: false,
  },
  {
    id: "exercise-library",
    title: "Exercise Library",
    description:
      "Searchable database of exercises organized by muscle group and equipment. Build custom workouts with proper form guidance.",
    icon: "dumbbell",
    isPremium: false,
  },

  // === AI & COACHING ===
  {
    id: "daily-checkins",
    title: "Daily Check-ins & Insights",
    description:
      "Start each day with personalized AI briefings. Get training recommendations, nutrition tips, and motivation based on your readiness and goals.",
    icon: "sunrise",
    isPremium: true,
  },
  {
    id: "weekly-summaries",
    title: "Weekly Summaries",
    description:
      "Every Sunday, receive a comprehensive review of your week. See what worked, what didn't, and get AI-powered recommendations for the week ahead.",
    icon: "report",
    isPremium: true,
  },

  // === SOCIAL & SHARING ===
  {
    id: "progress-cards",
    title: "Shareable Progress Cards",
    description:
      "Celebrate milestones with beautiful, social-ready graphics. Share weight loss achievements, workout streaks, and weekly wins.",
    icon: "share",
    isPremium: false,
  },
  {
    id: "social-sharing",
    title: "Share with Friends",
    description:
      "Connect with friends and share workouts, recipes, and meal plans. Stay accountable together and celebrate each other's progress.",
    icon: "users",
    isPremium: false,
  },

  // === GOALS & DASHBOARD ===
  {
    id: "fitness-goals",
    title: "15 Fitness Goals",
    description:
      "Choose from weight loss, muscle building, endurance, body recomposition, heart health, and more. Your entire experience adapts to your goal.",
    icon: "flag",
    isPremium: false,
  },
  {
    id: "health",
    title: "Complete Health Dashboard",
    description:
      "Weight, body composition, blood pressure, sleep, menstrual cycle, hydration - all in one place. See trends and correlations across all your health data.",
    icon: "target",
    isPremium: false,
  },
  {
    id: "widgets",
    title: "Home Screen Widgets",
    description:
      "Glanceable widgets for calories, macros, water intake, and daily scores. Stay on track without even opening the app.",
    icon: "squares",
    isPremium: false,
  },

  // === PLATFORM ===
  {
    id: "apple",
    title: "Apple Watch First Design",
    description:
      "Distance-prominent display, pre-run goal setting, interval guidance, ghost race overlay, and fatigue alerts with haptics. Your AI coach on your wrist.",
    icon: "watch",
    isPremium: false,
  },
  {
    id: "privacy",
    title: "Your Data Stays Yours",
    description:
      "All health data stored on your device and synced via your iCloud. We literally can't see your information - by design.",
    icon: "shield",
    isPremium: false,
  },
] as const;

export const PRICING = {
  free: {
    name: "Free",
    price: "$0",
    period: "forever",
    features: [
      // Running & Training
      "Ghost Racing (race your past self)",
      "Optimal Run Window scoring",
      "Real-time Fatigue Detection",
      "Race Time Predictions",
      "Interval Workouts",
      "Segment PRs & Detection",
      "Running Form Metrics",
      "Training Load tracking",
      "Exercise Library",
      // Health Tracking
      "Daily Readiness Score",
      "Menstrual Cycle Tracking",
      "Hydration Tracking",
      "Blood Pressure Monitoring",
      "Supplement Tracking",
      "Body Composition Analysis",
      "Cardio Fitness Level",
      // Nutrition
      "Barcode food scanning",
      "Manual food logging",
      // Social & Safety
      "Live Safety Beacon",
      "Share with Friends",
      "Progress Cards",
      // Platform
      "Apple Watch companion",
      "Home Screen Widgets",
      "15 Fitness Goals",
      "Health dashboard & trends",
      "All data stays on-device",
    ],
  },
  premium: {
    name: "Premium",
    monthlyPrice: "$9.99",
    yearlyPrice: "$79.99",
    yearlySavings: "Save 33%",
    trialDays: 7,
    features: [
      "Everything in Free",
      "AI Food Analysis (snap a photo)",
      "AI Coach with full memory",
      "Daily check-ins & insights",
      "Weekly summaries",
      "AI Recipe Generation",
      "AI Meal Planning",
      "Grocery-to-Meal Plan (photo groceries)",
    ],
  },
} as const;

export const FITNESS_GOALS = [
  "Lose Weight",
  "Gain Weight",
  "Build Muscle",
  "Body Recomposition",
  "Improve Endurance",
  "Build Strength",
  "Better Sleep",
  "Heart Health",
  "Improve Energy",
  "Eat Healthier",
  "Stay Active",
  "Build Habits",
  "Train for Event",
  "Reduce Body Fat",
  "Maintain Weight",
] as const;

export const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Blog", href: "/blog" },
] as const;

export const FOOTER_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
] as const;
