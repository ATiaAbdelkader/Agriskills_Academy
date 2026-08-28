import type { CourseModule } from "./schema";

export type ExtraCourse = {
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

export const extraCourse33: ExtraCourse = {
  title: "Smart Agriculture System Architecture",
  description:
    "Learn to design and build end-to-end smart agriculture ecosystems. Covers microservice architecture, API gateways, IoT sensor integration, cloud deployment, and production DevOps using the AgroAI framework.",
  category: "AgTech",
  duration: "8 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 4800,
  order: 33,
  instructor: "Dr. Aniket Asawale",
  instructorTitle: "Systems Architect & Cloud Infrastructure Engineer",
  modules: [
    {
      title: "Introduction to Smart Agriculture Systems",
      content: [
        {
          type: "paragraph",
          text: "Smart agriculture systems integrate four technology domains into a cohesive ecosystem: (1) IoT layer — field-deployed sensors collecting soil, weather, and crop data in real-time; (2) Intelligence layer — ML models analyzing sensor data to generate actionable recommendations; (3) Application layer — mobile and web interfaces that present insights to farmers; (4) Infrastructure layer — cloud servers, databases, and networking that connect everything. The AgroAI framework demonstrates this with 8 interconnected modules (Sensor, Crop Recommendation, Disease Detection, Fertilizer, Weather, Advisory, Dashboard, and Auth), each independently deployable yet functioning as a unified system.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=4Q8QBiDJiYc",
          caption: "Smart agriculture system architecture — how 8 microservices form an integrated farming platform.",
        },
        {
          type: "paragraph",
          text: "A well-designed smart agriculture system must solve five architectural challenges simultaneously: (1) Real-time data ingestion — processing thousands of sensor readings per minute from distributed field nodes with varying connectivity; (2) Asynchronous ML inference — running disease detection, crop recommendation, and fertilizer optimization models that each require different compute resources and latency budgets; (3) User management — multi-tenant authentication where each farmer sees only their data while administrators see the entire system; (4) Cross-platform access — responsive web dashboards for office use and mobile apps for field conditions (sunlight, gloves, poor connectivity); (5) Reliable deployment — zero-downtime updates because farmers depend on the system for time-sensitive planting and treatment decisions.",
        },
        {
          type: "paragraph",
          text: "Microservice architecture addresses these challenges through decomposition: each capability (sensor data, crop recommendation, disease detection, user auth) becomes an independently deployable service with its own database, API, and deployment lifecycle. This contrasts with monolithic architecture where all functionality lives in one application — a bug in disease detection crashes the entire system, and updating the sensor module requires redeploying everything. With microservices, the sensor service can be updated without touching the recommendation engine, the ML models can be scaled independently during planting season, and a database failure in one service doesn't affect others.",
        },
        {
          type: "note",
          tone: "info",
          text: "The technology stack choice matters: Python for ML services (PyTorch, scikit-learn ecosystem), Flutter/Dart for mobile (single codebase for Android + iOS), PostgreSQL for relational data (user accounts, sensor readings), Redis for caching (session tokens, frequent queries), and Nginx as reverse proxy. Each technology is chosen for its strengths in its domain — Python's ML ecosystem is unmatched, but it would be a poor choice for mobile apps.",
        },
        {
          type: "code",
          text: "AgroAI System Architecture:\n──────────────────────────────────────────────────────\nLayer          Technology     Purpose\n──────────────────────────────────────────────────────\nMobile         Flutter/Dart   Cross-platform app\nWeb            React/Next.js Dashboard & admin\nAPI Gateway    Nginx          Routing, SSL, rate limit\n──────────────────────────────────────────────────────\n\nMicroservices:\n  Auth         FastAPI/Python JWT authentication\n  Sensor       FastAPI/Python Modbus data ingestion\n  Crop Rec.    FastAPI/Python ML recommendation\n  Disease      FastAPI/Python CNN inference\n  Fertilizer   FastAPI/Python NPK optimization\n  Weather      FastAPI/Python Weather integration\n  Advisory     FastAPI/Python Rule engine\n──────────────────────────────────────────────────────\n\nData Layer:\n  PostgreSQL   Sensor + Auth  Time-series + users\n  Redis        Caching        Sessions, frequent queries\n  File Store   ML models      Trained model artifacts\n──────────────────────────────────────────────────────\n\nInfrastructure:\n  Nginx        Load balancer  Reverse proxy + SSL\n  Docker       Containers     Service isolation\n  systemd      Process mgmt   Auto-restart + limits\n  Prometheus   Monitoring     Metrics collection\n  Grafana      Dashboards     System observability",
        },
        {
          type: "list",
          items: [
            "Smart agriculture integrates IoT sensors, ML intelligence, mobile apps, and cloud infrastructure into a unified system.",
            "AgroAI uses 8 microservices: Sensor, Crop Rec, Disease, Fertilizer, Weather, Advisory, Dashboard, and Auth.",
            "Microservice architecture enables independent deployment — update disease detection without touching sensors.",
            "Technology choices: Python (ML), Flutter (mobile), PostgreSQL (data), Redis (caching), Nginx (proxy).",
            "Five architectural challenges: real-time ingestion, async ML, multi-tenant auth, cross-platform access, zero-downtime deployment.",
          ],
        },
        {
          type: "quiz",
          title: "Smart Agriculture Systems",
          passPercent: 60,
          questions: [
            {
              question: "Why is microservice architecture preferred over monolithic for agricultural platforms?",
              options: [
                "It requires less code",
                "A bug in disease detection doesn't crash sensor data collection, and ML services can scale independently during planting season",
                "It uses only one programming language",
                "It eliminates the need for databases",
              ],
              answerIndex: 1,
            },
            {
              question: "Why must agricultural platforms support zero-downtime deployment?",
              options: [
                "It looks professional",
                "Farmers depend on the system for time-sensitive planting and treatment decisions — even brief outages during peak season can cause crop losses",
                "It reduces server costs",
                "It is required by law",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is Python chosen for ML services but not for the mobile app?",
              options: [
                "Python is always better",
                "Python has the strongest ML ecosystem (PyTorch, scikit-learn) but lacks efficient mobile runtime — Flutter provides native performance on both platforms",
                "Python cannot run on mobile devices",
                "Flutter is the only mobile framework",
              ],
              answerIndex: 1,
            },
            {
              question: "What role does Redis play in the AgroAI architecture?",
              options: [
                "Stores ML models",
                "Provides fast caching for session tokens and frequent queries, reducing database load",
                "Runs the mobile app",
                "Handles sensor calibration",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Microservice Design Patterns",
      content: [
        {
          type: "paragraph",
          text: "Microservice design patterns solve recurring architectural challenges. The AgroAI system implements five critical patterns: (1) API Gateway — a single entry point that routes requests to appropriate backend services while handling cross-cutting concerns (authentication, rate limiting, response caching); (2) Circuit Breaker — detects when a downstream service is failing and stops sending requests, preventing cascading failures across the system; (3) Event-Driven Communication — services publish events (sensor reading received, recommendation generated) that other services subscribe to, enabling loose coupling; (4) Database-per-Service — each microservice owns its database, preventing tight coupling through shared schemas; (5) CQRS (Command Query Responsibility Segregation) — separates write operations (sensor ingestion) from read operations (dashboard queries) for optimized performance.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=bD5tx8uLULQ",
          caption: "Microservice design patterns for agricultural IoT systems — API Gateway, Circuit Breaker, and event-driven architecture.",
        },
        {
          type: "paragraph",
          text: "The API Gateway pattern centralizes cross-cutting concerns that would otherwise be duplicated in every microservice. In AgroAI, the Nginx-based gateway: (1) Terminates SSL — all external traffic arrives over HTTPS, internal traffic stays unencrypted for performance; (2) Authenticates requests — validates JWT tokens before routing to backend services, so services don't need their own auth logic; (3) Rate limits — prevents sensor floods (max 1000 requests/minute per device) and API abuse (max 100 requests/minute per user); (4) Routes requests — maps /api/sensor/* to the Sensor service, /api/crop/* to the Crop Recommendation service, etc.; (5) Caches responses — caches frequent queries (crop recommendations for the same field) for 5 minutes to reduce ML inference load.",
        },
        {
          type: "paragraph",
          text: "The Circuit Breaker pattern prevents cascading failures — the domino effect where one service failure takes down the entire system. Implementation: when the Disease Detection service fails 5 consecutive requests, the circuit 'opens' and immediately returns a cached response (or error) without attempting to call the failing service. After 30 seconds, the circuit enters 'half-open' state and sends one test request. If it succeeds, the circuit 'closes' and normal operation resumes. If it fails, the circuit re-opens. This pattern is critical in agriculture because sensor data processing must continue even if the ML recommendation service is temporarily overloaded during planting season.",
        },
        {
          type: "note",
          tone: "info",
          text: "Database-per-Service is sometimes controversial because it complicates cross-service queries. In AgroAI, the Sensor service uses PostgreSQL with TimescaleDB for time-series data, while the Auth service uses standard PostgreSQL with user tables. If the Dashboard needs both sensor data and user preferences, it queries both services' APIs and merges results in the application layer — slightly more complex, but each service can evolve its schema independently.",
        },
        {
          type: "code",
          text: "Circuit Breaker State Machine:\n──────────────────────────────────────────────────────\n         5 consecutive failures\n  CLOSED ──────────────────────→ OPEN\n   │                               │\n   │ success                       │ 30 second timeout\n   │ resets counter                ↓\n   │                          HALF-OPEN\n   │                               │\n   │           test request passes │\n   └───────────────────────────────┘\n\nAPI Gateway Routing:\n──────────────────────────────────────────────────────\nRequest Path              → Service        Rate Limit\n──────────────────────────────────────────────────────\n/api/auth/*               → Auth           100/min\n/api/sensor/*             → Sensor         1000/min\n/api/crop/*               → Crop Rec.      50/min\n/api/disease/*            → Disease        30/min\n/api/fertilizer/*         → Fertilizer     50/min\n/api/weather/*            → Weather        200/min\n/api/advisory/*           → Advisory       100/min\n/api/dashboard/*          → Dashboard      200/min\n──────────────────────────────────────────────────────\n\nEvent-Driven Communication:\nSensor Service publishes:  sensor.reading.received\n  → Crop Rec. subscribes: triggers recommendation update\n  → Advisory subscribes: checks threshold alerts\n  → Dashboard subscribes: updates real-time display\n\nDisease Service publishes: disease.detected\n  → Advisory subscribes: generates treatment advice\n  → Dashboard subscribes: shows alert to farmer",
        },
        {
          type: "list",
          items: [
            "API Gateway centralizes auth, rate limiting, routing, and caching — services don't duplicate this logic.",
            "Circuit Breaker prevents cascading failures: 5 failures → open, 30s timeout → half-open, test request → close.",
            "Event-driven communication enables loose coupling — services publish events, others subscribe independently.",
            "Database-per-Service lets each microservice evolve its schema independently without breaking others.",
            "CQRS separates write (sensor ingestion) from read (dashboard queries) for optimized performance.",
          ],
        },
        {
          type: "quiz",
          title: "Microservice Patterns",
          passPercent: 60,
          questions: [
            {
              question: "What happens when the Disease Detection service fails 5 consecutive requests?",
              options: [
                "The entire system crashes",
                "The Circuit Breaker opens, returning cached responses for 30 seconds before testing recovery",
                "The API Gateway shuts down",
                "All sensor data is lost",
              ],
              answerIndex: 1,
            },
            {
              question: "Why does the API Gateway rate-limit the Sensor service at 1000 requests/minute but the Disease service at only 30?",
              options: [
                "Sensors generate many small readings (high frequency, low compute), while disease detection involves expensive ML inference (low frequency, high compute)",
                "Rate limits are arbitrary",
                "Sensors are more important than disease detection",
                "Disease detection doesn't need rate limiting",
              ],
              answerIndex: 1,
            },
            {
              question: "How does event-driven communication differ from direct service-to-service calls?",
              options: [
                "They are identical",
                "Event-driven services publish events that others subscribe to — services don't know about each other, enabling independent scaling and deployment",
                "Event-driven is slower",
                "Direct calls are more secure",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is database-per-service sometimes controversial?",
              options: [
                "It is always the best pattern",
                "It complicates cross-service queries — the Dashboard must query multiple service APIs and merge results in the application layer",
                "It costs more money",
                "It is only for large companies",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Authentication & Security",
      content: [
        {
          type: "paragraph",
          text: "The AgroAI Auth microservice implements JWT (JSON Web Token) authentication with PostgreSQL-backed user management. JWT tokens provide stateless authentication — the token itself contains the user ID, role, and expiration, so the API Gateway can validate requests without querying the database on every call. The token is cryptographically signed (HS256 or RS256) so it cannot be tampered with. JWT tokens typically expire in 24 hours for access tokens and 30 days for refresh tokens, balancing security (short-lived access) with user convenience (infrequent re-login).",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=uSt3dnHv_No",
          caption: "JWT authentication and security best practices for agricultural IoT platforms.",
        },
        {
          type: "paragraph",
          text: "The complete auth flow has six steps: (1) Registration — user provides email and password, the service validates email format and password strength (minimum 8 characters, at least one number and special character); (2) Password hashing — bcrypt with work factor 12 (takes ~250ms on modern hardware, deliberately slow to prevent brute force attacks); (3) Login — user submits credentials, service verifies password against stored hash, issues JWT access token (24h expiry) and refresh token (30d expiry); (4) API requests — client includes JWT in Authorization header (Bearer token); (5) Gateway validation — API Gateway verifies JWT signature and expiration before routing to backend services; (6) Refresh — when access token expires, client uses refresh token to obtain a new access token without re-entering credentials.",
        },
        {
          type: "paragraph",
          text: "Security best practices for agricultural platforms: (1) HTTPS everywhere — all traffic encrypted in transit, including sensor data (crop conditions are commercially sensitive); (2) Role-based access control (RBAC) — farmer sees only their fields, agronomist sees assigned farms, admin sees everything; (3) API key management for IoT devices — each sensor has a unique API key, revocable if compromised; (4) Input validation — sanitize all inputs against SQL injection, XSS, and path traversal; (5) CORS configuration — only allow requests from known domains; (6) Audit logging — track all authentication events and data access for compliance.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Agricultural data is commercially sensitive — a competitor knowing your soil nutrient levels, yield history, and planting schedule could undercut your market position. Treat farm data with the same security rigor as financial data. Encrypt data at rest (AES-256), use role-based access, and implement audit logging for all data access.",
        },
        {
          type: "code",
          text: "JWT Authentication Flow:\n──────────────────────────────────────────────────────\n1. REGISTER\n   POST /api/auth/register\n   Body: {email, password}\n   → Hash password with bcrypt (work=12)\n   → Store in PostgreSQL users table\n   → Return 201 Created\n\n2. LOGIN\n   POST /api/auth/login\n   Body: {email, password}\n   → Verify bcrypt hash\n   → Generate JWT access token (24h expiry)\n   → Generate refresh token (30d expiry)\n   → Return {access_token, refresh_token}\n\n3. AUTHENTICATED REQUEST\n   GET /api/sensor/data\n   Header: Authorization: Bearer <jwt_token>\n   → Gateway validates JWT signature\n   → Extracts user_id and role\n   → Routes to Sensor service with user context\n\n4. TOKEN REFRESH\n   POST /api/auth/refresh\n   Body: {refresh_token}\n   → Verify refresh token\n   → Issue new access token\n   → Return {access_token}\n──────────────────────────────────────────────────────\n\nRBAC Roles:\nFarmer       → Own fields, own sensor data\nAgronomist   → Assigned farms, read-only\nAdmin        → All data, user management\nSensor       → Write sensor data only\nML Service   → Read sensor data, write predictions",
        },
        {
          type: "list",
          items: [
            "JWT tokens are stateless — the API Gateway validates requests without querying the database on every call.",
            "bcrypt with work factor 12 takes ~250ms — deliberately slow to prevent brute force attacks on farmer accounts.",
            "Access tokens expire in 24h, refresh tokens in 30d — balancing security with user convenience.",
            "Agricultural data is commercially sensitive — encrypt at rest (AES-256) and in transit (HTTPS) with audit logging.",
            "Each IoT sensor gets a unique API key — revocable if the device is compromised or stolen.",
          ],
        },
        {
          type: "quiz",
          title: "Authentication & Security",
          passPercent: 60,
          questions: [
            {
              question: "Why is bcrypt deliberately slow (250ms per hash)?",
              options: [
                "It is poorly optimized",
                "Slow hashing prevents brute force attacks — an attacker trying millions of passwords would take years instead of seconds",
                "It saves memory",
                "It is the fastest available algorithm",
              ],
              answerIndex: 1,
            },
            {
              question: "Why does the system use two different token types (access + refresh)?",
              options: [
                "Two tokens are always better than one",
                "Access tokens (24h) limit damage from theft, while refresh tokens (30d) avoid frequent re-login — a compromised access token expires quickly",
                "Refresh tokens are for admin use only",
                "Access tokens don't expire",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is agricultural data treated with financial-level security?",
              options: [
                "It is required by all governments",
                "Soil nutrient levels, yield history, and planting schedules are commercially sensitive — competitors could use this data to undercut market position",
                "Farmers are paranoid about data",
                "Agricultural data is larger than financial data",
              ],
              answerIndex: 1,
            },
            {
              question: "What does the Sensor API key allow?",
              options: [
                "Full system access",
                "Write sensor data only — it cannot read other sensor data, access user accounts, or run ML models",
                "Read-only access to all data",
                "Admin-level access",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Cloud Deployment & DevOps",
      content: [
        {
          type: "paragraph",
          text: "Production deployment transforms a working prototype into a reliable agricultural service. The AgroAI system deploys on Oracle Cloud using a battle-tested stack: Nginx as reverse proxy (handles SSL termination, load balancing, and static file serving), Docker containers for service isolation (each microservice in its own container with defined resource limits), systemd for process management (auto-restart on failure, memory limits, logging), and automated deployment scripts (one command updates the entire system). The deployment is designed for reliability over flashiness — farmers need 99.9% uptime, not the latest deployment technology.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=rGPu5vNfy5I",
          caption: "Cloud deployment and DevOps practices for agricultural IoT platforms.",
        },
        {
          type: "paragraph",
          text: "Monitoring and observability answer three questions: (1) Is the system working? — health checks every 30 seconds on all services, with auto-restart if a service fails two consecutive checks; (2) Is it fast enough? — API response time tracking (target: p95 <200ms, p99 <500ms), ML inference latency (disease detection <2s, crop recommendation <1s); (3) Is the data fresh? — sensor data staleness alerts (warning at 5 minutes, critical at 15 minutes), because stale sensor data produces wrong recommendations. The standard open-source monitoring stack is Prometheus (metrics collection and alerting) + Grafana (visualization dashboards) + Alertmanager (notification routing to email, SMS, or Slack).",
        },
        {
          type: "paragraph",
          text: "Scaling for agricultural seasonality is unique: system load follows crop calendars, not uniform demand. During planting season (2-4 weeks), crop recommendation queries spike 10-50×; during growing season, sensor data ingestion is steady but disease detection queries increase after rain events. Horizontal scaling strategies: auto-scaling API gateway instances (2-8 based on CPU utilization), database read replicas for dashboard queries (offloading read traffic from the primary), and pre-warmed ML model containers (reduce cold start from 10s to 0.5s during traffic spikes). Cost optimization: scale down to minimum instances during off-season (30-40% of annual cost savings).",
        },
        {
          type: "note",
          tone: "info",
          text: "Blue-green deployment is essential for zero-downtime updates. Two identical environments (blue and green) run simultaneously. The new version deploys to the inactive environment, tested, then traffic is switched instantly. If issues arise, switching back takes seconds. For agricultural platforms, this matters because a failed deployment during planting season could prevent thousands of farmers from accessing time-sensitive recommendations.",
        },
        {
          type: "code",
          text: "Deployment Architecture:\n──────────────────────────────────────────────────────\nInternet → Nginx (SSL + Load Balance)\n              │\n    ┌─────────┼─────────┐\n    ↓         ↓         ↓\n  Blue     Green     (standby)\n  Docker   Docker\n  Cluster  Cluster\n    │\n    ├─→ Auth Container      (512MB RAM limit)\n    ├─→ Sensor Container    (1GB RAM limit)\n    ├─→ Crop Rec Container  (2GB RAM, GPU optional)\n    ├─→ Disease Container   (4GB RAM, GPU required)\n    ├─→ Weather Container   (256MB RAM limit)\n    └─→ Advisory Container  (512MB RAM limit)\n\nMonitoring Stack:\n──────────────────────────────────────────────────────\nPrometheus    → Scrapes /metrics from every service\nGrafana       → Dashboards (system health, API latency)\nAlertmanager  → Routes alerts (email, SMS, Slack)\n\nAlert Rules:\n  Service down > 2 checks    → Critical (restart + notify)\n  API p95 latency > 500ms    → Warning (scale up)\n  Sensor data stale > 5min   → Warning (check connectivity)\n  Sensor data stale > 15min  → Critical (field intervention)\n  Disk usage > 80%           → Warning (expand storage)\n  GPU temperature > 85°C     → Critical (throttle ML)\n──────────────────────────────────────────────────────\n\nSeasonal Scaling:\n  Off-season:    2 API instances, 1 DB (cost: $200/mo)\n  Planting peak: 8 API instances, 2 DB replicas ($800/mo)\n  Growing:       4 API instances, 1 DB replica ($400/mo)\n  Annual avg:    ~$400/mo (30-40% savings vs flat scaling)",
        },
        {
          type: "list",
          "items": [
            "Nginx handles SSL termination, load balancing, and static files — backend services stay unencrypted for internal performance.",
            "Health checks every 30 seconds with auto-restart after 2 consecutive failures — target 99.9% uptime.",
            "Sensor data staleness alerting: warning at 5 min, critical at 15 min — stale data produces wrong recommendations.",
            "Seasonal scaling saves 30-40%: 2 instances off-season → 8 instances during planting peak.",
            "Blue-green deployment enables instant rollback — critical when a failed update during planting season affects thousands of farmers.",
          ],
        },
        {
          type: "quiz",
          title: "Cloud Deployment",
          passPercent: 60,
          questions: [
            {
              question: "Why is 99.9% uptime the target rather than 99.99% for agricultural platforms?",
              options: [
                "99.99% is impossible",
                "99.9% allows ~8.7 hours of downtime per year — sufficient for maintenance windows, while 99.99% requires expensive redundancy that doesn't justify the cost for most agricultural services",
                "Farmers don't care about uptime",
                "99.9% is the legal minimum",
              ],
              answerIndex: 1,
            },
            {
              question: "Why do sensor data staleness alerts have a 5-minute warning but 15-minute critical threshold?",
              options: [
                "Sensors only update every 15 minutes",
                "5 minutes indicates possible connectivity issues (may self-resolve), while 15 minutes indicates a real problem requiring field intervention",
                "Alerts are arbitrary",
                "Sensors only work in the morning",
              ],
              answerIndex: 1,
            },
            {
              question: "How does seasonal scaling reduce annual infrastructure costs by 30-40%?",
              options: [
                "By running fewer servers all year",
                "By dynamically scaling from 2 API instances off-season to 8 during planting peak, then back down — paying for capacity only when needed",
                "By switching to a cheaper cloud provider",
                "By reducing data storage",
              ],
              answerIndex: 1,
            },
            {
              question: "What makes blue-green deployment essential for agricultural platforms?",
              options: [
                "It is the cheapest deployment method",
                "A failed deployment during planting season could prevent thousands of farmers from accessing time-sensitive recommendations — instant rollback is critical",
                "It requires less testing",
                "It only works for web applications",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Mobile App Development for Agriculture",
      content: [
        {
          type: "paragraph",
          text: "The AgroAI mobile app uses Flutter/Dart for cross-platform deployment (Android and iOS from a single codebase). Flutter compiles to native ARM machine code, providing performance comparable to platform-specific development while reducing code duplication by 50-70%. The app architecture follows a clean separation: presentation layer (Flutter widgets), business logic layer (state management with Riverpod), data layer (API client with offline caching), and platform layer (camera, GPS, local storage). This separation makes the app testable, maintainable, and responsive to changing requirements.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=KkED3kFPvTc",
          caption: "Flutter mobile development for agricultural applications — offline-first design and field-optimized UX.",
        },
        {
          type: "paragraph",
          text: "Agricultural mobile UX must solve five field-specific challenges: (1) Bright sunlight — screens wash out in direct sun, so use high-contrast colors (WCAG AAA contrast ratio ≥7:1), large text (minimum 16px body), and bold icons; (2) Gloved hands — touch targets must be ≥48×48 pixels with 8px minimum spacing, avoiding tiny buttons and precise gestures; (3) Poor connectivity — design offline-first: cache sensor data, recommendations, and disease identification results locally, sync when connectivity returns; (4) Data costs — many farmers use prepaid data, so minimize image uploads (compress to 200KB), cache aggressively, and offer a 'data saver' mode; (5) Multilingual — support local languages with right-to-left layout capability where needed.",
        },
        {
          type: "paragraph",
          text: "Offline-first architecture is critical because 40-60% of agricultural areas have intermittent connectivity. The implementation: (1) Local SQLite database stores recent sensor data (last 7 days), cached recommendations, and downloaded disease identification models; (2) A sync manager detects connectivity and synchronizes local changes with the server — sensor readings collected offline are uploaded, server-side recommendations are downloaded; (3) Conflict resolution uses last-writer-wins for sensor data and server-authoritative for recommendations; (4) The app clearly indicates online/offline status and data freshness ('Last updated: 2 hours ago'). Farmers should never wonder if the data they see is current.",
        },
        {
          type: "note",
          tone: "info",
          text: "On-device ML inference enables disease detection without internet. EfficientNet-B3 quantized to INT8 runs in 50-80ms on modern phones (Snapdragon 700+ or equivalent). The 12MB model file is bundled with the app. This is critical because disease identification is most urgent when the farmer is in the field — exactly when connectivity is worst.",
        },
        {
          type: "code",
          text: "Mobile App Architecture:\n──────────────────────────────────────────────────────\nPresentation     Flutter Widgets + Material Design\n  │\nBusiness Logic   Riverpod State Management\n  │\nData Layer       API Client + SQLite Cache\n  │\nPlatform Layer   Camera, GPS, Local Storage\n──────────────────────────────────────────────────────\n\nField UX Specifications:\n──────────────────────────────────────────────────────\nRequirement          Target            Rationale\n──────────────────────────────────────────────────────\nContrast ratio       ≥7:1 (AAA)       Readable in sunlight\nMin touch target     48×48 px          Gloved hands\nMin body text        16px              Distance viewing\nImage upload size    ≤200KB           Data cost saving\nOffline cache        7 days           Connectivity gaps\nSync interval        5 min (online)   Freshness vs data cost\n──────────────────────────────────────────────────────\n\nOffline-First Strategy:\n1. Cache sensor data locally (SQLite, 7-day window)\n2. Store ML model on-device (INT8 EfficientNet, 12MB)\n3. Queue offline actions (recommendations, diagnosis)\n4. Sync when connectivity detected\n5. Show data freshness indicator ('Updated 2h ago')\n\nDevice Performance (INT8 EfficientNet-B3):\nSnapdragon 800+     → 50ms inference\nSnapdragon 600-700  → 80ms inference\nSnapdragon 400-500  → 120ms inference\nOlder/low-end       → TFLite fallback, 200ms+",
        },
        {
          type: "list",
          "items": [
            "Flutter compiles to native ARM code — 50-70% code reduction with performance comparable to platform-specific development.",
            "40-60% of agricultural areas have intermittent connectivity — offline-first design is not optional, it's essential.",
            "Touch targets ≥48×48px with 8px spacing — farmers wear gloves and work in bright sunlight.",
            "On-device INT8 EfficientNet runs disease detection in 50-80ms without internet — critical for field use.",
            "Data saver mode compresses images to 200KB — farmers on prepaid data plans cannot afford large uploads.",
          ],
        },
        {
          type: "quiz",
          title: "Mobile Development",
          passPercent: 60,
          questions: [
            {
              question: "Why must agricultural apps use WCAG AAA contrast ratios (≥7:1) instead of standard AA (≥4.5:1)?",
              options: [
                "It looks better",
                "Agricultural screens are viewed in direct sunlight where standard contrast is insufficient — AAA ensures readability in extreme lighting",
                "It is required by law everywhere",
                "It reduces battery usage",
              ],
              answerIndex: 1,
            },
            {
              question: "What happens when a farmer takes a disease photo offline?",
              options: [
                "The photo is deleted",
                "The INT8 EfficientNet model runs locally on the device (50-80ms), provides diagnosis immediately, and queues the result for server sync when connectivity returns",
                "The app crashes",
                "The photo is sent via SMS",
              ],
              answerIndex: 1,
            },
            {
              question: "Why are touch targets 48×48 pixels instead of the standard 44×44?",
              options: [
                "Flutter requires it",
                "Agricultural workers wear gloves and operate in bright sunlight — larger targets reduce missed taps and frustration",
                "It saves battery life",
                "It is a universal mobile standard",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the most important offline-first design principle for agricultural apps?",
              options: [
                "Cache everything permanently",
                "Clearly indicate data freshness ('Last updated: 2h ago') so farmers never act on stale information without knowing it",
                "Disable all features offline",
                "Require WiFi for all operations",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Scaling & Production Operations",
      content: [
        {
          type: "paragraph",
          text: "Scaling from prototype to production requires addressing four dimensions: (1) Concurrent connections — handling 1,000+ simultaneous sensor connections during peak hours; (2) API throughput — processing 500+ recommendation requests per minute during planting season; (3) Storage growth — time-series sensor data grows 1-10 GB per month depending on sensor count and polling frequency; (4) ML serving latency — disease detection under 2 seconds, crop recommendation under 1 second, even during traffic spikes. Each dimension requires a different scaling strategy.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=0N8hZBa0vGo",
          caption: "Scaling production agricultural AI systems — from prototype to serving 10,000+ farmers.",
        },
        {
          type: "paragraph",
          text: "Horizontal scaling strategies: (1) API Gateway — multiple Nginx instances behind DNS round-robin or a cloud load balancer, each handling 200-500 concurrent connections; (2) Database — PostgreSQL read replicas for dashboard queries (offloading 70-80% of read traffic from the primary), TimescaleDB hypertables with automatic partitioning for time-series data (query performance stays constant as data grows); (3) ML services — containerized services with auto-scaling based on GPU utilization (scale from 1 to 8 containers during traffic spikes, scale back during off-hours); (4) CDN — CloudFlare or similar for static assets (app downloads, model files, documentation), reducing origin server load by 40-60%.",
        },
        {
          type: "paragraph",
          text: "Production best practices for reliability: (1) Blue-green deployments — zero-downtime updates by maintaining two identical environments, switching traffic instantly, and rolling back in seconds if issues arise; (2) Automated backups — PostgreSQL point-in-time recovery (PITR) with 30-day retention, model artifacts versioned in Git LFS; (3) Disaster recovery — geographic redundancy with warm standby in a second region (RPO: 1 hour, RTO: 4 hours); (4) Cost monitoring — AWS/GCP cost alerts at 80% of budget, reserved instances for predictable base load, spot instances for burst ML training; (5) User feedback loops — in-app rating system ('Was this recommendation helpful?'), automatic model performance tracking by user feedback correlation.",
        },
        {
          type: "note",
          tone: "warn",
          text: "Agricultural systems are life-critical — wrong recommendations during planting can destroy a season's income. The system must fail gracefully: return cached recommendations when ML services are down, show 'data may be outdated' warnings when sensor data is stale, and provide emergency contact information for agronomists when the system cannot generate a confident recommendation. Never let a farmer act on a wrong recommendation because the system didn't communicate uncertainty.",
        },
        {
          type: "code",
          text: "Scaling Architecture:\n──────────────────────────────────────────────────────\nComponent         Scaling Strategy      Target\n──────────────────────────────────────────────────────\nAPI Gateway       DNS round-robin        200-500 conn/instance\nSensor Service    Horizontal (CPU)       1000+ sensor connections\nML Services       Horizontal (GPU)       <2s disease, <1s crop\nPostgreSQL        Read replicas          70-80% read offload\nRedis             Cluster mode           100K+ ops/sec\nStatic Assets     CDN (CloudFlare)       40-60% origin offload\n──────────────────────────────────────────────────────\n\nDisaster Recovery:\n──────────────────────────────────────────────────────\nRPO (Recovery Point Objective):  1 hour\nRTO (Recovery Time Objective):   4 hours\nStrategy: Warm standby in secondary region\nBackup:   PostgreSQL PITR (30-day retention)\n          Model artifacts in Git LFS\n          Sensor data in S3-compatible object store\n──────────────────────────────────────────────────────\n\nFailure Modes & Responses:\n──────────────────────────────────────────────────────\nML Service down    → Return cached recommendation\nSensor data stale  → Show warning + last-known values\nDatabase down      → Read from replica, queue writes\nNetwork partition   → Offline mode + local cache\nGPU overheating    → Throttle ML, queue requests\n──────────────────────────────────────────────────────",
        },
        {
          type: "list",
          "items": [
            "Horizontal scaling: API gateway handles 200-500 concurrent connections per instance behind DNS round-robin.",
            "PostgreSQL read replicas offload 70-80% of dashboard query traffic from the primary database.",
            "GPU auto-scaling: 1-8 ML containers based on utilization — scale down 60% during off-season for cost savings.",
            "Blue-green deployment enables instant rollback — critical when failed updates during planting affect thousands of farmers.",
            "Always fail gracefully: return cached recommendations, show staleness warnings, and provide emergency agronomist contacts.",
          ],
        },
        {
          type: "quiz",
          title: "Scaling & Operations",
          passPercent: 60,
          questions: [
            {
              question: "Why must the system return cached recommendations when ML services are temporarily down?",
              options: [
                "Cached recommendations are always more accurate",
                "A stale but reasonable recommendation is better than no recommendation — farmers need guidance even during system issues, but must be warned the data may be outdated",
                "It saves computational resources",
                "It is faster than real-time inference",
              ],
              answerIndex: 1,
            },
            {
              question: "What is the expected cost savings from seasonal scaling vs flat-rate infrastructure?",
              options: [
                "5-10% savings",
                "30-40% savings by scaling from 2 instances off-season to 8 during planting, then back down",
                "70-80% savings",
                "No savings — costs are fixed",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is PostgreSQL point-in-time recovery (PITR) with 30-day retention important for agricultural systems?",
              options: [
                "It saves money",
                "Sensor data and user configurations are irreplaceable — PITR allows recovery to any point in the last 30 days if data corruption or accidental deletion occurs",
                "It speeds up queries",
                "It is required by all cloud providers",
              ],
              answerIndex: 1,
            },
            {
              question: "What does the in-app feedback system ('Was this recommendation helpful?') enable?",
              options: [
                "Better app ratings",
                "Continuous model performance tracking by correlating user feedback with model predictions — identifying systematic errors for retraining",
                "Faster API responses",
                "More colorful dashboards",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
  ],
};
