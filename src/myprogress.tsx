import { useEffect, useState, type CSSProperties } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Week {
  n: number;
  title: string;
  noAI?: boolean;
  days: string[];
  weekend: string;
}

interface Phase {
  id: number;
  title: string;
  months: string;
  color: string;
  emoji: string;
  desc: string;
  weeks: Week[];
}

type CheckedMap = Record<string, boolean>;

// ─── Roadmap Data ────────────────────────────────────────────────────────────

const PHASES: Phase[] = [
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
          "Write 10 real examples using all 5 scope functions (let, run, with, apply, also). For each one, explain WHY that specific scope function is correct — not just what it does. Test yourself: given a scenario, pick the right one without looking.",
          "Master extension functions. Add 5 meaningful extensions to String, List, and Context. Then: build a mini DSL using extension functions + lambdas (e.g., html { body { p(\"hello\") } }). Understand receiver types.",
          "Generics deep dive. Build a generic Result<T, E> wrapper from scratch. Understand variance: in/out keywords. Then implement a generic Cache<K, V> with expiry. Write unit tests proving your variance annotations are correct.",
          "Sealed classes + exhaustive when. Model a full network state machine: Idle → Loading → Success<T> → Error(cause, retry) → Empty. Add retry logic. No nullable hacks — the compiler must enforce every state is handled.",
          "Coroutines from the ground up: write 3 suspend functions that actually suspend (network/IO). Explain what 'suspending' means at the thread level. Draw the execution timeline. Build a simple coroutine scope manager with proper cancellation.",
        ],
        weekend:
          "📝 Blog post: '5 Kotlin features I wish I learned earlier' — publish on Hashnode or Dev.to. Include YOUR code, not textbook examples.",
      },
      {
        n: 2,
        title: "DSA: Arrays & Strings + Big O",
        noAI: true,
        days: [
          "Theory day. Big O notation — memorize O(1), O(n), O(n²), O(log n), O(n log n). For each: write a Kotlin function that runs at that complexity. Prove it by timing with 1K, 10K, 100K inputs. Plot the results.",
          "Solve: Two Sum (Easy) + Best Time to Buy/Sell Stock (Easy). Write solutions yourself, no hints. After solving, write a SECOND solution using a different approach. Compare time/space complexity of both.",
          "Solve: Valid Anagram + Contains Duplicate. O(n) solutions ONLY. No O(n²) allowed. Then: implement your own hash set from scratch using arrays + chaining. Use it to solve Contains Duplicate again.",
          "Solve: Longest Substring Without Repeating Characters (Medium). Learn sliding window pattern. Then solve Minimum Window Substring (Hard) — this is the real test. Explain the invariant your window maintains.",
          "Solve: Product of Array Except Self (Medium). No division. Think carefully before coding. Then: solve Trapping Rain Water (Hard). Draw the solution on paper first. If you can't solve it in 45 min, study the approach, close it, and re-solve from memory.",
        ],
        weekend:
          "📌 Push all DSA solutions to GitHub with time/space complexity analysis in comments. Write a README documenting each pattern you learned. Start your 'DSA Patterns' reference doc.",
      },
      {
        n: 3,
        title: "DSA: HashMaps, Sets & Two Pointers",
        noAI: true,
        days: [
          "Implement a HashMap from scratch in Kotlin. Handle: put, get, remove, resize, collision resolution (chaining AND open addressing). Write tests. Understand load factor. This is not optional — you must know how the tool works inside.",
          "Solve: Group Anagrams (Medium) + Top K Frequent Elements (Medium). For Top K: implement using a min-heap, then using bucket sort. Know when each approach wins.",
          "Two pointers technique deep dive. Solve: Valid Palindrome + Two Sum II (sorted). Then solve: Remove Duplicates from Sorted Array in-place. Explain why two pointers gives O(1) space.",
          "Solve: 3Sum (Medium). This is genuinely hard. Spend the full session. Don't look up solutions. Handle duplicates correctly. If stuck after 60 min, read ONE hint, close it, solve from scratch.",
          "Solve: Container With Most Water (Medium). Prove mathematically why the two pointer approach is correct — don't just memorize the pattern. Then solve: Trapping Rain Water using two pointers (different from the array approach in Week 2).",
        ],
        weekend:
          "💼 LinkedIn post: 'Why HashMaps are the most powerful data structure' — with your OWN HashMap implementation walkthrough. Include the collision handling code.",
      },
      {
        n: 4,
        title: "DSA: Stacks, Queues & Sliding Window",
        noAI: true,
        days: [
          "Implement Stack and Queue from scratch using arrays only. No stdlib. Then implement a Deque. Handle dynamic resizing. Write comprehensive tests including edge cases (empty, single element, overflow).",
          "Solve: Valid Parentheses (Easy) + Min Stack (Medium) using YOUR Stack implementation. Then: Daily Temperatures (Medium) — this teaches monotonic stacks. Explain why a stack is O(n) here when it looks O(n²).",
          "Sliding window deep dive. Solve: Maximum Average Subarray I + Minimum Size Subarray Sum. Then: Sliding Window Maximum (Hard) using a deque. This problem separates people who understand deques from people who don't.",
          "Solve: Longest Repeating Character Replacement (Medium). Real difficulty spike. Then: Permutation in String (Medium). For both, clearly define what your window's invariant is before coding.",
          "Review week. Re-solve the hardest problem from each previous week WITHOUT looking at your solutions. Time yourself. If you can't solve it in 25 min, you haven't learned the pattern — study it again.",
        ],
        weekend:
          "📂 Push all solutions to GitHub with inline comments explaining approach, time complexity, and the KEY INSIGHT for each problem. Update your DSA Patterns reference doc.",
      },
    ],
  },
  {
    id: 2,
    title: "Android Architecture",
    months: "Months 2–3",
    color: "#60A5FA",
    emoji: "🏗️",
    desc: "Learn to design code, not just write it. This separates devs from engineers.",
    weeks: [
      {
        n: 5,
        title: "SOLID Principles + Clean Code",
        days: [
          "Single Responsibility: find 3 classes in your existing code that violate SRP. For each, write down: what are the multiple reasons this class could change? Then refactor each into focused classes. Diff before/after.",
          "Refactor those classes further. Each class: ONE reason to change. Each function: ONE level of abstraction. No function longer than 15 lines. If you need a comment to explain what code does, the code is too complex — simplify it.",
          "Open/Closed + Liskov Substitution. Write a payment processing system with 3 payment methods. First write it violating OCP (if/else chain), then refactor with polymorphism. Prove your subtypes satisfy LSP with tests.",
          "Interface Segregation + Dependency Inversion. Take a god-interface from your codebase (or create a deliberately bad one), split it into focused interfaces. Then invert a concrete dependency using an interface. Test both sides independently.",
          "Architecture review: draw your entire app's dependency graph on paper. Every arrow should point inward (toward domain). If UI depends on database, or network depends on UI — you have a violation. Fix at least 2.",
        ],
        weekend:
          "📝 Blog: 'I refactored my Android app with SOLID — before and after code comparison' with actual diffs and explanations of WHY each change matters.",
      },
      {
        n: 6,
        title: "Dependency Injection with Hilt",
        days: [
          "Manual DI first. Build a feature with ONLY constructor injection. No Hilt, no framework. Wire everything by hand in your Application class. Feel the pain. Understand WHAT DI solves before using the tool.",
          "Add Hilt. @HiltAndroidApp, @Inject, @HiltViewModel. But for each annotation: open the generated code (build/generated). Read what Hilt actually creates. You should understand the machinery, not just the magic.",
          "Create @Module + @Provides for Retrofit and Room instances. Draw the Hilt component hierarchy. Explain: why can't you inject an Activity-scoped object into a ViewModel? Answer with component lifetimes, not just 'it doesn't work'.",
          "Scopes: @Singleton vs @ActivityScoped vs @ViewModelScoped. Build examples of each. Then: deliberately cause a scope violation (leaking Activity from Singleton). Detect it with LeakCanary. Know why scoping matters at the memory level.",
          "Test a Hilt ViewModel. Use @HiltAndroidTest. Mock the Repository with a fake (not Mockito — write a real FakeRepository). See firsthand why constructor injection makes testing trivially easy vs. the old way.",
        ],
        weekend:
          "💼 Post: 'How DI changed how I think about code' — with a before (manual wiring) vs after (Hilt) comparison. Include the generated code walkthrough.",
      },
      {
        n: 7,
        title: "MVVM + MVI + StateFlow Deep Dive",
        days: [
          "Move ALL logic out of one Activity/Fragment into a ViewModel. The UI layer should ONLY: observe state, dispatch user intents, render. Zero business logic. If you see an if-statement in your Activity that isn't about UI, move it.",
          "Replace all LiveData with StateFlow. Build a mental model: LiveData is lifecycle-aware but Android-specific. StateFlow is Kotlin-native, testable, and composable. Migrate one screen completely. Test the StateFlow in a plain JUnit test (no Android dependencies).",
          "SharedFlow for one-time events: navigation, toasts, snackbars. Implement WITHOUT SingleLiveEvent or Event wrapper hacks. Use a Channel or SharedFlow(replay=0). Handle the edge case: what happens if the UI isn't collecting when the event fires?",
          "MVI: build one screen using strict unidirectional data flow. Define: sealed class Intent, data class State, pure function reduce(state, intent): State. The reducer must be a PURE function — no side effects, fully testable.",
          "Compare your MVVM and MVI implementations side by side. Write a document: when is MVVM enough? When does MVI's complexity pay off? What's the debugging experience difference? This thinking is what makes you senior.",
        ],
        weekend:
          "📊 Create a data flow diagram of your architecture. Post on LinkedIn with: 'MVVM vs MVI — I built the same screen both ways. Here's what I learned.' Include the actual code.",
      },
      {
        n: 8,
        title: "Repository Pattern + Offline-First",
        days: [
          "Build a Repository interface. ViewModel only depends on the interface. The ViewModel cannot know whether data comes from network, cache, or a test fake. Prove this by swapping implementations in a test.",
          "Room deep dive: proper entities with meaningful column names, DAOs with complex queries (JOIN, aggregate), TypeConverters for custom types, database migrations with ALTER TABLE. Write a migration test that verifies data survives the migration.",
          "Retrofit + OkHttp from scratch: logging interceptor (build yours, don't just add HttpLoggingInterceptor), auth token interceptor that refreshes expired tokens, configurable timeouts. Build each interceptor as a separate, testable class.",
          "Offline-first architecture: display cached Room data immediately → show loading indicator → fetch from network → update Room → Room's Flow automatically updates the UI. The user should NEVER see a blank screen on slow connections.",
          "Error handling end-to-end: IOException → Retrofit throws → Repository catches + maps to sealed class → ViewModel updates state → UI shows contextual error with retry button. Build a NetworkMonitor that detects connectivity changes in real-time.",
        ],
        weekend:
          "📂 Push a Clean Architecture template to GitHub. Write a README explaining every layer (data/domain/presentation), every boundary, and why each decision was made. This becomes your reference for all future projects.",
      },
    ],
  },
  {
    id: 3,
    title: "Jetpack Compose + Testing",
    months: "Months 3–4",
    color: "#34D399",
    emoji: "🧪",
    desc: "Compose is the present. Testing is what proves you're professional. Both are non-negotiable.",
    weeks: [
      {
        n: 9,
        title: "Jetpack Compose Fundamentals",
        days: [
          "Read the Compose mental model docs (developer.android.com). Key insight: composables are functions that describe UI, not objects that hold UI. Understand: the framework calls your function, not the other way around. Write down 5 ways this changes your thinking.",
          "Build a Login screen from scratch: Column, Row, Box, Modifier chains. No XML reference allowed. Then build the same screen using ConstraintLayout in Compose. Compare: when is each approach better?",
          "Build a feed screen with LazyColumn. Implement: item keys (and understand why wrong keys cause bugs), sticky headers, pull-to-refresh, infinite scroll with pagination. Profile recompositions in Layout Inspector — every unnecessary recomposition is a bug.",
          "Build 5 reusable components: AppButton (with loading state), AppCard, AppTextField (with validation), AppDialog, AppTopBar. Each must accept a Modifier parameter. Each must be previewed with @Preview in multiple configurations (dark/light, different sizes).",
          "Navigation with type-safe args: 3+ screens, proper back stack management, deep links that work. Handle: what happens when the user deep-links to a screen that requires auth? Build a proper nav graph with auth guard.",
        ],
        weekend:
          "📝 Post: 'My honest first-week experience converting XML to Compose' — include ONE specific thing that was harder and ONE that was dramatically easier. Be specific, not generic.",
      },
      {
        n: 10,
        title: "Compose State + Performance",
        days: [
          "remember vs rememberSaveable: build a counter that survives recomposition (remember) vs one that survives config change (rememberSaveable). Then: build a form where rememberSaveable preserves draft input during rotation. Understand WHAT gets saved and the Saver API.",
          "derivedStateOf: build a filtered list where the filter is derived from multiple state sources. Benchmark recomposition count WITH and WITHOUT derivedStateOf using Layout Inspector. See the difference. Then: understand when derivedStateOf can actually hurt (unnecessary memoization).",
          "State hoisting: take a stateful composable with 3+ internal states. Refactor into a stateless composable that receives state + event callbacks. Then build a state holder class. Know the pattern: Composable → StatelessComposable + StateHolder.",
          "Side effects: LaunchedEffect (coroutine tied to composition), SideEffect (runs after every successful composition), DisposableEffect (cleanup on leave). Build: a timer with LaunchedEffect, analytics logging with SideEffect, a sensor listener with DisposableEffect.",
          "Performance audit: profile your Compose UI. Find composables that recompose unnecessarily. Fix with: Stable/Immutable annotations, remember for expensive computations, derivedStateOf for derived state, and lambda memoization. Document each fix and the recomposition count before/after.",
        ],
        weekend:
          "📝 Write: 'What recomposition actually is — and the 3 performance mistakes I was making' with Layout Inspector screenshots showing before/after recomposition counts.",
      },
      {
        n: 11,
        title: "Unit + Integration Testing",
        days: [
          "JUnit5 + Coroutine test setup. Write 5 ViewModel tests. Key rule: test STATE TRANSITIONS, not implementation details. Test: initial state, loading state, success state, error state, retry behavior. Use Turbine for Flow testing.",
          "Turbine: test EVERY StateFlow emission sequence in one ViewModel. Test the exact ordering: Idle → Loading → Success. Simulate: network error, empty response, malformed data. Each scenario should have its own test.",
          "Fakes over Mocks: write a FakeRepository that implements your Repository interface. It should support: configurable responses, simulated delays, error injection. Use it in all your ViewModel tests. Explain in writing why fakes are better than Mockito mocks.",
          "Compose UI testing with semantics: test your Login screen — find elements by semantic role, simulate input, verify state changes, test accessibility labels. Then: test a LazyColumn — verify item count, scroll behavior, click handling.",
          "Aim for 80%+ coverage on ViewModel and Repository layers. Run coverage report. For every untestable piece of code: refactor it until it IS testable. Untestable code is a design problem, not a testing problem.",
        ],
        weekend:
          "💼 Post a screenshot of your green test suite + coverage report. Caption: 'If it's not tested, it doesn't work. Here's my testing setup.' Share the FakeRepository pattern.",
      },
      {
        n: 12,
        title: "Performance + Profiling",
        days: [
          "Android Profiler deep dive. Profile CPU, Memory, and Network on your app during a real user flow (launch → navigate → scroll → fetch data → navigate back). Document: where does time go? Where does memory go? Find at least 2 surprises.",
          "Memory leak hunting: install LeakCanary. Exercise your app's navigation (open/close screens 20 times). Find and fix at least 1 real memory leak. Document: what caused it (retained reference), how you found it (leak trace), how you fixed it, how you verified the fix.",
          "App startup optimization: measure cold start time with Macrobenchmark. Profile Application.onCreate() — find every blocking call. Move to background or lazy-initialize. Target: under 500ms cold start. Use App Startup library for proper initialization ordering.",
          "RecyclerView/LazyColumn optimization: stable keys, proper DiffUtil/item keys, Coil with proper memory/disk caching, placeholder images. Measure: scroll jank before and after using Systrace. Zero dropped frames is the target.",
          "ANR prevention: use StrictMode to find every disk read/network call on main thread. Fix ALL of them. Verify with Profiler that main thread is never blocked for >16ms during UI operations. Set up background work properly with WorkManager for long operations.",
        ],
        weekend:
          "📝 Write: 'I profiled my app and found 3 issues I didn't know existed' with specific metrics: 'Cold start went from 1.2s to 380ms' — real numbers, not vague claims.",
      },
    ],
  },
  {
    id: 4,
    title: "System Thinking + SQL + KMP",
    months: "Months 5–6",
    color: "#A78BFA",
    emoji: "🧠",
    desc: "Engineers understand the systems their apps live inside. This is where you level up mentally.",
    weeks: [
      {
        n: 13,
        title: "HTTP + Networking Deep Dive",
        days: [
          "HTTP from scratch: write a raw TCP socket client in Kotlin that sends an HTTP GET request and parses the response manually. Understand: request line, headers, body, chunked encoding. THEN appreciate what OkHttp does for you.",
          "Auth deep dive: implement Basic Auth → API Key → OAuth 2.0 Authorization Code flow → JWT verification. For OAuth: draw the COMPLETE flow including PKCE (required for mobile). For JWT: decode a token by hand (it's just base64) and verify the signature.",
          "Build 3 OkHttp interceptors from scratch: (1) logging interceptor that logs method, path, duration, status, (2) retry interceptor with exponential backoff + jitter, (3) auth interceptor that detects 401, refreshes token, and retries the original request automatically.",
          "Network resilience: implement circuit breaker pattern (after N failures, stop trying for X seconds). Handle airplane mode → connection restored gracefully. Build a NetworkMonitor using ConnectivityManager callbacks that exposes a StateFlow<NetworkStatus>.",
          "API client design: read the GitHub REST API and Stripe API documentation. Note: versioning, pagination, error format, rate limiting headers. Then design YOUR API according to these standards. Write an OpenAPI spec for 3 endpoints.",
        ],
        weekend:
          "📊 Draw a full sequence diagram of your app's auth flow including token refresh, and a timeline showing what happens during a network failure + retry. Post with explanation.",
      },
      {
        n: 14,
        title: "SQL + Database Design",
        days: [
          "SQL foundations: install PostgreSQL locally. Write 30 queries covering: SELECT, WHERE, JOIN (INNER, LEFT, RIGHT, FULL), GROUP BY, HAVING, ORDER BY, LIMIT/OFFSET. Use a real dataset (Pagila or similar). No ORM — raw SQL only.",
          "Advanced SQL: window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, running totals), CTEs (recursive CTE for hierarchical data like org chart), subqueries (correlated vs uncorrelated). These appear in EVERY backend interview.",
          "Indexes + query planning: create a table with 1M rows. Write a slow query. Use EXPLAIN ANALYZE to understand the plan. Add an index, re-run EXPLAIN. Understand: B-tree indexes, composite indexes, index-only scans, when indexes hurt (write-heavy tables).",
          "Room advanced: complex queries with @RawQuery, @Relation for one-to-many, embedded objects, database migrations with Testing (MigrationTestHelper). Build a schema with 4+ related tables. Write a migration that adds a column with a default value.",
          "Database design challenge: design the schema for a food delivery app (users, restaurants, menus, orders, riders, reviews, payments). Think about: normalization vs denormalization for read performance, composite primary keys, proper foreign key constraints, indexes for common queries.",
        ],
        weekend:
          "💼 Share a complex SQL query from this week (window function + CTE) with a step-by-step explanation of what each clause does. Most mobile devs avoid SQL — you won't.",
      },
      {
        n: 15,
        title: "System Design Fundamentals",
        days: [
          "Read about: CAP theorem, eventual consistency, ACID vs BASE. Then: explain in your own words why choosing between consistency and availability is a real engineering decision. Give an example where each is the right choice.",
          "Design a URL shortener: API design, database schema, hashing strategy (hash collision handling), redirect flow (301 vs 302), analytics tracking, scale to 1B URLs. Calculate: storage requirements, QPS, cache hit ratio needed.",
          "Design WhatsApp: message delivery guarantees (at-least-once → exactly-once), delivery/read receipts, online presence (heartbeat vs WebSocket), push notifications, end-to-end encryption overview, group message fanout.",
          "Caching: Redis (when and where), CDN (what to cache, invalidation strategies), client-side cache (HTTP cache headers, ETag, stale-while-revalidate). Build a mental framework: for each caching layer, what's the TTL and invalidation strategy?",
          "Design Instagram/Twitter feed: fanout-on-write vs fanout-on-read (and hybrid for celebrities), feed ranking algorithm basics, notification system, media storage (S3 + CDN), database sharding strategy.",
        ],
        weekend:
          "📊 Post one system design diagram on LinkedIn: 'Here's how I'd design [X] from scratch.' Include trade-offs and alternatives you considered. Engage with every comment.",
      },
      {
        n: 16,
        title: "Kotlin Multiplatform + Git Mastery",
        days: [
          "KMP fundamentals: set up a Kotlin Multiplatform project targeting Android + iOS. Shared module with expect/actual declarations. Build a shared data layer: models + repository interface + platform-specific implementations (Ktor for network, SQLDelight for DB).",
          "KMP in practice: share business logic (use cases, validation, state management) while keeping UI platform-native. Build one complete feature: shared ViewModel-like state holder → Android Compose UI + iOS SwiftUI (or skip iOS UI if no Mac, but build the shared module).",
          "Advanced Git: interactive rebase (squash, reorder, edit commits), cherry-pick, reflog (recover 'deleted' commits), bisect (binary search for bugs). Clean up a messy commit history in one of your repos using rebase -i.",
          "Find an Android OSS project you use (Retrofit, Coil, Timber, or Compose itself). Read its source code for 2+ hours. Understand: how is it architected? What patterns does it use? How does it handle edge cases? Write notes on 3 things you learned.",
          "Find a 'good first issue' on GitHub in a Kotlin/Android project. Read the codebase — understand the contribution guidelines, code style, and test requirements. Prepare your fix. Write a proper PR description following THEIR template.",
        ],
        weekend:
          "🌟 Submit your first open source PR. Documentation fix, bug fix, test addition — anything. One merged PR matters more than 100 personal projects for credibility.",
      },
    ],
  },
  {
    id: 5,
    title: "Backend with Kotlin",
    months: "Months 6–7",
    color: "#FB923C",
    emoji: "⚙️",
    desc: "Stop being afraid of the backend. You already know Kotlin. Think full-stack, ship end-to-end.",
    weeks: [
      {
        n: 17,
        title: "Ktor / Spring Boot Fundamentals",
        days: [
          "Pick your framework: Ktor (lightweight, Kotlin-native) or Spring Boot (industry standard, more jobs). Set up the project. Understand the plugin/starter system. Create your first 3 routes. Understand the request/response lifecycle.",
          "Build full CRUD for a 'tasks' API: GET /tasks (with query params for filtering), GET /tasks/{id}, POST /tasks, PUT /tasks/{id}, DELETE /tasks/{id}. Return proper HTTP status codes (201 Created, 204 No Content, 404 Not Found, 400 Bad Request).",
          "Request validation: reject malformed requests with helpful error messages, correct status codes, and a consistent error response format: { error: string, code: string, details: [] }. Never return a stack trace to the client.",
          "Serialization: kotlinx.serialization (Ktor) or Jackson (Spring). Request/response data classes. Handle: nullable fields vs missing fields, default values, unknown fields (ignore vs reject), date/time serialization, enums.",
          "Structured logging + observability: log every request with method, path, duration, status code, user ID. Use correlation IDs to trace a request across multiple service calls. Set up structured JSON logging (not println).",
        ],
        weekend:
          "🚀 Deploy to Railway.app or Render. Share the live API URL. Test it with curl from your phone. Your first backend is on the internet.",
      },
      {
        n: 18,
        title: "PostgreSQL + JWT Authentication",
        days: [
          "Connect your backend to PostgreSQL. Use Exposed (Ktor) or JPA (Spring). Create your schema with proper types (TEXT not VARCHAR for variable text, TIMESTAMPTZ for dates, UUID for IDs), constraints (NOT NULL, UNIQUE, CHECK), and indexes.",
          "Full CRUD with the real database. Handle: concurrent writes (optimistic locking with version column), proper transaction boundaries, connection pooling (HikariCP), database error mapping to HTTP errors.",
          "JWT auth: register endpoint (hash password with BCrypt, NEVER store plain text), login endpoint (verify password, generate JWT with claims), protect routes with JWT verification middleware. Understand: what goes in a JWT? What SHOULDN'T go in a JWT?",
          "Refresh token flow: short-lived access token (15 min) + long-lived refresh token (7 days) stored in DB. Implement: token refresh endpoint, token revocation (logout from all devices), detect refresh token reuse (security).",
          "Pagination: implement both cursor-based (for infinite scroll) and offset-based (for page numbers) pagination. Benchmark both on a table with 100K rows. Demonstrate why offset pagination breaks at scale (OFFSET 99000 is slow).",
        ],
        weekend:
          "📝 Post: 'As an Android dev, I built my first authenticated backend with Kotlin — here's what genuinely surprised me.' Be honest about the learning curve.",
      },
      {
        n: 19,
        title: "Docker + CI/CD",
        days: [
          "Docker fundamentals: what is a container vs VM vs process? Write a multi-stage Dockerfile for your Kotlin app: stage 1 builds (Gradle), stage 2 runs (JRE only). Understand layers and caching. Your image should be under 200MB.",
          "Docker Compose: your app + PostgreSQL + Redis running together with `docker-compose up`. Volume for database persistence. Environment variables for config. Health checks so the app waits for the database. One command, full stack.",
          "GitHub Actions: CI pipeline that on every push: checks out code → caches Gradle dependencies → runs unit tests → runs integration tests (with PostgreSQL service container) → builds Docker image. Green badge on your README.",
          "CD pipeline: on merge to main → run tests → build Docker image → push to container registry → deploy to Railway/Render automatically. Your code ships itself. Add a Slack/Discord notification on deploy.",
          "Security audit: remove EVERY hardcoded secret from your codebase (grep for them). Use environment variables. Set up GitHub Secrets for CI/CD. Add .env to .gitignore. Run a secret scanning tool on your commit history.",
        ],
        weekend:
          "💼 Show your GitHub Actions green badge on LinkedIn. Caption: 'My code tests and deploys itself. CI/CD is infrastructure most devs skip — here's my pipeline.'",
      },
      {
        n: 20,
        title: "Full-Stack Integration + Mobile CI",
        days: [
          "Connect your Android app to your REAL backend. Delete ALL mock/hardcoded data. Every piece of data the user sees must come from your API. Handle: slow connections (loading states), no connection (cached data), and errors (contextual messages with retry).",
          "Auth flow end-to-end: Register → Login → API returns JWT → store in EncryptedSharedPreferences → inject via OkHttp interceptor → auto-refresh on 401 → logout clears everything. Test on real device with airplane mode toggling.",
          "Offline-first with your real backend: Room as single source of truth → UI observes Room → background sync fetches from API → updates Room → UI auto-updates via Flow. Handle sync conflicts: last-write-wins or prompt user.",
          "Mobile CI/CD with GitHub Actions: on push → run unit tests → run instrumented tests (with emulator in CI) → build APK → upload as artifact. Bonus: use Fastlane for Play Store deployment automation.",
          "Full regression test: register new user, login, complete all CRUD operations, toggle offline/online, verify data consistency, logout, login again — does everything survive? Fix every bug you find. This is your quality bar.",
        ],
        weekend:
          "📂 Push your full-stack project to GitHub. README with: architecture diagram, setup instructions, API docs, screenshots, tech stack justification. This is REAL portfolio material.",
      },
    ],
  },
  {
    id: 6,
    title: "AI Engineering",
    months: "Months 7–8",
    color: "#F472B6",
    emoji: "🤖",
    desc: "The highest ROI skill right now. Add AI that genuinely solves user problems, not demo-ware.",
    weeks: [
      {
        n: 21,
        title: "LLM API Integration",
        days: [
          "Read OpenAI and Anthropic API docs fully. Understand: messages array (system/user/assistant roles), tokens (how tokenization works, context window limits), temperature (0 = deterministic, 1 = creative), top_p, stop sequences.",
          "Build a Kotlin/Ktor backend endpoint that proxies LLM calls. NEVER call LLM APIs directly from mobile — your API key will be decompiled in seconds. Backend handles: API key management, rate limiting per user, cost tracking.",
          "Streaming responses: implement SSE (Server-Sent Events) from your backend to your Android app. Show text as it generates character-by-character. The UX difference is massive. Handle: stream interruption, partial responses, error mid-stream.",
          "Cost management: implement token counting (tiktoken), per-user rate limiting, cost alerts, fallback from expensive model to cheaper model when quota is exhausted. Build a dashboard showing: requests today, tokens used, estimated cost.",
          "Add a REAL AI feature to your existing app. Not a chatbot — something that solves an actual user problem. Examples: smart categorization, content summarization, natural language search, auto-generated descriptions. The user should think 'how did this app know what I wanted?'",
        ],
        weekend:
          "💼 Post: 'I added AI to my Android app — here's the architecture and what I learned about cost control.' Include the proxy architecture diagram.",
      },
      {
        n: 22,
        title: "Prompt Engineering + Tool Use",
        days: [
          "System prompts: write 5 different system prompts for the same task. Measure output consistency, quality, and format adherence. Learn: persona prompting, output format specification, constraint definition. Build a prompt testing harness.",
          "Structured output: get the model to return valid JSON/XML reliably. Handle: malformed JSON (retry with error context), partial responses, schema validation. Use function calling / tool_use API for guaranteed structured output.",
          "Tool use / function calling: build an agent that can call 3+ tools (search database, send email, create calendar event). Implement the tool loop: LLM decides which tool → your code executes → result fed back → LLM continues. This is the MCP pattern.",
          "Chain-of-thought + few-shot: implement both. Build a comparison: zero-shot vs few-shot (3 examples) vs CoT. Measure accuracy on 20 test cases for each approach. The accuracy improvement will surprise you.",
          "Prompt evaluation framework: build a basic eval system. 20+ test cases with expected outputs, automated scoring (exact match, fuzzy match, LLM-as-judge). Run evals on every prompt change. Data-driven prompt development, not vibes.",
        ],
        weekend:
          "📝 Blog: 'The 4 prompt patterns that actually work — with production Kotlin code.' Include your eval results showing measurable improvement.",
      },
      {
        n: 23,
        title: "RAG + Vector Search",
        days: [
          "Embeddings: understand what a vector IS (position in semantic space). Use OpenAI embeddings API. Embed 10 sentences. Calculate cosine similarity between pairs. Prove: similar meaning → high similarity. Build intuition for what 0.7 vs 0.9 similarity means.",
          "Vector database: set up pgvector (PostgreSQL extension — you already have Postgres!) or Supabase Vector. Store 100+ document chunk embeddings. Query by similarity. Understand: approximate nearest neighbor (ANN) vs exact search, HNSW indexes.",
          "RAG pipeline in Kotlin: document → split into chunks (with overlap) → embed each chunk → store in vector DB. On user query: embed query → retrieve top-k similar chunks → inject as context into LLM prompt → return grounded answer.",
          "RAG quality: implement re-ranking (retrieve top-20, re-rank to top-5 using cross-encoder or LLM). Handle: irrelevant results (set similarity threshold), source attribution ('Based on page 3 of...'), multi-document queries.",
          "Build complete app: upload document → parse → chunk → embed → chat with it. End-to-end Android app with your Kotlin backend. The user should be able to ask questions about their own documents and get accurate, sourced answers.",
        ],
        weekend:
          "🎥 Record a 2-minute demo of your RAG app. Show: upload a PDF, ask questions, get sourced answers. Post on LinkedIn + Twitter. This gets serious attention from recruiters.",
      },
      {
        n: 24,
        title: "On-Device AI + Play Store Launch",
        days: [
          "ML Kit: implement text recognition (OCR), barcode scanning, and smart reply in a sample project. Understand: what runs on-device vs cloud? What are the size/accuracy trade-offs? When would you choose on-device over API?",
          "Gemini Nano on Android (or ONNX Runtime as fallback): run inference completely offline. No API call, no internet, no cost per query. Build a feature that works in airplane mode: text summarization, classification, or entity extraction.",
          "MediaPipe: add one computer vision feature to your app. Pose detection, face mesh, or object detection. Real-time processing from camera feed. Handle: frame drops, performance on low-end devices, graceful degradation.",
          "Production polish: your best AI-powered app needs to feel PREMIUM. Loading skeletons (not spinners), smooth streaming text animation, informative error states ('AI is thinking...'), proper onboarding explaining the AI feature, empty states with suggestions.",
          "Play Store submission: proper app icon (Figma/Canva, not a default), 5 compelling screenshots, keyword-optimized store description, privacy policy (especially for AI/data features), proper content rating. Follow EVERY Play Store guideline.",
        ],
        weekend:
          "🚀 Share your Play Store link everywhere. Post on Hacker News 'Show HN', Reddit r/androiddev, relevant Discord servers. This is your most visible moment yet.",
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
          "Define your flagship: Android + backend + AI that solves a REAL problem you've personally experienced. Write the spec: who is the user, what's their pain, how does your app solve it better than alternatives? If you can't answer these, pick a different idea.",
          "Build the core feature end-to-end in one day. Not perfect, but working and deployed. Timebox ruthlessly — working > perfect. Use every pattern you've learned: Clean Architecture, offline-first, proper error handling, CI/CD.",
          "Add the AI layer. Make it genuinely useful — ask: would I use this daily? Would I pay for this? If no, simplify until the AI adds clear value. Remember: the best AI features feel invisible, like the app just 'knows' what you need.",
          "Polish relentlessly: animations (shared element transitions, content loading shimmer), loading states, empty states, error states with recovery actions, haptic feedback, accessibility (TalkBack, content descriptions, proper touch targets). Test on 3 different screen sizes.",
          "Deploy everything: backend on Railway/Render with auto-deploy, Android on Play Store, clean GitHub repo (mono-repo or linked repos), portfolio-grade README with: architecture diagram, tech stack, setup instructions, demo link.",
        ],
        weekend:
          "🌐 Build your portfolio site. 3 projects (this flagship + 2 best earlier ones), live links, GitHub links, 2-line descriptions, tech stack tags. Clean, fast, professional.",
      },
      {
        n: 26,
        title: "System Design Interview Prep",
        days: [
          "Design YouTube: video upload pipeline (transcoding, multiple resolutions, thumbnail generation), CDN distribution, recommendation engine (collaborative filtering basics), video streaming (adaptive bitrate), search (indexing metadata).",
          "Design Uber: geolocation indexing (geohash/S2), driver matching algorithm (proximity + ETA), real-time location updates (WebSocket), surge pricing, trip state machine, payment processing with idempotency.",
          "Design Google Drive: file chunking (content-defined chunking for deduplication), sync protocol (operational transform or CRDT basics), conflict resolution, sharing/permissions model, storage optimization.",
          "Design Twitter/X: feed generation (fanout-on-write for normal users, fanout-on-read for celebrities, hybrid approach), trending topics (count-min sketch), notification system at scale, content moderation pipeline.",
          "Practice delivery: record yourself explaining a design for 15 minutes. Watch it back. Key skills: structured approach (requirements → estimation → API → schema → deep dive), trade-off articulation, handling follow-up questions.",
        ],
        weekend:
          "📊 Post a system design diagram on LinkedIn. 'Here's how I'd design [X] and why I made these trade-offs.' Invite discussion.",
      },
      {
        n: 27,
        title: "DSA Review + Mock Interviews",
        days: [
          "Arrays, strings, hash maps review: re-solve the 5 hardest problems from Weeks 2-4 with a 25-minute timer each. Track: which ones can you solve first-attempt vs which need review? Focus your remaining time on weak patterns.",
          "Trees and graphs: BFS (level-order traversal), DFS (pre/in/post-order), BST operations, graph representation (adjacency list), detect cycle in directed/undirected graph. These appear in EVERY technical interview. Solve 5 Medium problems.",
          "Dynamic programming: start with 1D (Fibonacci, climbing stairs, house robber, coin change). Then 2D (unique paths, longest common subsequence). Focus on the APPROACH: identify subproblems, define recurrence, memoize. Just Medium difficulty — Hard DP is rarely asked for mobile roles.",
          "Full mock interview: use Pramp or Interviewing.io with a REAL person. 45 minutes, timed, talking through your logic out loud. Record yourself if possible. After: write down what went well and what you'll improve.",
          "Behavioral prep: write STAR stories for: hardest technical challenge you solved, disagreement with a teammate, time you failed and recovered, biggest technical win, time you had to learn something quickly. Practice saying each in under 2 minutes.",
        ],
        weekend:
          "📋 Update everything: CV (one page, quantified achievements), LinkedIn (headline = 'Android Engineer | Kotlin | Compose | AI'), GitHub profile README (pinned repos, contribution graph), portfolio site. Everything must tell ONE consistent story.",
      },
      {
        n: 28,
        title: "Launch Week — Apply Strategically",
        days: [
          "Apply to 3 target companies (ones you genuinely want). Research each: what do they build? What's their tech stack? What problems are they solving? Customize each application — mention something specific about their engineering blog or product.",
          "Apply to 3 more. Write cover letters that connect YOUR projects to THEIR problems. 'I built an offline-first app with RAG — I noticed your app serves users in low-connectivity areas. Here's how my experience applies...'",
          "Network: reach out to 3 senior Android engineers on LinkedIn. Don't ask for a job — ask a technical question or share something you built and ask for feedback. Genuine technical engagement > cold applications.",
          "Apply to 3 more. Follow up on week-old applications with a one-line update: 'Hi, I've since shipped [specific thing] and wanted to share.' Follow-ups get noticed. Track everything in a spreadsheet.",
          "Visibility: give a talk at a local meetup (even 10 minutes), OR post a detailed technical YouTube video walking through your flagship project's architecture. Show your screen, your code, your thinking.  Don't be generic — go deep on ONE interesting technical decision.",
        ],
        weekend:
          "🎉 You've done more in 28 weeks than most devs do in 3 years. You've built, shipped, written, profiled, tested, designed systems, and contributed to open source. You're not a tutorial dev anymore. Keep the momentum.",
      },
    ],
  },
];

const ALL_WEEKS = PHASES.flatMap((p) => p.weeks);
const TOTAL_TASKS = ALL_WEEKS.reduce((sum, w) => sum + w.days.length + 1, 0);

const DAY_LABELS = ["SUN", "MON", "TUE", "WED", "THU"];

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles: Record<string, CSSProperties> = {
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

// ─── Component ───────────────────────────────────────────────────────────────

export default function Roadmap() {
  const [checked, setChecked] = useState<CheckedMap>({});
  const [openWeek, setOpenWeek] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("roadmap-v1");
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // first visit or corrupted data — start fresh
    }
    setLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("roadmap-v1", JSON.stringify(checked));
    } catch {
      // storage full or private browsing — fail silently
    }
  }, [checked, loaded]);

  const toggle = (key: string) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const weekProgress = (weekN: number): number => {
    const week = ALL_WEEKS.find((w) => w.n === weekN);
    if (!week) return 0;
    const total = week.days.length + 1;
    const done = [
      ...week.days.map((_, i) => `w${weekN}-d${i}`),
      `w${weekN}-wknd`,
    ].filter((k) => checked[k]).length;
    return Math.round((done / total) * 100);
  };

  const phaseProgress = (phase: Phase): number => {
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
                textTransform: "uppercase" as const,
              }}
            >
              Android Dev → Top-Tier Software Engineer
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
          ["SUN–TUE", "Build freely. Ship code."],
          ["WEDNESDAY", "Delete AI code. Rewrite it yourself."],
          ["THURSDAY", "Read docs or source code. No coding."],
          ["FRIDAY", "Personal project. No AI assistance."],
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
          BUILT FOR ONE DEVELOPER · ONE GOAL · 28 WEEKS · NO SHORTCUTS
        </div>
      </div>
    </div>
  );
}
