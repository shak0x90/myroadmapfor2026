import { useEffect, useState } from "react";

const PHASES = [
  {
    id: 1,
    title: "Kotlin Mastery + DSA Foundations",
    months: "Months 1–2",
    color: "#F59E0B",
    emoji: "⚡",
    desc: "Stop being a tutorial dev. Build your fundamentals so deep they become instinct.",
    weeks: [
      {
        n: 1,
        title: "Advanced Kotlin — No AI This Week",
        noAI: true,
        days: [
          "Write 10 real examples using all 5 scope functions (let, run, with, apply, also). Understand when each is correct.",
          "Master extension functions. Add 5 meaningful extensions to String, List, and Context. Write them from memory.",
          "Generics deep dive. Build a generic Result<T, E> wrapper. Understand variance: in/out keywords.",
          "Sealed classes + exhaustive when. Model a network state: Loading, Success, Error, Empty. No nullable hacks.",
          "Coroutines intro: write 3 suspend functions. Understand what 'suspending' actually means at the thread level.",
        ],
        weekend:
          "📝 Blog post: '5 Kotlin features I wish I learned earlier' — publish on Hashnode or Dev.to",
      },
      {
        n: 2,
        title: "DSA: Arrays & Strings + Big O",
        noAI: true,
        days: [
          "Theory only today. Big O notation — memorize O(1), O(n), O(n²), O(log n). Write examples of each.",
          "Solve: Two Sum (Easy) + Best Time to Buy/Sell Stock (Easy). Write solutions yourself, no hints.",
          "Solve: Valid Anagram + Contains Duplicate. O(n) solutions only. No O(n²) allowed.",
          "Solve: Longest Substring Without Repeating Characters (Medium). Learn sliding window pattern.",
          "Solve: Product of Array Except Self (Medium). No division. Think carefully before coding.",
        ],
        weekend:
          "📌 Push all DSA solutions to GitHub. Update your README with what you've learned this week.",
      },
      {
        n: 3,
        title: "DSA: HashMaps, Sets & Two Pointers",
        noAI: true,
        days: [
          "Deep dive Kotlin Maps and Sets internals. Understand bucket hashing. Implement a HashMap from scratch.",
          "Solve: Group Anagrams (Medium) + Top K Frequent Elements (Medium).",
          "Two pointers technique. Solve: Valid Palindrome + Two Sum II (sorted array).",
          "Solve: 3Sum (Medium). This one is genuinely hard. Spend the full session. Don't look up solutions.",
          "Solve: Container With Most Water (Medium). Why does two pointers beat brute force here?",
        ],
        weekend:
          "💼 LinkedIn post: 'Why HashMaps are the most powerful data structure for Android devs' — with Kotlin examples",
      },
      {
        n: 4,
        title: "DSA: Stacks, Queues & Sliding Window",
        noAI: true,
        days: [
          "Implement Stack and Queue from scratch in Kotlin using arrays only. No stdlib collections.",
          "Solve: Valid Parentheses (Easy) + Min Stack (Medium) using your own Stack implementation.",
          "Sliding window deep dive. Solve: Maximum Average Subarray I + Minimum Size Subarray Sum.",
          "Solve: Longest Repeating Character Replacement (Medium). Real difficulty spike. Stay with it.",
          "Review week. Re-solve the hardest problem from each previous week WITHOUT looking at your solutions.",
        ],
        weekend:
          "📂 Push all DSA solutions to GitHub with inline comments explaining your approach and time complexity.",
      },
    ],
  },
  {
    id: 2,
    title: "Android Architecture",
    months: "Months 2–3",
    color: "#60A5FA",
    emoji: "🏗️",
    desc: "Learn to design code, not just write it. This is what separates devs from engineers.",
    weeks: [
      {
        n: 5,
        title: "SOLID Principles + Clean Code",
        days: [
          "Single Responsibility: Find 3 classes in your existing app that do too much. Write down the violations.",
          "Refactor those 3 classes. Each class should have ONE reason to change. Compare before and after.",
          "Open/Closed + Liskov Substitution. Write concrete Kotlin examples. Violations first, then fix them.",
          "Interface Segregation + Dependency Inversion. Refactor one real piece of your codebase end-to-end.",
          "Clean Code day: rename 10 bad variable/function names. Every function under 20 lines. No comments needed.",
        ],
        weekend:
          "📝 Blog: 'I refactored my Android app with SOLID — before and after code comparison'",
      },
      {
        n: 6,
        title: "Dependency Injection with Hilt",
        days: [
          "Manual DI first. Build a feature with manual constructor injection. Feel the pain before the solution.",
          "Add Hilt to a fresh project. @HiltAndroidApp, @Inject, @HiltViewModel. Understand each annotation.",
          "Create @Module + @Provides for your Retrofit and Room instances. Understand the component hierarchy.",
          "Scopes: @Singleton vs @ActivityScoped vs @ViewModelScoped. Build examples of each. Know when to use them.",
          "Test a Hilt ViewModel. Mock the Repository. See firsthand why DI makes testing trivially easy.",
        ],
        weekend:
          "💼 Post: 'How Hilt changed how I think about code — with real Android examples'",
      },
      {
        n: 7,
        title: "MVVM + MVI + StateFlow Deep Dive",
        days: [
          "Move ALL logic out of one Activity into a ViewModel. The Activity should only observe and dispatch.",
          "Replace all LiveData with StateFlow. Understand cold vs hot streams at the conceptual level.",
          "SharedFlow for one-time events: navigation, toasts, errors. Handle this properly — no event wrappers.",
          "MVI introduction. Build one screen: Intent → Reducer → State → UI. Strict unidirectional flow.",
          "Compare your MVVM and MVI screens. Write down tradeoffs in a doc. This thinking makes you senior.",
        ],
        weekend:
          "📊 Create a data flow diagram of your app's architecture. Post it on LinkedIn with explanation.",
      },
      {
        n: 8,
        title: "Repository Pattern + Offline-First",
        days: [
          "Build a Repository interface. ViewModel only knows the interface — not whether data is local or remote.",
          "Room: proper entities, DAOs, TypeConverters, and database migrations. No @Database annotation magic.",
          "Retrofit with OkHttp: logging interceptor, auth interceptor, timeout config. Build each from scratch.",
          "Offline-first: cache API responses in Room. Return cached data immediately, fetch fresh data in background.",
          "Error handling end-to-end: network error → Repository → ViewModel → UI using sealed classes.",
        ],
        weekend:
          "📂 Push a Clean Architecture template to GitHub. Write a README explaining every layer and why it exists.",
      },
    ],
  },
  {
    id: 3,
    title: "Jetpack Compose + Testing",
    months: "Months 3–4",
    color: "#34D399",
    emoji: "🧪",
    desc: "Compose is the present. Testing is what proves you're senior. Both are non-negotiable.",
    weeks: [
      {
        n: 9,
        title: "Jetpack Compose Fundamentals",
        days: [
          "Read the Compose mental model docs. Understand: composables are functions, not objects. Think different.",
          "Build a Login screen: Column, Row, Box, Modifier. No XML. No looking at previous XML for reference.",
          "Build a dashboard with LazyColumn. Understand item keys and why they prevent unnecessary recompositions.",
          "Build 3 reusable components: AppButton, AppCard, AppTextField. They should work anywhere in the app.",
          "Navigation with NavController. 3 screens, typed args, back stack management, deep links.",
        ],
        weekend:
          "📝 Post: 'XML vs Compose — my honest first-week experience' (be specific, not generic)",
      },
      {
        n: 10,
        title: "Compose State + Performance",
        days: [
          "remember vs rememberSaveable. Build examples where state does and doesn't survive recomposition.",
          "derivedStateOf: when to use it. Benchmark recompositions with and without it using Layout Inspector.",
          "State hoisting. Refactor a stateful composable into a stateless one. Understand the pattern deeply.",
          "LaunchedEffect, SideEffect, DisposableEffect. Build a real example of each. Know which to use when.",
          "Profile your Compose UI. Find composables that recompose unnecessarily. Fix at least 2 of them.",
        ],
        weekend:
          "📝 Write: 'What recomposition actually is and the 3 mistakes I was making'",
      },
      {
        n: 11,
        title: "Unit + Integration Testing",
        days: [
          "JUnit4 + Coroutines test setup. Write 5 ViewModel tests. Test state changes, not implementation details.",
          "Turbine: test every StateFlow emission in one of your ViewModels. Simulate errors too.",
          "MockK: mock your Repository. Test ViewModel behavior for success, loading, and error states.",
          "Compose UI testing. Write tests for your Login screen using semantics. Accessibility + tests together.",
          "Aim for 70%+ coverage on ViewModel and Repository layers. Fix any code that's untestable by design.",
        ],
        weekend:
          "💼 Post a screenshot of your green test suite. Caption: 'Started taking testing seriously — here's what changed'",
      },
      {
        n: 12,
        title: "Performance + Android Profiler",
        days: [
          "Android Profiler deep dive. Profile CPU, Memory, and Network in one of your existing apps.",
          "Find a memory leak using Profiler + LeakCanary. Document what caused it and how you fixed it.",
          "App startup optimization. Measure cold start. Remove everything blocking from Application.onCreate().",
          "Lazy loading with Coil. Stable keys in LazyColumn. DiffUtil correctly implemented. Measure the difference.",
          "ANR prevention. Find every place you do heavy work on the main thread. Move it off. Verify with Profiler.",
        ],
        weekend:
          "📝 Write: 'I profiled my app and found 3 critical issues I didn't know existed'",
      },
    ],
  },
  {
    id: 4,
    title: "System Thinking + SQL",
    months: "Months 5–6",
    color: "#A78BFA",
    emoji: "🧠",
    desc: "Engineers understand the systems their apps live inside. This is where you level up mentally.",
    weeks: [
      {
        n: 13,
        title: "HTTP + Networking Deep Dive",
        days: [
          "HTTP from scratch. Methods, headers, status codes, request lifecycle. Write this from memory by end of day.",
          "Auth deep dive: Basic → API keys → OAuth 2.0 → JWT. Draw the full OAuth flow on paper.",
          "OkHttp interceptors. Build a logging interceptor + retry interceptor + auth token injector from scratch.",
          "Network error handling. Retry with exponential backoff. Timeout strategies. Handle no-internet gracefully.",
          "Read GitHub API and Stripe API docs. Understand what a well-designed REST API looks like.",
        ],
        weekend:
          "📊 Draw a full sequence diagram of your app's authentication flow. Post with explanation.",
      },
      {
        n: 14,
        title: "SQL + Database Design",
        days: [
          "SQL foundations. Install PostgreSQL locally. SELECT, WHERE, JOIN, GROUP BY — write 20 queries.",
          "Advanced SQL: window functions (ROW_NUMBER, RANK, LAG), CTEs, subqueries. These appear in interviews.",
          "Indexes: understand why they exist, B-tree vs hash, when they hurt performance, how EXPLAIN works.",
          "Room advanced: complex queries, @Relation for one-to-many, proper database migration with ALTER TABLE.",
          "Database design exercise: schema for a Twitter-like app. Think about normalization vs denormalization.",
        ],
        weekend:
          "💼 Share a complex SQL query you wrote this week with explanation. Most devs avoid SQL — stand out.",
      },
      {
        n: 15,
        title: "System Design Fundamentals",
        days: [
          "CAP theorem, eventual consistency, why distributed systems are hard. Read, then explain it to yourself out loud.",
          "Design a URL shortener on paper. Schema, API, hashing strategy, redirect flow, scale to 1B URLs.",
          "Design a chat app (WhatsApp). Messages, delivery receipts, online presence, push notifications.",
          "Caching strategies. Redis, CDN, client-side cache. When each is appropriate and when caching hurts.",
          "Design a social media feed. Fanout on write vs read. How do you handle accounts with 10M followers?",
        ],
        weekend:
          "📊 Post one system design diagram on LinkedIn. 'Here's how I'd design X' posts get massive traction.",
      },
      {
        n: 16,
        title: "Git Mastery + Open Source",
        days: [
          "Advanced Git: interactive rebase, cherry-pick, reflog. Fix the messy commit history in one of your repos.",
          "Branching strategies. Gitflow vs trunk-based. Write a proper, meaningful commit message for every commit today.",
          "Find an Android OSS project you use (Retrofit, Coil, Timber). Read its source code for 2 hours straight.",
          "Find a 'good first issue' on GitHub. Read the codebase. Understand enough to attempt a fix.",
          "Write your own PR description template. Define your personal contribution standards.",
        ],
        weekend:
          "🌟 Submit your first open source contribution. Documentation fix, bug fix, anything. One merged PR matters.",
      },
    ],
  },
  {
    id: 5,
    title: "Backend with Kotlin",
    months: "Months 6–7",
    color: "#FB923C",
    emoji: "⚙️",
    desc: "Stop being afraid of the backend. You already know Kotlin. This is closer than you think.",
    weeks: [
      {
        n: 17,
        title: "Ktor Fundamentals",
        days: [
          "Ktor project setup. Understand plugins (routing, serialization, logging). Create your first 3 routes.",
          "Build full CRUD for a 'tasks' API. GET /tasks, POST /tasks, PUT /tasks/{id}, DELETE /tasks/{id}.",
          "Request validation. Reject malformed requests with helpful error messages and correct status codes.",
          "kotlinx.serialization. Request/response data classes. Handle nullable fields and default values properly.",
          "Structured logging for every request: method, path, duration, status. Understand what a log tells you.",
        ],
        weekend:
          "🚀 Deploy to Railway.app. Share the live API URL. Your first real backend is on the internet.",
      },
      {
        n: 18,
        title: "PostgreSQL + JWT Authentication",
        days: [
          "Connect Ktor to PostgreSQL using Exposed. Create your database schema with proper types and constraints.",
          "Exposed DSL: insert, select with filters, update, delete. Write these operations for your tasks API.",
          "JWT auth: generate tokens on login, verify on protected routes, return 401 on invalid tokens.",
          "BCrypt password hashing. Never store plain passwords. Add refresh token flow.",
          "Pagination: cursor-based pagination for your list endpoints. Understand why offset pagination breaks at scale.",
        ],
        weekend:
          "📝 Post: 'As an Android dev, I built my first authenticated backend — what genuinely surprised me'",
      },
      {
        n: 19,
        title: "Docker + CI/CD",
        days: [
          "Docker fundamentals. What is a container vs a VM? Write a Dockerfile for your Ktor app.",
          "Docker Compose. Your app + PostgreSQL running together with one command. No manual setup.",
          "GitHub Actions: CI pipeline that runs your tests on every push to any branch.",
          "CD pipeline: auto-deploy to Railway when tests pass on main branch. Your code ships itself.",
          "Environment variables and secrets. Audit your codebase — remove every hardcoded secret.",
        ],
        weekend:
          "💼 Show your GitHub Actions green badge on LinkedIn. CI/CD is infrastructure most junior devs skip.",
      },
      {
        n: 20,
        title: "Full-Stack Android + Backend Integration",
        days: [
          "Connect your Android app to your real Ktor backend. Delete all mock/hardcoded data.",
          "Auth flow end-to-end: Login → JWT → EncryptedSharedPreferences → inject in every request.",
          "Offline-first with your real backend. Room cache, background sync, conflict resolution strategy.",
          "Error handling across the full stack: 5xx errors → Retrofit → Repository → ViewModel → UI.",
          "Full regression test. Register, login, all CRUD operations, logout. Fix everything broken.",
        ],
        weekend:
          "📂 Push your full-stack project to GitHub with a professional README. This is real portfolio material.",
      },
    ],
  },
  {
    id: 6,
    title: "AI Engineering",
    months: "Months 7–8",
    color: "#F472B6",
    emoji: "🤖",
    desc: "The highest ROI skill in 2025–2026. Add AI that genuinely solves problems, not impresses demos.",
    weeks: [
      {
        n: 21,
        title: "LLM API Integration",
        days: [
          "Read OpenAI and Anthropic API docs fully. Understand: messages array, tokens, temperature, system prompts.",
          "Build a Kotlin HTTP client that calls an LLM API. Simple chat interface in your Android app.",
          "Streaming responses. Show text as it generates. UX difference is massive — implement it properly.",
          "Rate limiting + error handling for AI APIs. Token counting, cost awareness, retry with backoff.",
          "Add a real AI feature to your existing app. Not a chatbot — something that solves a user problem.",
        ],
        weekend:
          "💼 Post: 'I added AI to my Android app — here's the actual code and what I learned'",
      },
      {
        n: 22,
        title: "Prompt Engineering",
        days: [
          "System prompts. Write 5 different system prompts for the same task. Measure output consistency.",
          "Structured output. Prompt the model to return JSON. Parse it reliably in Kotlin with error fallbacks.",
          "Few-shot prompting. Add 3 examples to a prompt. Measure quality difference vs zero-shot.",
          "Chain-of-thought. Make the model reason step by step before answering. See accuracy improvement.",
          "Prompt evaluation. How do you know a prompt is good? Build a basic eval: 20 test cases, score outputs.",
        ],
        weekend:
          "📝 Blog: 'The 4 prompt patterns that actually work — with Android + Kotlin code examples'",
      },
      {
        n: 23,
        title: "RAG + Vector Search",
        days: [
          "Embeddings from scratch. What is a vector? How does cosine similarity measure meaning?",
          "Set up Supabase Vector or Pinecone. Store 20 document chunks as embeddings. Query by similarity.",
          "RAG pipeline: chunk text → embed each chunk → store → retrieve top-k on user query.",
          "Connect RAG to your LLM. User question → find relevant chunks → LLM answers with context injected.",
          "Build complete app: upload PDF → parse → embed → chat with it. End-to-end working demo.",
        ],
        weekend:
          "🎥 Record a 2-minute demo of your RAG app. Post on LinkedIn + YouTube. This gets serious attention.",
      },
      {
        n: 24,
        title: "On-Device AI + Play Store Launch",
        days: [
          "ML Kit overview. Try text recognition, language detection, and translation in a sample project.",
          "Gemini Nano on Android. Run inference completely offline. No API call, no internet, no cost.",
          "MediaPipe. Add one on-device computer vision feature to your app. Pose, face, or object detection.",
          "Polish your best AI-powered app. Production-quality UI, loading states, error states, onboarding.",
          "Submit to Play Store. App icon, screenshots, store description, privacy policy. Do it properly.",
        ],
        weekend:
          "🚀 Share your Play Store link. Post on Hacker News 'Show HN'. This is your most visible moment yet.",
      },
    ],
  },
  {
    id: 7,
    title: "Ship + Get Hired",
    months: "Months 9–10",
    color: "#EF4444",
    emoji: "🚀",
    desc: "Stop learning. Start proving. The goal now is undeniable evidence of your engineering level.",
    weeks: [
      {
        n: 25,
        title: "Build Your Flagship Project",
        days: [
          "Define your flagship: Android + backend + AI, something that genuinely solves a real problem. Write the spec.",
          "Build the core feature. Timebox ruthlessly. Working and deployed beats perfect and local.",
          "Add the AI layer. Make it genuinely useful. Ask: would I actually use this? If no, rethink.",
          "Polish the UI. Animations, loading states, empty states, error states. Make it feel production quality.",
          "Deploy everything. Live backend, Play Store submission, clean GitHub repo with great README.",
        ],
        weekend:
          "🌐 Build your portfolio site. 3 projects, live links, GitHub links, 2-line descriptions each.",
      },
      {
        n: 26,
        title: "System Design Interview Prep",
        days: [
          "Design YouTube/Netflix. Video storage, transcoding pipeline, CDN, recommendation basics.",
          "Design Uber/Lyft. Geolocation indexing, driver matching, real-time location updates.",
          "Design Dropbox/Google Drive. File chunking, deduplication, sync protocol, conflict resolution.",
          "Design Twitter/X. Feed generation (fanout), trending topics, notification system at scale.",
          "Practice explaining designs out loud. Record yourself for 10 minutes. Watch it back.",
        ],
        weekend:
          "📊 Post a system design diagram. Invite comments. Engage with every response.",
      },
      {
        n: 27,
        title: "DSA Review + Mock Interviews",
        days: [
          "Array and string review. Re-solve problems you got wrong before. Aim for first-attempt correctness.",
          "Trees and graphs: BFS, DFS, binary search tree. These appear in every mobile/backend interview.",
          "Dynamic programming basics: Fibonacci, climbing stairs, coin change. Just Easy and Medium.",
          "Full mock interview on Pramp with a real person. Timed. Talking through your logic out loud.",
          "Behavioral prep. Write STAR stories for: hardest bug, team disagreement, biggest failure, biggest win.",
        ],
        weekend:
          "📋 Update CV, LinkedIn, GitHub profile. Everything must tell the same story: senior Android engineer.",
      },
      {
        n: 28,
        title: "Launch Week — Apply Consistently",
        days: [
          "Apply to 5 companies. Wellfound, LinkedIn, referrals. Personalize each — mention something specific.",
          "Apply 5 more. Research each company. What problem do they solve? Why do you want to work there?",
          "Reach out to 3 senior engineers on LinkedIn. Ask a real technical question — not asking for a job.",
          "Apply 5 more. Follow up on week-old applications with a one-line update.",
          "Give a tech talk at a local meetup or post a technical YouTube video. Your final visibility push.",
        ],
        weekend:
          "🎉 You've done more in 28 weeks than most developers do in 3 years. Reflect, then keep going.",
      },
    ],
  },
];

const ALL_WEEKS = PHASES.flatMap((p) => p.weeks);
const TOTAL_TASKS = ALL_WEEKS.reduce((sum, w) => sum + w.days.length + 1, 0);

const DAY_LABELS = ["MON", "TUE", "WED", "THU", "FRI"];

export default function Roadmap() {
  const [checked, setChecked] = useState({});
  const [openWeek, setOpenWeek] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const result = await window.storage.get("roadmap-v1");
        if (result) setChecked(JSON.parse(result.value));
      } catch (_) {}
      setLoaded(true);
    }
    load();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    async function save() {
      try {
        await window.storage.set("roadmap-v1", JSON.stringify(checked));
      } catch (_) {}
    }
    save();
  }, [checked, loaded]);

  const toggle = (key) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const weekProgress = (weekN) => {
    const week = ALL_WEEKS.find((w) => w.n === weekN);
    if (!week) return 0;
    const total = week.days.length + 1;
    const done = [
      ...week.days.map((_, i) => `w${weekN}-d${i}`),
      `w${weekN}-wknd`,
    ].filter((k) => checked[k]).length;
    return Math.round((done / total) * 100);
  };

  const phaseProgress = (phase) => {
    const total = phase.weeks.reduce((s, w) => s + w.days.length + 1, 0);
    const done = phase.weeks.reduce((s, w) => {
      return (
        s +
        [...w.days.map((_, i) => `w${w.n}-d${i}`), `w${w.n}-wknd`].filter(
          (k) => checked[k],
        ).length
      );
    }, 0);
    return Math.round((done / total) * 100);
  };

  const totalDone = Object.values(checked).filter(Boolean).length;
  const totalPct = Math.round((totalDone / TOTAL_TASKS) * 100);

  const styles = {
    app: {
      fontFamily: "'Courier New', Courier, monospace",
      background: "#080808",
      minHeight: "100vh",
      color: "#e8e4dc",
      paddingBottom: 80,
    },
    header: {
      background: "#0c0c0c",
      borderBottom: "1px solid #1e1e1e",
      padding: "32px 24px 24px",
      position: "sticky",
      top: 0,
      zIndex: 100,
    },
    headerTop: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      flexWrap: "wrap",
      gap: 12,
      marginBottom: 16,
    },
    title: {
      fontSize: "clamp(18px, 4vw, 28px)",
      fontWeight: 900,
      letterSpacing: "-1px",
      margin: 0,
      fontFamily: "Georgia, serif",
      lineHeight: 1.2,
    },
    accent: { color: "#F59E0B" },
    statBox: {
      textAlign: "right",
    },
    statNum: {
      fontSize: 28,
      fontWeight: 900,
      color: "#F59E0B",
      lineHeight: 1,
    },
    statLabel: {
      fontSize: 10,
      color: "#555",
      letterSpacing: "2px",
      textTransform: "uppercase",
    },
    progressBarOuter: {
      background: "#1a1a1a",
      borderRadius: 4,
      height: 6,
      overflow: "hidden",
    },
    body: {
      maxWidth: 800,
      margin: "0 auto",
      padding: "24px 16px",
      display: "flex",
      flexDirection: "column",
      gap: 12,
    },
    phaseCard: {
      border: "1px solid #1e1e1e",
      borderRadius: 12,
      overflow: "hidden",
      background: "#0d0d0d",
    },
    phaseHeader: {
      padding: "18px 20px",
      display: "flex",
      alignItems: "center",
      gap: 14,
      borderBottom: "1px solid #1a1a1a",
    },
    phaseEmoji: {
      fontSize: 24,
      flexShrink: 0,
    },
    phaseMeta: {
      flex: 1,
      minWidth: 0,
    },
    phaseLabel: {
      fontSize: 10,
      letterSpacing: "3px",
      textTransform: "uppercase",
      color: "#555",
      marginBottom: 3,
    },
    phaseTitle: {
      fontSize: "clamp(14px, 2.5vw, 18px)",
      fontWeight: 700,
      fontFamily: "Georgia, serif",
      color: "#e8e4dc",
      margin: 0,
      marginBottom: 4,
    },
    phaseDesc: {
      fontSize: 12,
      color: "#666",
      lineHeight: 1.5,
    },
    phasePct: {
      fontSize: 22,
      fontWeight: 900,
      flexShrink: 0,
    },
    weekRow: {
      borderBottom: "1px solid #141414",
    },
    weekHeader: {
      padding: "14px 20px",
      display: "flex",
      alignItems: "center",
      gap: 12,
      cursor: "pointer",
      transition: "background 0.15s",
      userSelect: "none",
    },
    weekNum: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "1px",
      color: "#444",
      width: 48,
      flexShrink: 0,
    },
    weekTitle: {
      flex: 1,
      fontSize: 14,
      fontWeight: 600,
      color: "#ccc",
    },
    weekPct: {
      fontSize: 12,
      fontWeight: 700,
      color: "#555",
      marginRight: 8,
    },
    weekArrow: {
      color: "#444",
      fontSize: 12,
      transition: "transform 0.2s",
    },
    weekContent: {
      padding: "0 20px 16px 20px",
      display: "flex",
      flexDirection: "column",
      gap: 6,
    },
    noAIBadge: {
      display: "inline-block",
      background: "#1a0a00",
      border: "1px solid #F59E0B44",
      color: "#F59E0B",
      fontSize: 9,
      letterSpacing: "2px",
      textTransform: "uppercase",
      padding: "2px 8px",
      borderRadius: 20,
      marginLeft: 8,
    },
    taskRow: {
      display: "flex",
      alignItems: "flex-start",
      gap: 10,
      padding: "8px 10px",
      borderRadius: 8,
      cursor: "pointer",
      transition: "background 0.1s",
      border: "1px solid transparent",
    },
    checkbox: {
      width: 16,
      height: 16,
      borderRadius: 3,
      border: "1.5px solid #333",
      flexShrink: 0,
      marginTop: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.15s",
    },
    dayLabel: {
      fontSize: 9,
      letterSpacing: "2px",
      fontWeight: 700,
      color: "#444",
      width: 28,
      flexShrink: 0,
      marginTop: 3,
    },
    taskText: {
      fontSize: 13,
      color: "#bbb",
      lineHeight: 1.5,
      flex: 1,
    },
    taskTextDone: {
      color: "#444",
      textDecoration: "line-through",
    },
    weekendRow: {
      marginTop: 4,
      background: "#0f0f0f",
      border: "1px solid #1e1e1e",
      borderRadius: 8,
      padding: "10px 12px",
      display: "flex",
      alignItems: "flex-start",
      gap: 10,
      cursor: "pointer",
    },
    weekendLabel: {
      fontSize: 9,
      letterSpacing: "2px",
      fontWeight: 700,
      color: "#555",
      width: 28,
      flexShrink: 0,
      marginTop: 3,
    },
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: "3px",
                color: "#555",
                marginBottom: 6,
                textTransform: "uppercase",
              }}
            >
              Android Dev → Software Engineer
            </div>
            <h1 style={styles.title}>
              Your <span style={styles.accent}>28-Week</span> Roadmap
            </h1>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statNum}>{totalPct}%</div>
            <div style={styles.statLabel}>
              {totalDone}/{TOTAL_TASKS} tasks
            </div>
          </div>
        </div>
        <div style={styles.progressBarOuter}>
          <div
            style={{
              height: "100%",
              width: `${totalPct}%`,
              background: "linear-gradient(90deg, #F59E0B, #F472B6)",
              borderRadius: 4,
              transition: "width 0.4s ease",
            }}
          />
        </div>
      </div>

      {/* Weekly rule strip */}
      <div
        style={{
          background: "#0a0a0a",
          borderBottom: "1px solid #141414",
          padding: "10px 24px",
          display: "flex",
          gap: 16,
          overflowX: "auto",
        }}
      >
        {[
          ["MON–WED", "Build freely. Ship."],
          ["THURSDAY", "Delete AI code. Rewrite it."],
          ["FRIDAY", "Read docs or source code."],
          ["WEEKEND", "Personal project. No AI."],
        ].map(([day, rule]) => (
          <div
            key={day}
            style={{
              flexShrink: 0,
              fontSize: 11,
              color: "#555",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ color: "#F59E0B", marginRight: 6 }}>{day}</span>
            {rule}
          </div>
        ))}
      </div>

      {/* Content */}
      <div style={styles.body}>
        {PHASES.map((phase) => {
          const pPct = phaseProgress(phase);
          return (
            <div
              key={phase.id}
              style={{
                ...styles.phaseCard,
                borderColor: pPct > 0 ? `${phase.color}33` : "#1e1e1e",
              }}
            >
              {/* Phase header */}
              <div
                style={{
                  ...styles.phaseHeader,
                  borderLeft: `3px solid ${phase.color}`,
                }}
              >
                <span style={styles.phaseEmoji}>{phase.emoji}</span>
                <div style={styles.phaseMeta}>
                  <div style={styles.phaseLabel}>
                    {phase.months} · Phase {phase.id}
                  </div>
                  <div style={styles.phaseTitle}>{phase.title}</div>
                  <div style={styles.phaseDesc}>{phase.desc}</div>
                  <div
                    style={{
                      ...styles.progressBarOuter,
                      marginTop: 8,
                      height: 3,
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${pPct}%`,
                        background: phase.color,
                        borderRadius: 3,
                        transition: "width 0.4s",
                      }}
                    />
                  </div>
                </div>
                <div style={{ ...styles.phasePct, color: phase.color }}>
                  {pPct}%
                </div>
              </div>

              {/* Weeks */}
              {phase.weeks.map((week) => {
                const wPct = weekProgress(week.n);
                const isOpen = openWeek === week.n;
                const isDone = wPct === 100;
                return (
                  <div key={week.n} style={styles.weekRow}>
                    <div
                      style={{
                        ...styles.weekHeader,
                        background: isOpen ? "#111" : "transparent",
                      }}
                      onClick={() => setOpenWeek(isOpen ? null : week.n)}
                    >
                      <div
                        style={{
                          ...styles.weekNum,
                          color: isDone ? phase.color : "#444",
                        }}
                      >
                        WK {week.n}
                      </div>
                      <div style={styles.weekTitle}>
                        {week.title}
                        {week.noAI && (
                          <span style={styles.noAIBadge}>🚫 No AI</span>
                        )}
                      </div>
                      <div
                        style={{
                          ...styles.weekPct,
                          color: wPct > 0 ? phase.color : "#444",
                        }}
                      >
                        {wPct}%
                      </div>
                      <div
                        style={{
                          ...styles.weekArrow,
                          transform: isOpen ? "rotate(180deg)" : "none",
                        }}
                      >
                        ▾
                      </div>
                    </div>

                    {isOpen && (
                      <div style={styles.weekContent}>
                        {week.days.map((task, i) => {
                          const key = `w${week.n}-d${i}`;
                          const done = !!checked[key];
                          return (
                            <div
                              key={key}
                              style={{
                                ...styles.taskRow,
                                background: done ? "#0f0f0f" : "transparent",
                                borderColor: done ? "#1a1a1a" : "transparent",
                              }}
                              onClick={() => toggle(key)}
                            >
                              <div
                                style={{
                                  ...styles.checkbox,
                                  background: done
                                    ? phase.color
                                    : "transparent",
                                  borderColor: done ? phase.color : "#333",
                                }}
                              >
                                {done && (
                                  <span
                                    style={{
                                      color: "#000",
                                      fontSize: 10,
                                      fontWeight: 900,
                                    }}
                                  >
                                    ✓
                                  </span>
                                )}
                              </div>
                              <div style={{ ...styles.dayLabel }}>
                                {DAY_LABELS[i]}
                              </div>
                              <div
                                style={{
                                  ...styles.taskText,
                                  ...(done ? styles.taskTextDone : {}),
                                }}
                              >
                                {task}
                              </div>
                            </div>
                          );
                        })}

                        {/* Weekend task */}
                        {(() => {
                          const key = `w${week.n}-wknd`;
                          const done = !!checked[key];
                          return (
                            <div
                              style={{
                                ...styles.weekendRow,
                                background: done ? "#0f0f0f" : "#0a0a0a",
                                borderColor: done
                                  ? `${phase.color}44`
                                  : "#1e1e1e",
                              }}
                              onClick={() => toggle(key)}
                            >
                              <div
                                style={{
                                  ...styles.checkbox,
                                  background: done
                                    ? phase.color
                                    : "transparent",
                                  borderColor: done ? phase.color : "#333",
                                }}
                              >
                                {done && (
                                  <span
                                    style={{
                                      color: "#000",
                                      fontSize: 10,
                                      fontWeight: 900,
                                    }}
                                  >
                                    ✓
                                  </span>
                                )}
                              </div>
                              <div
                                style={{
                                  ...styles.weekendLabel,
                                  color: phase.color,
                                }}
                              >
                                WKD
                              </div>
                              <div
                                style={{
                                  ...styles.taskText,
                                  ...(done ? styles.taskTextDone : {}),
                                  color: done ? "#444" : "#aaa",
                                }}
                              >
                                {week.weekend}
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}

        <div
          style={{
            textAlign: "center",
            padding: "32px 0 0",
            color: "#333",
            fontSize: 11,
            letterSpacing: "2px",
          }}
        >
          BUILT FOR ONE DEVELOPER · ONE GOAL · 28 WEEKS
        </div>
      </div>
    </div>
  );
}
