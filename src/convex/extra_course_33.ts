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
  category: "AgTech & AI",
  duration: "8 weeks",
  difficulty: "Advanced",
  priceCents: 0,
  durationMinutes: 51,
  order: 33,
  instructor: "Dr. Aniket Asawale",
  instructorTitle: "Systems Architect & Cloud Infrastructure Engineer",
  modules: [
    {
      title: "Introduction to Smart Agriculture Systems",
      objectives: [
        "Remember — list the layers of a smart agriculture system.",
        "Understand — explain how devices, data, and applications connect end to end.",
        "Apply — map farm hardware and software onto the system layers.",
        "Evaluate — judge which layer fails first when a system breaks.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Smart agriculture systems integrate four technology domains into a cohesive ecosystem: (1) IoT layer — field-deployed sensors collecting soil, weather, and crop data in real-time; (2) Intelligence layer — ML models analyzing sensor data to generate actionable recommendations; (3) Application layer — mobile and web interfaces that present insights to farmers; (4) Infrastructure layer — cloud servers, databases, and networking that connect everything. The AgroAI framework demonstrates this with 8 interconnected modules (Sensor, Crop Recommendation, Disease Detection, Fertilizer, Weather, Advisory, Dashboard, and Auth), each independently deployable yet functioning as a unified system.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=hXC7vCcg2xo",
          caption: "Smart farming with IoT — enhancing soil health with IoT technology.",
          summary: "A look at smart farming with IoT and how it supports soil health. It shows how connected sensors collect soil data to guide farm decisions.",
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
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "FAO - Digital Agriculture and AI",
            url: "https://www.fao.org/innovation/digital-agriculture-and-ai-innovation/en",
            note: "The UN agency's framework for connected farm systems - sensors, data and services together.",
          },
          {
            label: "awesome-agriculture (GitHub) - open-source agriculture index",
            url: "https://github.com/brycejohnston/awesome-agriculture",
            note: "Survey the open farm-software landscape your architecture will integrate with.",
          },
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
                "A bug in disease detection doesn't crash sensor data collection, and ML services can scale independently during planting season",
                "It uses only one programming language",
                "It eliminates the need for databases",
                "It requires less code",
              ],
              answerIndex: 0,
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
                "Handles sensor calibration",
                "Stores ML models",
                "Provides fast caching for session tokens and frequent queries, reducing database load",
                "Runs the mobile app",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Microservice Design Patterns",
      objectives: [
        "Remember — define microservices and contrast them with a monolith.",
        "Understand — explain why farm systems benefit from small independent services.",
        "Apply — decompose a farm platform into bounded services.",
        "Analyze — identify coupling between services that causes cascading failures.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Microservice design patterns solve recurring architectural challenges. The AgroAI system implements five critical patterns: (1) API Gateway — a single entry point that routes requests to appropriate backend services while handling cross-cutting concerns (authentication, rate limiting, response caching); (2) Circuit Breaker — detects when a downstream service is failing and stops sending requests, preventing cascading failures across the system; (3) Event-Driven Communication — services publish events (sensor reading received, recommendation generated) that other services subscribe to, enabling loose coupling; (4) Database-per-Service — each microservice owns its database, preventing tight coupling through shared schemas; (5) CQRS (Command Query Responsibility Segregation) — separates write operations (sensor ingestion) from read operations (dashboard queries) for optimized performance.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Ii4PJTkORcU",
          caption: "Top seven microservices design patterns for better architecture.",
          summary: "An overview of seven common microservice design patterns. It explains each pattern and when it helps make a system easier to build and scale.",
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
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Microservices.io - A pattern language for microservices",
            url: "https://microservices.io/patterns/",
            note: "The catalog: decomposition, communication, data and deployment patterns with trade-offs.",
          },
          {
            label: "Microservices.io - Pattern: Microservice Architecture",
            url: "https://microservices.io/patterns/microservices.html",
            note: "Core pattern page - services per capability and how it compares to the monolith.",
          },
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
                "The API Gateway shuts down",
                "All sensor data is lost",
                "The entire system crashes",
                "The Circuit Breaker opens, returning cached responses for 30 seconds before testing recovery",
              ],
              answerIndex: 3,
            },
            {
              question: "Why does the API Gateway rate-limit the Sensor service at 1000 requests/minute but the Disease service at only 30?",
              options: [
                "Rate limits are arbitrary",
                "Sensors are more important than disease detection",
                "Disease detection doesn't need rate limiting",
                "Sensors generate many small readings (high frequency, low compute), while disease detection involves expensive ML inference (low frequency, high compute)",
              ],
              answerIndex: 3,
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
                "It is only for large companies",
                "It is always the best pattern",
                "It complicates cross-service queries — the Dashboard must query multiple service APIs and merge results in the application layer",
                "It costs more money",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Authentication & Security",
      objectives: [
        "Remember — name the core security concerns for farm platforms.",
        "Understand — explain why device and API security matter beyond user passwords.",
        "Apply — secure an API with authentication, roles, and rate limits.",
        "Evaluate — judge the risk of an insecure IoT device on the farm network.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The AgroAI Auth microservice implements JWT (JSON Web Token) authentication with PostgreSQL-backed user management. JWT tokens provide stateless authentication — the token itself contains the user ID, role, and expiration, so the API Gateway can validate requests without querying the database on every call. The token is cryptographically signed (HS256 or RS256) so it cannot be tampered with. JWT tokens typically expire in 24 hours for access tokens and 30 days for refresh tokens, balancing security (short-lived access) with user convenience (infrequent re-login).",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=Y2H3DXDeS3Q",
          caption: "JWT explained in under 10 minutes — JSON Web Tokens.",
          summary: "A short explainer on JSON Web Tokens (JWT). It explains how a JWT carries identity data and how tokens are used for authentication.",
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
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Keycloak - open-source identity and access management",
            url: "https://www.keycloak.org/",
            note: "Self-hosted SSO, OAuth/OIDC and user management for protecting farm data services.",
          },
          {
            label: "OWASP - API Security Project",
            url: "https://owasp.org/www-project-api-security/",
            note: "The reference list of API vulnerabilities (broken auth, object-level authorization) to design against.",
          },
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
                "It saves memory",
                "It is the fastest available algorithm",
                "It is poorly optimized",
                "Slow hashing prevents brute force attacks — an attacker trying millions of passwords would take years instead of seconds",
              ],
              answerIndex: 3,
            },
            {
              question: "Why does the system use two different token types (access + refresh)?",
              options: [
                "Access tokens (24h) limit damage from theft, while refresh tokens (30d) avoid frequent re-login — a compromised access token expires quickly",
                "Refresh tokens are for admin use only",
                "Access tokens don't expire",
                "Two tokens are always better than one",
              ],
              answerIndex: 0,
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
                "Admin-level access",
                "Full system access",
                "Write sensor data only — it cannot read other sensor data, access user accounts, or run ML models",
                "Read-only access to all data",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Cloud Deployment & DevOps",
      objectives: [
        "Remember — list the pieces of a cloud deployment: compute, storage, CI/CD, and monitoring.",
        "Understand — explain how infrastructure as code makes deployments repeatable.",
        "Apply — plan a deployment pipeline for a farm application.",
        "Evaluate — compare cloud, edge, and on-premises hosting for cost and reliability.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Production deployment transforms a working prototype into a reliable agricultural service. The AgroAI system deploys on Oracle Cloud using a battle-tested stack: Nginx as reverse proxy (handles SSL termination, load balancing, and static file serving), Docker containers for service isolation (each microservice in its own container with defined resource limits), systemd for process management (auto-restart on failure, memory limits, logging), and automated deployment scripts (one command updates the entire system). The deployment is designed for reliability over flashiness — farmers need 99.9% uptime, not the latest deployment technology.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=E-YanBx38Cs",
          caption: "Build a CI/CD pipeline with AWS CodePipeline — training and demo.",
          summary: "A training and demo on building a CI/CD pipeline with AWS CodePipeline. It shows how code changes move through build and deploy steps.",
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
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Kubernetes Documentation",
            url: "https://kubernetes.io/docs/home/",
            note: "The official docs - concepts, workloads and operators for running containerized ag services.",
          },
          {
            label: "Kubernetes - Production environment setup",
            url: "https://kubernetes.io/docs/setup/production-environment/",
            note: "Hardening and deployment guidance for running clusters in production, not just locally.",
          },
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
                "Farmers don't care about uptime",
                "99.9% is the legal minimum",
                "99.99% is impossible",
                "99.9% allows ~8.7 hours of downtime per year — sufficient for maintenance windows, while 99.99% requires expensive redundancy that doesn't justify the cost for most agricultural services",
              ],
              answerIndex: 3,
            },
            {
              question: "Why do sensor data staleness alerts have a 5-minute warning but 15-minute critical threshold?",
              options: [
                "5 minutes indicates possible connectivity issues (may self-resolve), while 15 minutes indicates a real problem requiring field intervention",
                "Alerts are arbitrary",
                "Sensors only work in the morning",
                "Sensors only update every 15 minutes",
              ],
              answerIndex: 0,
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
                "It only works for web applications",
                "It is the cheapest deployment method",
                "A failed deployment during planting season could prevent thousands of farmers from accessing time-sensitive recommendations — instant rollback is critical",
                "It requires less testing",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Mobile App Development for Agriculture",
      objectives: [
        "Remember — list the features a farm app needs: offline mode, sensors, and maps.",
        "Understand — explain why offline-first design matters in areas of poor connectivity.",
        "Apply — design an app flow for a field worker collecting data.",
        "Analyze — choose between native, hybrid, and web approaches for a use case.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The AgroAI mobile app uses Flutter/Dart for cross-platform deployment (Android and iOS from a single codebase). Flutter compiles to native ARM machine code, providing performance comparable to platform-specific development while reducing code duplication by 50-70%. The app architecture follows a clean separation: presentation layer (Flutter widgets), business logic layer (state management with Riverpod), data layer (API client with offline caching), and platform layer (camera, GPS, local storage). This separation makes the app testable, maintainable, and responsive to changing requirements.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=1xipg02Wu8s",
          caption: "Flutter basic training — a 12-minute bootcamp.",
          summary: "A 12-minute Flutter bootcamp for beginners. It shows how to build a simple mobile app with Flutter.",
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
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "React Native - official documentation",
            url: "https://reactnative.dev/",
            note: "Cross-platform mobile framework for building farm apps from one codebase.",
          },
          {
            label: "Flutter - official documentation",
            url: "https://docs.flutter.dev/",
            note: "Alternative cross-platform toolkit - widgets, state and device sensor integration.",
          },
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
                "It is required by law everywhere",
                "It reduces battery usage",
                "It looks better",
                "Agricultural screens are viewed in direct sunlight where standard contrast is insufficient — AAA ensures readability in extreme lighting",
              ],
              answerIndex: 3,
            },
            {
              question: "What happens when a farmer takes a disease photo offline?",
              options: [
                "The INT8 EfficientNet model runs locally on the device (50-80ms), provides diagnosis immediately, and queues the result for server sync when connectivity returns",
                "The app crashes",
                "The photo is sent via SMS",
                "The photo is deleted",
              ],
              answerIndex: 0,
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
                "Require WiFi for all operations",
                "Cache everything permanently",
                "Clearly indicate data freshness ('Last updated: 2h ago') so farmers never act on stale information without knowing it",
                "Disable all features offline",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Scaling & Production Operations",
      objectives: [
        "Remember — name the scaling levers: load, data, and team.",
        "Understand — explain how bottlenecks move as a system grows.",
        "Apply — plan capacity and monitoring for a growing user base.",
        "Evaluate — judge when to scale vertically, horizontally, or redesign.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Scaling from prototype to production requires addressing four dimensions: (1) Concurrent connections — handling 1,000+ simultaneous sensor connections during peak hours; (2) API throughput — processing 500+ recommendation requests per minute during planting season; (3) Storage growth — time-series sensor data grows 1-10 GB per month depending on sensor count and polling frequency; (4) ML serving latency — disease detection under 2 seconds, crop recommendation under 1 second, even during traffic spikes. Each dimension requires a different scaling strategy.",
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=EWS_CIxttVw",
          caption: "Scalability simply explained in 10 minutes.",
          summary: "A 10-minute explainer on scalability. It covers what it means for a system to scale and the main ways to handle more users or data.",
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
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "Grafana (GitHub)",
            url: "https://github.com/grafana/grafana",
            note: "Open-source dashboards and alerting used to watch service health and field-sensor pipelines.",
          },
          {
            label: "Prometheus - open-source monitoring",
            url: "https://prometheus.io/",
            note: "Time-series metrics and alerting - the standard backbone for production farm platforms.",
          },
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
                "It saves computational resources",
                "It is faster than real-time inference",
                "Cached recommendations are always more accurate",
                "A stale but reasonable recommendation is better than no recommendation — farmers need guidance even during system issues, but must be warned the data may be outdated",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the expected cost savings from seasonal scaling vs flat-rate infrastructure?",
              options: [
                "30-40% savings by scaling from 2 instances off-season to 8 during planting, then back down",
                "70-80% savings",
                "No savings — costs are fixed",
                "5-10% savings",
              ],
              answerIndex: 0,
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
                "More colorful dashboards",
                "Better app ratings",
                "Continuous model performance tracking by correlating user feedback with model predictions — identifying systematic errors for retraining",
                "Faster API responses",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
    {
      title: "Satellite Data Integration for Smart Agriculture",
      objectives: [
        "Remember — list the satellite data sources used in agriculture: Sentinel, Landsat, and MODIS.",
        "Understand — explain the pipeline from raw imagery to vegetation indices.",
        "Apply — select an index such as NDVI or NDWI for a specific farm question.",
        "Analyze — interpret a time series of an index to detect field problems.",
      ],
      content: [
        {
          type: "paragraph",
          text: "Integrating satellite and remote sensing data transforms smart agriculture systems from field-level monitoring to regional intelligence. NASA, ESA, and commercial providers offer petabytes of free and low-cost satellite imagery that, when processed through cloud-based pipelines, provide crop health maps, soil moisture estimates, and yield predictions at scales impossible with ground sensors alone. This module covers the satellite data ecosystem, processing pipelines, and how to integrate remote sensing into your smart agriculture architecture."
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=E1otyRtbV38",
          caption: "Downloading Sentinel-2 satellite images and calculating NDVI in QGIS.",
          summary: "A QGIS tutorial on downloading Sentinel-2 satellite images and calculating NDVI. It shows how to find images and map vegetation health for a field.",
        },
        {
          type: "paragraph",
          text: "Key Satellite Data Sources: (1) Sentinel-2 (ESA, free) — 10m resolution, 5-day revisit, 13 spectral bands including red-edge for vegetation health; (2) Landsat 8/9 (NASA/USGS, free) — 30m resolution, 16-day revisit, thermal band for surface temperature; (3) MODIS (NASA, free) — 250m-1km resolution, daily revisit, 20+ years of continuous data; (4) Planet Labs ($100-500/mo) — 3-5m resolution, daily revisit, commercial high-res; (5) Sentinel-1 SAR (ESA, free) — radar imagery that works through clouds and at night, critical for tropical regions with persistent cloud cover."
        },
        {
          type: "paragraph",
          text: "Processing Pipeline Architecture: Raw satellite data → Atmospheric correction (sen2cor for Sentinel-2) → Cloud masking (Fmask or s2cloudless) → Band math (vegetation indices) → Temporal compositing (16-day or monthly) → Spatial aggregation (field-boundary zonal stats) → ML feature engineering → Integration with ground sensor data. The pipeline runs on cloud compute (Google Earth Engine, AWS, or Azure) and outputs GeoJSON features per field that your API can serve to the dashboard."
        },
        {
          type: "paragraph",
          text: "Vegetation Indices for Crop Monitoring: NDVI = (NIR - Red) / (NIR + Red) — general crop vigor; NDRE = (NIR - RedEdge) / (NIR + RedEdge) — sensitive to chlorophyll content in dense canopies; SAVI = ((NIR - Red) / (NIR + Red + L)) × (1 + L) — soil-adjusted for sparse crops (L=0.5); EVI = 2.5 × (NIR - Red) / (NIR + 6×Red - 7.5×Blue + 1) — less saturated than NDVI in dense vegetation. Each index reveals different aspects of crop health and maps directly to irrigation, fertilization, and pest management decisions."
        },
        {
          type: "paragraph",
          text: "Integration with Ground Sensors: Satellite data provides spatial coverage but limited temporal resolution (5-16 day revisit). Ground sensors provide continuous temporal data but limited spatial coverage. The optimal architecture combines both: ground sensors calibrate satellite readings at point locations, while satellite data interpolates sensor readings across entire fields. Use sensor data for real-time alerts and satellite data for weekly/monthly trend analysis. Kalman filtering or Gaussian process regression optimally blends both sources."
        },
        {
          type: "paragraph",
          text: "Cloud-Native Processing Options: (1) Google Earth Engine (GEE) — server-side processing of petabytes, Python/JS API, free for research; (2) Open Data Cube — open-source stack (Python, xarray, Dask) for self-hosted analysis; (3) AWS S3 + Lambda — event-driven processing on new satellite scenes; (4) Microsoft Planetary Computer — STAC-compliant access to petabytes of environmental data. GEE is the fastest path to production — it handles atmospheric correction, cloud masking, and temporal compositing with 2-3 lines of code."
        },
        {
          type: "code",
          text: "Satellite Data Integration Architecture:\n──────────────────────────────────────────────────────\nData Sources          Processing          Integration\n──────────────────────────────────────────────────────\nSentinel-2 (10m)  ─→ Atmospheric corr. ─→ NDVI/NDRE maps\nLandsat 8/9 (30m) ─→ Cloud masking     ─→ Thermal maps\nMODIS (250m)      ─→ Temporal composit. ─→ Season trends\nSentinel-1 SAR    ─→ Speckle filter    ─→ Cloud-penetrating\nPlanet (3m)       ─→ Cloud-free comp.  ─→ High-res details\n──────────────────────────────────────────────────────\n         │                    │                    │\n         ▼                    ▼                    ▼\n  Cloud Storage        GEE / OpenDC       Ground Sensors\n  (S3/GCS)            (Processing)        (IoT Network)\n         │                    │                    │\n         └────────────────────┼────────────────────┘\n                              ▼\n                    Field-Level Features\n                    (GeoJSON per field)\n                              │\n                              ▼\n                    Smart Ag API + Dashboard\n──────────────────────────────────────────────────────\n\nProcessing Timeline:\n  Day 0:    Satellite scene captured\n  Day 0-1:  Atmospheric correction + cloud masking\n  Day 1-2:  Vegetation index calculation\n  Day 2-3:  Temporal compositing + feature extraction\n  Day 3:    Integrated features served via API\n\nCost Comparison:\n  Google Earth Engine    Free (research) / pay-per-use\n  AWS S3 + Lambda        ~$50-200/mo for daily processing\n  Planet Labs            $100-500/mo for commercial high-res\n  Open Data Cube         Free (self-hosted, ~$200/mo compute)",
        },
        {
          type: "list",
          items: [
            "Sentinel-2 provides free 10m imagery every 5 days — the backbone of most smart agriculture satellite systems.",
            "NDVI measures general crop vigor; NDRE is better for dense canopies; SAVI compensates for soil background in sparse crops.",
            "Combine satellite (spatial coverage) with ground sensors (temporal frequency) using Kalman filtering for optimal monitoring.",
            "Google Earth Engine handles atmospheric correction and cloud masking in 2-3 lines of code — fastest path to production.",
            "Sentinel-1 SAR radar data works through clouds — critical for tropical agriculture with persistent cloud cover.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "ESA Copernicus - Sentinel Data Access",
            url: "https://sentinels.copernicus.eu/sentinel-data-access",
            note: "Free and open access to Sentinel-1/2 imagery - the satellite data layer for crop monitoring.",
          },
          {
            label: "Google Earth Engine - developers site",
            url: "https://developers.google.com/earth-engine",
            note: "Planetary-scale analysis platform: pull NDVI and land data straight into your pipeline.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Satellite Data Integration",
          passPercent: 70,
          questions: [
            {
              question: "Why combine satellite data with ground sensor data instead of using either alone?",
              options: [
                "Satellite data is always more accurate",
                "Satellites provide spatial coverage but limited revisit frequency; ground sensors provide continuous temporal data but limited spatial coverage — combining both gives the best of both worlds",
                "Ground sensors are too expensive",
                "They provide the same information",
              ],
              answerIndex: 1,
            },
            {
              question: "Why is Sentinel-1 SAR data critical for tropical agriculture?",
              options: [
                "It is cheaper than optical data",
                "SAR data is easier to process",
                "It has higher resolution than optical satellites",
                "Radar imagery penetrates clouds and works at night — essential in tropical regions with persistent cloud cover that blocks optical satellites",
              ],
              answerIndex: 3,
            },
            {
              question: "What is the difference between NDVI and NDRE?",
              options: [
                "NDVI uses the red band for general vigor; NDRE uses the red-edge band which is more sensitive to chlorophyll in dense canopies where NDVI saturates",
                "NDRE is always more accurate",
                "NDVI is used for forests, NDRE for crops",
                "They measure the same thing",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the typical latency from satellite scene capture to API-ready features?",
              options: [
                "Real-time (seconds)",
                "1-3 days (atmospheric correction, cloud masking, index calculation, and feature extraction)",
                "1-2 weeks",
                "1 month",
              ],
              answerIndex: 1,
            },
          ],
        },
      ],
    },
    {
      title: "Open-Source Agriculture Tools & Datasets",
      objectives: [
        "Remember — name the main open-source farm tools and datasets.",
        "Understand — explain the trade-offs of building on open tools versus commercial platforms.",
        "Apply — pick an open tool such as FarmOS, QGIS, or PlantVillage for a task.",
        "Evaluate — judge when an open-source stack beats a commercial subscription.",
      ],
      content: [
        {
          type: "paragraph",
          text: "The open-source agriculture ecosystem provides hundreds of tools, datasets, and frameworks that dramatically accelerate smart agriculture development. Knowing which tools exist — and when to use them — saves months of redundant work. This module surveys the most impactful open-source resources organized by smart agriculture layer: data collection, processing, modeling, and application."
        },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=PXk6YkGv8H0",
          caption: "How farmers use open-source data to manage and benefit from their soil.",
          summary: "An FT Food Revolution video on farmers using open-source data. It shows how shared data helps farmers manage soil and improve their operations.",
        },
        {
          type: "paragraph",
          text: "IoT & Data Collection: (1) FarmOS — web-based farm management with sensor integration, record keeping, and API access; (2) Tania — lightweight farm management in Go with Vue.js frontend; (3) OpenMQTTGateway — universal IoT gateway supporting 50+ sensor protocols (LoRa, Zigbee, BLE); (4) ESPHome — firmware for ESP32/ESP8266 sensor nodes with MQTT integration; (5) LibreSensor — open-source soil sensor hardware designs with BOM under $20. For smart agriculture, these tools provide the sensor infrastructure layer without proprietary vendor lock-in."
        },
        {
          type: "paragraph",
          text: "Remote Sensing & GIS: (1) QGIS — full-featured desktop GIS for spatial analysis, field mapping, and satellite image processing; (2) Google Earth Engine — cloud-based processing of petabytes of satellite data with Python/JS API; (3) Open Data Cube — open-source stack (Python, xarray, Dask) for self-hosted satellite data analysis; (4) rasterio — Python library for reading/writing geospatial raster data; (5) GDAL — the Swiss Army knife of geospatial data format conversion. These tools form the backbone of any satellite data processing pipeline."
        },
        {
          type: "paragraph",
          text: "ML & Crop Modeling: (1) scikit-learn — classical ML for tabular soil/crop data; (2) PyTorch/TensorFlow — deep learning for disease detection from images; (3) OpenCrop — plant disease datasets with 80K+ images across 38 classes; (4) PlantVillage — 50K+ annotated images of healthy and diseased crops; (5) FAOSTAT — 50 years of global agricultural production data; (6) ISRIC SoilGrids — global soil property maps at 250m resolution. These datasets and tools enable building crop recommendation, disease detection, and yield prediction models from scratch."
        },
        {
          type: "paragraph",
          text: "Farm Management Software: (1) farmOS — most feature-complete open-source FMS with mobile app, API, and plugin ecosystem; (2) Ekylibre — full-ERP for farms (accounting, inventory, traceability) in Ruby on Rails; (3) LiteFarm — community-based FMS with participatory mapping; (4) OpenATM — agricultural technology management for equipment and operations. These platforms provide the application layer that farmers interact with daily, integrating sensor data, satellite insights, and ML recommendations into actionable dashboards."
        },
        {
          type: "paragraph",
          text: "Key Open Datasets for Training Models: Crop Recommendation: Kaggle dataset (2,200 samples, 7 features, 22 crops) — ideal for learning; Plant Disease: PlantVillage (50K+ images, 38 classes) — benchmark dataset for disease detection; Soil Properties: ISRIC SoilGrids (global 250m resolution) — 15 soil properties; Climate: ERA5 (ECMWF, 1979-present) — hourly reanalysis of global climate; Yield Statistics: USDA NASS (1986-present) — county-level crop yields. Starting with these public datasets is faster and more reliable than collecting your own data from scratch."
        },
        {
          type: "code",
          text: "Open-Source Smart Agriculture Stack:\n──────────────────────────────────────────────────────\nLayer              Tools                    Use Case\n──────────────────────────────────────────────────────\n\nIoT & Sensors\n  ESPHome          ESP32 firmware           Field sensor nodes\n  OpenMQTTGateway  Universal gateway        50+ sensor protocols\n  FarmOS           Farm management         Data recording + API\n  LibreSensor      Open HW designs         Soil sensors <$20\n\nRemote Sensing\n  QGIS             Desktop GIS             Spatial analysis\n  Google Earth Engine  Cloud satellite     Petabyte processing\n  rasterio         Raster I/O              GeoTIFF handling\n  GDAL             Format conversion       Universal translator\n\nMachine Learning\n  scikit-learn     Classical ML            Tabular crop data\n  PyTorch          Deep learning           Disease detection\n  PlantVillage     Dataset (50K+ images)   Disease benchmark\n  OpenCrop         Dataset (80K+ images)   38 crop classes\n\nData & Statistics\n  FAOSTAT          Global production       50 years of data\n  SoilGrids        Global soil maps        250m resolution\n  ERA5             Climate reanalysis      Hourly since 1979\n  USDA NASS        US crop yields          County-level\n\nFarm Management\n  farmOS           Full FMS + mobile       Most complete OSS\n  Ekylibre         Farm ERP (Ruby)         Accounting + trace\n  LiteFarm         Community FMS           Participatory maps",
        },
        {
          type: "list",
          items: [
            "farmOS is the most feature-complete open-source farm management system with mobile app and API.",
            "Google Earth Engine provides free cloud processing of petabytes of satellite data — the fastest path to production.",
            "PlantVillage (50K+ images) and OpenCrop (80K+ images) are the go-to datasets for training crop disease detection models.",
            "ISRIC SoilGrids provides global soil property maps at 250m resolution — essential for crop recommendation systems.",
            "ESPHome + OpenMQTTGateway enables building field sensor networks for under $100 per node.",
          ],
        },
        {
          type: "resources",
          title: "Go deeper",
          items: [
          {
            label: "awesome-agriculture (GitHub)",
            url: "https://github.com/brycejohnston/awesome-agriculture",
            note: "The curated index of open farm software, data formats and tools to reuse.",
          },
          {
            label: "Kaggle - Datasets",
            url: "https://www.kaggle.com/datasets",
            note: "Searchable public datasets for agriculture ML - from crop yields to disease images.",
          },
          ],
        },
        {
          type: "quiz",
          title: "Open-Source Tools & Datasets",
          passPercent: 70,
          questions: [
            {
              question: "What is farmOS and why is it significant for smart agriculture?",
              options: [
                "A machine learning library",
                "A farming video game",
                "The most feature-complete open-source farm management system with sensor integration, mobile app, and API — providing the application layer without vendor lock-in",
                "A satellite processing tool",
              ],
              answerIndex: 2,
            },
            {
              question: "Why start with public datasets like PlantVillage instead of collecting your own data?",
              options: [
                "Private data is illegal",
                "There are no agriculture datasets",
                "Public datasets are always more accurate",
                "Public datasets provide pre-labeled, validated data that enables rapid model prototyping — collecting your own takes months of field work and annotation",
              ],
              answerIndex: 3,
            },
            {
              question: "What makes Google Earth Engine particularly valuable for smart agriculture development?",
              options: [
                "It provides free cloud-based processing of petabytes of satellite data with built-in atmospheric correction and cloud masking — handling the hardest parts of satellite data processing",
                "It is faster than local processing",
                "It only works with Sentinel-2 data",
                "It is the only satellite data source",
              ],
              answerIndex: 0,
            },
            {
              question: "What is the approximate cost of building an open-source field sensor node?",
              options: [
                "$500-1,000",
                "$200-500",
                "Under $100 with ESPHome + LibreSensor designs",
                "$2,000+",
              ],
              answerIndex: 2,
            },
          ],
        },
      ],
    },
  ],
};
