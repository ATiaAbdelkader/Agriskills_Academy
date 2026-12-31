import type { CourseModule } from "./schema";

type ExtraCourse = {
  category: string;
  title: string;
  description: string;
  priceCents: number;
  durationMinutes: number;
  order: number;
  instructor: string;
  instructorTitle: string;
  modules: CourseModule[];
};

export const extraCourse69: ExtraCourse = {
  title: "Agricultural Blockchain & Supply Chain Traceability",
  description: "Use blockchain technology to create transparent, tamper-proof supply chains for agricultural products -- from farm to consumer -- building trust and reducing fraud.",
  category: "AgTech & AI",
  priceCents: 0,
  durationMinutes: 40,
  instructor: "Prof. James Nakamura",
  instructorTitle: "Blockchain & Agricultural Supply Chain Expert",
  order: 69,
  modules: [
    {
      title: "Blockchain Fundamentals for Agriculture",
      objectives: [
        "Remember — define blockchain and its core properties.",
        "Understand — explain how distributed ledgers provide tamper-evident records.",
        "Apply — identify where blockchain adds value in an agri supply chain.",
        "Evaluate — judge when a simple database beats a blockchain.",
      ],
      content: [
        { type: "paragraph", text: "Blockchain is a distributed, immutable ledger that records transactions across a network of computers. Once data is recorded in a block and added to the chain, it cannot be altered or deleted without the consensus of the network majority. This immutability makes blockchain ideal for agricultural supply chain traceability, where trust between parties is essential and data tampering is a constant risk." },
        { type: "paragraph", text: "Why Agriculture Needs Blockchain: Food fraud costs $40 billion annually worldwide -- from mislabeled olive oil to fake organic certificates. Supply chains involve 5-10 intermediaries between farm and fork, each adding opacity. A 2023 study found 30% of olive oil sold as extra virgin was adulterated. Consumers increasingly demand proof of origin, organic certification, fair trade claims, and environmental sustainability -- yet paper certificates can be forged and word-of-mouth claims are unverifiable. Blockchain provides a single, cryptographically secured, verifiable truth that all parties can trust." },
        { type: "paragraph", text: "How Blockchain Traceability Works: (1) A farmer registers a harvest batch on the blockchain with a unique digital identity (hash). (2) Data is recorded at each stage: harvest (date, field, farmer), processing (facility, date, quality tests), transport (GPS route, temperature, humidity), retail (receipt date, shelf placement). (3) Each new record is cryptographically linked to the previous block -- changing any past record would invalidate all subsequent blocks, making tampering mathematically infeasible. (4) Consumers scan a QR code on packaging to see the complete, verified journey from farm to shelf. (5) Smart contracts can automate payments, certifications, and compliance checks." },
        { type: "paragraph", text: "Blockchain Types for Agriculture: (1) Public permissionless (Ethereum, Polygon): anyone can read/write, fully transparent, but transaction costs ($0.01-0.50 per write) and slow throughput (15-30 transactions/second). (2) Private permissioned (Hyperledger Fabric): only authorized supply chain partners participate, faster (1,000+ TPS), lower cost, privacy-preserving, but less decentralized. (3) Consortium (R3 Corda, Quorum): hybrid model for industry groups -- trusted nodes control validation. (4) Purpose-built agricultural chains (AgriDigital, OpenTeam): abstract blockchain complexity into farmer-friendly interfaces. For most agricultural supply chains, private/consortium chains offer the best balance of cost, speed, and trust." },
        { type: "paragraph", text: "Major Platform Landscape: IBM Food Trust (Hyperledger Fabric, used by Walmart, Carrefour, Nestle, Dole -- reduced Walmart's mango trace time from 7 days to 2.2 seconds). VeChain (used by Walmart China for 100+ product lines, BMW, LVMH). AgriDigital (grain supply chains in Australia -- processed $1.6B in grain transactions on-chain). OpenTeam (open-source agricultural management integrated with blockchain). World Wide Chain (Africa-focused, smallholder farmer traceability). Each platform has different cost structures, geographic coverage, and integration capabilities." },
        { type: "note", tone: "info", text: "The most common mistake in agricultural blockchain adoption is starting with the technology instead of the business problem. Start by asking: which supply chain trust issue costs me the most money? (Food safety recalls? Certification fraud? Price premium verification?) Then match the blockchain solution to that specific problem -- not the other way around." },
        { type: "code", text: "BLOCKCHAIN TYPES FOR AGRICULTURE\n\nType              │ TPS    │ Cost/Tx   │ Privacy │ Best For\n──────────────────┼────────┼───────────┼─────────┼──────────\nPublic (Ethereum) │ 15-30  │ $0.01-0.50│ None    │ Consumer trust\nPublic (Polygon)  │ 7,000  │ $0.001    │ None    │ Low-cost public\nPrivate (Fabric)  │ 1,000+ │ $0.001    │ Full    │ Enterprise\nConsortium        │ 500+   │ $0.005    │ Partial │ Industry group\nAgri-specific     │ 100+   │ $0.002    │ Config  │ Agriculture\n\nFOOD FRAUD AND TRUST DEFICIT\n──────────────────────────────\nProblem              │ Annual Cost  │ How Blockchain Helps\n─────────────────────┼──────────────┼─────────────────────\nFood fraud (global)  │ $40 billion  │ Immutable origin proof\nCertification fraud  │ $5-8 billion │ On-chain verification\nRecall inefficiency  │ $10 billion  │ Instant batch tracking\nSupply chain opacity │ $15 billion  │ End-to-end visibility\nTraceability gaps    │ $8 billion   │ Complete chain of custody\n\nIBM FOOD TRUST IMPACT (Walmart case study)\n──────────────────────────────────────────\nMetric                │ Before      │ After Blockchain\n──────────────────────┼─────────────┼─────────────────\nMango trace time      │ 7 days      │ 2.2 seconds\nRecall scope          │ Whole store │ Specific batch\nConsumer trust        │ Low         │ High (QR verification)\nSupplier onboarding   │ 12 months   │ 3 months" },
        { type: "video", caption: "Blockchain for agriculture — part 1, the fundamentals.", url: "https://www.youtube.com/watch?v=yq47hEwg3Iw", summary: "Part one of a series on blockchain for agriculture. It covers the fundamentals of how blockchain works and why it matters for farms." },
        { type: "video", caption: "Blockchain in the food supply chain — how it works.", url: "https://www.youtube.com/watch?v=r0pv7e1oLPo", summary: "An explainer on blockchain in the food supply chain. It shows how the technology records and tracks food as it moves." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "UNDP Blockchain for Agri-Food Traceability",
        url: "https://www.undp.org/publications/blockchain-agri-food-traceability",
        note: "Blockchain potential for SDGs in agri-food sector.",
        },
        {
        label: "Yao 2022 Ethereum Traceability (91 cit.)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9103666/",
        note: "Recording and tracing data in the supply chain.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much does food fraud cost globally per year, and what types of fraud are most common?", options: ["$400 billion -- mostly grain trading fraud", "$4 trillion -- all food is fraudulent", "$4 billion -- mainly expiration date tampering", "$40 billion annually -- mislabeled olive oil, fake organic certificates, adulterated spices, origin fraud"], answerIndex: 3 },
          { question: "What is the key difference between public and private blockchain for agricultural supply chains?", options: ["Public is fully transparent but has higher costs and lower throughput; private/permissioned is faster, cheaper, and privacy-preserving for business supply chains", "Private chains are illegal", "They are identical", "Public is always better"], answerIndex: 0 },
          { question: "How did IBM Food Trust improve Walmart's mango traceability?", options: ["No improvement", "Reduced trace time from 7 days to 2.2 seconds, enabling targeted recalls of specific batches instead of entire stores", "Made mangoes cheaper", "Eliminated the need for food safety inspections"], answerIndex: 1 },
          { question: "What is the most common mistake in agricultural blockchain adoption?", options: ["Going too slow", "Using Hyperledger Fabric", "Starting with the technology instead of the business problem -- start by identifying which trust issue costs the most money", "Using QR codes"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Implementing Traceability Systems",
      objectives: [
        "Remember — describe how blockchain supports food traceability.",
        "Understand — explain how lot data becomes a chain of custody record.",
        "Apply — design a traceability flow from farm to retail.",
        "Evaluate — judge a traceability system’s real-world practicality.",
      ],
      content: [
        { type: "paragraph", text: "Traceability architecture connects physical agricultural products to digital records through unique identifiers at every stage. The goal: any product can be traced back to its exact origin (field, farmer, harvest date) within seconds, and forward to every destination it reached. This requires careful system design at the farm gate, during transport, at processing, and at retail." },
        { type: "paragraph", text: "Identification Technologies: (1) QR codes ($0.01-0.05 each): cheapest option, smartphone-readable, store up to 4,296 alphanumeric characters. Best for consumer-facing retail packaging. (2) RFID tags ($0.10-0.50 per tag): read without line-of-sight, batch scanning (100+ tags/second), 10-100 meter range. Best for warehouse/logistics tracking. (3) NFC chips ($0.30-2.00 per chip): tap-to-read, encrypted, harder to clone than QR codes. Best for premium product authentication. (4) GS1 Digital Link: encodes GTIN + batch + serial into a single QR code that resolves to a web URL showing full traceability data. Becoming the global standard for food traceability." },
        { type: "paragraph", text: "Data Standards and Interoperability: GS1 standards provide globally recognized product identification. Each item gets a GTIN (Global Trade Item Number). Events follow the EPCIS (Electronic Product Code Information Services) format: what (product), when (timestamp), where (location), why (business process). The FDA's FSMA Rule 204 (effective January 2026) requires Key Data Elements (KDEs) and Critical Tracking Events (CTEs) for high-risk foods -- GS1/EPCIS is the approved standard. Adopting these standards ensures interoperability across supply chain partners worldwide." },
        { type: "paragraph", text: "IoT Integration for Automated Data Capture: Manual data entry is slow, error-prone, and creates trust gaps. Automated capture: (1) GPS trackers on transport vehicles (real-time location, route history, geofence alerts). (2) Temperature/humidity loggers in cold chain (record every 5-15 minutes, alert on excursion). (3) Weighbridge scales with blockchain integration (automatic weight + batch ID recording). (4) Spectroscopic quality sensors (NIR at processing -- Brix, moisture, protein content written to chain). (5) Drone overflight verification (satellite/drone imagery proving field conditions and harvest timing). Each sensor signs data with a cryptographic key, creating a tamper-evident chain from field to shelf." },
        { type: "paragraph", text: "Consumer Interface Design: The QR code scan experience determines whether traceability drives value. Best practices: (1) Show farm photo and farmer name within 2 seconds of scan (human connection). (2) Display an interactive timeline (harvest -> processing -> transport -> store) with dates, photos, and certifications at each stage. (3) Include environmental metrics (food miles traveled, carbon footprint, water used). (4) Provide verification badge (blockchain-verified checkmark) to distinguish from self-reported claims. (5) Mobile-optimized design (60%+ of scans happen on phones in-store). Companies using consumer-facing traceability see 15-30% increase in repeat purchases and 10-20% price premium tolerance." },
        { type: "paragraph", text: "Integration with Existing Systems: Most farms already use management software (farmOS, Granular, Agworld). The traceability layer must pull data from these systems, not replace them. API integration approach: farm management software writes harvest records to the traceability platform via REST API. Transport companies push GPS/temperature data via IoT gateways. Processing facilities connect LIMS (Laboratory Information Management Systems) for quality test results. Retail inventory systems confirm receipt. Each integration point adds a verified data layer to the product's blockchain record." },
        { type: "note", tone: "info", text: "Start with a proof of concept on one high-value product line before scaling to your full operation. Use a free blockchain explorer (Etherscan for Ethereum/Polygon, Hyperledger Explorer for Fabric) to create test records. A 3-month pilot on 100 units teaches more about your specific traceability challenges than any amount of planning." },
        { type: "code", text: "TRACEABILITY SYSTEM ARCHITECTURE\n\nFARM GATE (data input)\n──────────────────────\n1. QR code/NFC tag generated per batch\n2. Harvest data recorded: field GPS, date, farmer, crop, weight\n3. Quality test results attached (Brix, moisture, pesticide screen)\n4. Photo evidence of harvest conditions\n\nTRANSPORT (automated capture)\n──────────────────────────────\n1. GPS tracker on vehicle (location every 5 min)\n2. Temperature logger (every 15 min, alert on excursion)\n3. Humidity sensor (continuous)\n4. ETA calculated and shared with buyer\n\nPROCESSING (quality verification)\n──────────────────────────────────\n1. Receiving weight verified against shipment record\n2. Quality re-test (NIR scan, lab analysis)\n3. Batch split events recorded\n4. Processing conditions logged (wash, sort, pack)\n\nRETAIL (consumer interface)\n─────────────────────────────\n1. QR code scan shows complete journey\n2. Interactive timeline with photos\n3. Blockchain verification badge\n4. Environmental metrics (food miles, carbon)\n\nDATA STANDARDS (GS1/EPCIS)\n─────────────────────────────\nGTIN: Global Trade Item Number (product identity)\nBatch/Lot: Production batch identifier\nSerial: Individual unit identifier\nEvent: What + When + Where + Why\n\nINTEGRATION MAP\n─────────────────\nFarm SW --> REST API --> Traceability Platform\nIoT Sensors --> MQTT/Cellular --> Data Lake --> Blockchain\nQuality Lab --> LIMS API --> Verification Layer\nRetail POS --> Inventory API --> Consumer Portal" },
        { type: "video", caption: "The benefits of traceability in supply chains — a University of Cambridge explainer.", url: "https://www.youtube.com/watch?v=BlSsAI2V7g8", summary: "A University of Cambridge explainer on the benefits of traceability in supply chains. It shows how tracking products improves trust and safety." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Mokgomola 2024 Smart Contracts for Ag SC (21 cit.)",
        url: "https://www.sciencedirect.com/science/article/pii/S1877050924011657",
        note: "Ethereum-based framework for agri-food supply chains.",
        },
        {
        label: "Ellahi 2023 Blockchain Frameworks (292 cit.)",
        url: "https://www.mdpi.com/2304-8158/12/16/3026",
        note: "IoT layer with RFID and sensors for traceability data.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What identification technology is most cost-effective for consumer-facing retail packaging?", options: ["NFC chips ($0.30-2.00 each)", "Barcodes (no blockchain link)", "RFID tags ($0.10-0.50 each)", "QR codes ($0.01-0.05 each) -- cheapest, smartphone-readable, storing full traceability URLs"], answerIndex: 3 },
          { question: "What global data standard is required by the FDA's FSMA Rule 204 for high-risk food traceability?", options: ["GS1/EPCIS format -- provides globally recognized product identification and standardized event recording", "CSV spreadsheet format", "Blockchain-native format only", "ISO 9001 quality standard"], answerIndex: 0 },
          { question: "How does automated IoT data capture improve trust over manual data entry in supply chains?", options: ["It doesn't -- manual is more accurate", "Sensors sign data cryptographically, eliminating human error and creating tamper-evident records that cannot be falsified", "It is slower but more reliable", "IoT only works in labs"], answerIndex: 1 },
          { question: "What consumer experience metrics improve when brands implement visible traceability?", options: ["Only packaging costs increase", "No measurable improvement", "15-30% increase in repeat purchases and 10-20% price premium tolerance from transparent journey display", "Sales decrease due to information overload"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Smart Contracts, Certifications & Market Access",
      objectives: [
        "Remember — define smart contracts and their agricultural uses.",
        "Understand — explain how certification and payment logic automate trade.",
        "Apply — design a smart contract flow for a farm transaction.",
        "Evaluate — judge the legal and practical limits of smart contracts.",
      ],
      content: [
        { type: "paragraph", text: "Smart contracts are self-executing agreements coded on the blockchain that automatically enforce terms when predefined conditions are met. In agriculture, they eliminate paperwork delays, reduce disputes, and enable trustless transactions between parties who may never meet. Example: a smart contract that automatically releases payment to a farmer when IoT sensors confirm the shipment maintained cold chain (temperature <4 C for the entire journey) and the buyer's quality inspection passes -- no manual approval needed." },
        { type: "paragraph", text: "Smart Contract Use Cases in Agriculture: (1) Automated payment on delivery: payment releases when GPS confirms shipment arrival + weight verification + quality test pass. Reduces payment cycles from 30-90 days to instant. (2) Parametric crop insurance: payout triggers automatically when weather station data shows rainfall below threshold or temperature above critical level -- no claims adjuster needed, payout within 72 hours. (3) Quality-based pricing: price adjusts automatically based on measured quality (sugar content, size grade, freshness score from sensor data). (4) Certification renewal: organic/fair trade status verified on-chain; expired certifications automatically flag non-compliant products. (5) Carbon credit issuance: sequestration data from soil sensors triggers automatic credit generation when verified by oracle." },
        { type: "paragraph", text: "Digital Certifications: Organic, fair trade, Rainforest Alliance, and sustainability certifications recorded on blockchain become tamper-proof and instantly verifiable. Process: (1) Inspector records audit results on-chain with digital signature. (2) Certification status is stored as a verifiable credential (W3C standard). (3) Any buyer, regulator, or consumer can verify certification status by scanning the product QR code. (4) Expiration dates trigger automatic alerts. (5) Non-compliant events (pesticide detection, policy violations) immediately revoke certification status. Benefit: reduces certification fraud (estimated 20-30% of organic labels are fraudulent in some markets) and cuts verification time from weeks to seconds." },
        { type: "paragraph", text: "Market Access for Smallholders: Blockchain traceability enables smallholder farmers to access premium markets that previously required expensive third-party certification. Verified provenance opens doors to: (1) High-end restaurants that pay 20-40% premiums for documented single-origin products. (2) Export markets requiring phytosanitary traceability (EU, US, Japan). (3) Organic and specialty retailers who need proof to justify shelf placement. (4) Direct-to-consumer channels (farmers markets, CSAs) where story-driven purchasing commands premium prices. Agricultural cooperatives can aggregate smallholder production on-chain, meeting minimum volume requirements for export contracts while maintaining individual farm-level traceability." },
        { type: "paragraph", text: "Tokenized Agricultural Assets: Emerging platforms tokenize agricultural commodities -- each digital token represents a verified unit of grain, coffee, or cocoa at a specific quality level and origin. Farmers can sell forward before harvest (reducing price risk), and buyers can trace exactly what they purchased. Examples: Coffee tokens (each token = 1 kg of verified single-origin Arabica), grain tokens (each token = 1 bushel of certified organic wheat), cocoa tokens (each token = 1 kg of Fair Trade certified cocoa). Token markets enable 24/7 trading, fractional ownership, and transparent price discovery. Challenges: regulatory uncertainty, volatility, and the need for physical commodity backing." },
        { type: "note", tone: "info", text: "Smart contracts are only as reliable as the data they receive. A cold-chain payment contract is useless if the temperature sensor is poorly calibrated or misplaced. Always pair smart contracts with validated IoT data sources (the oracle problem) and include dispute resolution mechanisms for edge cases." },
        { type: "code", text: "SMART CONTRACT EXAMPLE: COLD CHAIN PAYMENT\n\nContract Logic (simplified):\nIF shipment.arrival_confirmed\n  AND temp_logger.max_temp <= 4C throughout transit\n  AND temp_logger.min_temp >= 0C throughout transit\n  AND quality_test.passed == true\n  AND buyer.inspection.approved == true\nTHEN\n  release_payment(farmer_wallet, amount)\n  emit PaymentReleased(farmer_id, batch_id, amount)\nELSE IF temp_excursion_detected\n  THEN calculate_deduction(excursion_severity)\n  release_payment(farmer_wallet, amount - deduction)\n  flag_batch_for_review(batch_id)\n\nSMART CONTRACT USE CASES\n──────────────────────────\nUse Case             │ Trigger           │ Outcome\n─────────────────────┼───────────────────┼─────────────\nPayment on delivery  │ GPS + weight + QA │ Instant payment\nParametric insurance │ Weather data      │ Auto-payout\nQuality pricing      │ NIR/scanner data  │ Dynamic price\nCertification check  │ Audit record      │ Status verify\nCarbon credit        │ Soil sensor data  │ Auto-issuance\n\nCERTIFICATION FRAUD REDUCTION\n\nMarket          │ Fraud Rate (pre) │ Fraud Rate (post-chain)\n────────────────┼──────────────────┼────────────────────────\nOrganic labels  │ 20-30%           │ <2%\nFair trade      │ 15-20%           │ <3%\nOrigin claims   │ 25-35%           │ <5%\nQuality grades  │ 10-15%           │ <2%" },
        { type: "video", caption: "Blockchain for food traceability in supply chains.", url: "https://www.youtube.com/watch?v=C1xjNH7mbyA", summary: "A video on blockchain for food traceability in supply chains. It shows how blockchain records food from farm to shelf." },
        { type: "video", caption: "Smart contracts — simply explained.", url: "https://www.youtube.com/watch?v=ZE2HxTmxfrI", summary: "A short explainer on smart contracts. It explains what smart contracts are and how they run on a blockchain." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "ResearchGate Smart Contract-Based SC Traceability",
        url: "https://www.researchgate.net/publication/348361939",
        note: "Consortium and smart contracts tracking workflow.",
        },
        {
        label: "Wiley Secure Decentralized Agri-Food SC",
        url: "https://onlinelibrary.wiley.com/doi/10.1002/ett.70188",
        note: "Private Ethereum 2.0 for transparent agri-food supply chain.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is a smart contract in the context of agricultural supply chains?", options: ["A contract with a blockchain lawyer", "A software license for farm equipment", "A paper contract scanned into a computer", "A self-executing agreement coded on blockchain that automatically releases payment when IoT sensors confirm conditions are met"], answerIndex: 3 },
          { question: "How does blockchain reduce certification fraud in organic and fair trade markets?", options: ["Certifications recorded on-chain become tamper-proof and instantly verifiable -- reducing organic label fraud from 20-30% to under 2%", "It makes certifications more expensive", "It replaces all certifications with blockchain", "It doesn't reduce fraud"], answerIndex: 0 },
          { question: "How do smart contracts improve payment timing for smallholder farmers?", options: ["Payments take longer due to verification", "Payments release instantly when delivery conditions are confirmed -- reducing cycles from 30-90 days to instant", "Smart contracts eliminate payments", "Payments are only made monthly"], answerIndex: 1 },
          { question: "What is tokenized agricultural commodities and what problem does it solve?", options: ["NFTs of farm equipment", "Digital art about farming", "Each token represents verified grain/coffee/cocoa at specific quality and origin, enabling forward selling before harvest and transparent price discovery", "Cryptocurrency for buying seeds"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Blockchain Platforms & Tools for Agriculture",
      objectives: [
        "Remember — name the blockchain platforms used in agriculture.",
        "Understand — explain how platform choice affects cost and interoperability.",
        "Apply — select a platform approach for a traceability project.",
        "Evaluate — compare permissioned and public chains for farm data.",
      ],
      content: [
        { type: "paragraph", text: "Choosing the right blockchain platform is a critical architectural decision. Public blockchains (Ethereum, Polygon) offer maximum transparency and censorship resistance but charge per-transaction fees and have limited throughput. Enterprise frameworks (Hyperledger Fabric) provide permissioned networks where only supply chain partners participate -- faster, cheaper, and privacy-preserving. Purpose-built agricultural platforms (AgriDigital, OpenTeam) abstract blockchain complexity into farmer-friendly interfaces." },
        { type: "paragraph", text: "Platform Comparison for Agriculture: (1) Hyperledger Fabric: most widely used enterprise blockchain. Private/permissioned, 1,000+ TPS, near-zero transaction cost, channels for data privacy between competitor partners. Used by IBM Food Trust (Walmart, Carrefour, Nestle). Best for: large supply chains with known partners. (2) Polygon (Ethereum L2): public, 7,000 TPS, $0.001/transaction, inherits Ethereum security. Best for: consumer-facing transparency where public verifiability matters. (3) VeChain ToolChain: purpose-built for supply chain, 10,000+ TPS, $0.01-0.10/transaction, NFC/QR integration. Used by Walmart China, BMW. Best for: Asian markets, luxury authentication. (4) AgriDigital: Australian grain-focused platform, processed $1.6B in grain transactions. Best for: grain/commodity supply chains. (5) OpenTeam: open-source, community-governed, integrates with farmOS. Best for: smallholder cooperatives, regenerative verification." },
        { type: "paragraph", text: "Evaluation Criteria for Platform Selection: (1) Transaction cost at your expected volume (100 transactions/month vs. 10,000 have very different economics). (2) Integration with existing systems (API availability, ERP/farm software connectors). (3) Data ownership and privacy (who controls the data? can competitors see your volumes?). (4) Offline capability (rural farms may have intermittent connectivity -- platform must cache and sync). (5) Exit portability (can you export your data if you switch providers?). (6) Buyer adoption (do your target buyers already recognize and accept this platform?). (7) Regulatory compliance (does the platform meet FDA FSMA 204, EU Farm to Fork requirements?)." },
        { type: "paragraph", text: "Cost Analysis: Platform costs fall into three categories: (1) Setup: one-time integration ($5,000-50,000 depending on complexity). (2) Per-transaction: $0.001-0.50 per blockchain write (varies by platform and volume). (3) Subscription: $200-2,000/month for SaaS platforms (includes hosting, support, updates). For a mid-size farm (1,000 batches/year), total annual cost: $3,000-15,000 depending on platform choice. ROI typically achieved within 12-18 months through premium pricing (10-20% increase), waste reduction (5-15%), and market access (new buyers requiring traceability)." },
        { type: "paragraph", text: "Implementation Tools and Stack: (1) Smart contract development: Solidity (Ethereum/Polygon), Go/Java (Hyperledger Fabric). (2) Backend: Node.js/Python APIs connecting farm systems to blockchain. (3) Mobile: React Native or Flutter for QR scanning apps. (4) IoT: MQTT protocol for sensor data, Apache Kafka for event streaming. (5) Storage: IPFS (InterPlanetary File System) for large files (photos, documents) with hash stored on-chain. (6) Identity: W3C Decentralized Identifiers (DIDs) for farmer and facility authentication. (7) Analytics: The Graph for blockchain data indexing and querying." },
        { type: "note", tone: "info", text: "The best platform is the one your buyers already accept. If your retail buyers use IBM Food Trust, join that ecosystem. If your export buyers require VeChain verification, use VeChain. Technical elegance matters less than commercial adoption -- a slightly inferior platform with 10x more buyer recognition will generate more value." },
        { type: "code", text: "BLOCKCHAIN PLATFORM COMPARISON\n\nPlatform        │ Type      │ TPS   │ Cost/Tx │ Privacy │ Best For\n────────────────┼───────────┼───────┼─────────┼─────────┼──────────\nHyperledger     │ Permission│ 1,000+│ ~$0     │ Full    │ Enterprise\nFabric          │           │       │         │         │ supply chain\n\nPolygon         │ Public L2 │ 7,000 │ $0.001  │ None    │ Consumer\n(Ethereum)      │           │       │         │         │ transparency\n\nVeChain         │ Consensus │10,000+│ $0.01   │ Config  │ Asian markets\nToolChain       │           │       │ -0.10   │         │ luxury auth\n\nAgriDigital     │ Consortium│ 500+  │ $0.005  │ Partial │ Grain trade\n\nOpenTeam        │ Open-src  │ Varies│ Minimal │ Full    │ Smallholder\n                │           │       │         │         │ cooperatives\n\nPLATFORM COST ANALYSIS (1,000 batches/year)\n──────────────────────────────────────────────\nCost Component    │ Range      │ Notes\n──────────────────┼────────────┼──────────────\nSetup/integration │ $5-50K     │ One-time\nPer-transaction   │ $1-500/yr  │ Volume dependent\nSubscription      │ $2.4-24K/yr│ SaaS platforms\nTotal annual      │ $3-15K     │ After year 1\n\nEXPECTED ROI\n──────────────\nBenefit                │ Annual Value\n───────────────────────┼─────────────\nPremium pricing (10-20%)│ $10-50K\nWaste reduction (5-15%)│ $5-20K\nNew market access      │ $20-100K\nRecall cost reduction  │ $5-15K\nTotal benefit          │ $40-185K\nPayback period         │ 12-18 months" },
        { type: "video", caption: "Blockchain for the agricultural supply chain.", url: "https://www.youtube.com/watch?v=6ImFBrRuGG0", summary: "A video on blockchain for the agricultural supply chain. It shows how the technology is used in agriculture." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "GitHub AgriChain Smart Contract Platform",
        url: "https://github.com/ac12644/Supply-Chain-Smart-Contract",
        note: "Production-ready blockchain for ag SC management.",
        },
        {
        label: "MDPI Blockchain-Enabled IIoT Architecture",
        url: "https://www.mdpi.com/2076-3417/16/12/6119",
        note: "Smart-contract approach for food and agricultural industries.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why might a food cooperative choose Hyperledger Fabric over Ethereum for supply chain traceability?", options: ["It has no features compared to Ethereum", "Public blockchains are illegal for food traceability", "It is older and therefore more proven", "Permissioned network: cheaper per transaction, faster throughput (1,000+ TPS), privacy-preserving for business-sensitive data"], answerIndex: 3 },
          { question: "What is the most important factor when selecting a blockchain platform for your agricultural supply chain?", options: ["Whether your buyers recognize and accept the platform -- commercial adoption matters more than technical elegance", "Lowest possible cost regardless of features", "Open-source code availability", "Newest technology available"], answerIndex: 0 },
          { question: "What is the typical ROI timeline for a blockchain traceability implementation on a mid-size farm?", options: ["Immediate returns", "12-18 months through premium pricing (10-20%), waste reduction (5-15%), and new market access", "3-5 years minimum", "Never -- it is always a cost center"], answerIndex: 1 },
          { question: "Why is IPFS (InterPlanetary File System) commonly used alongside blockchain for agricultural traceability?", options: ["IPFS is required by law", "It replaces the blockchain entirely", "Blockchain stores the hash for verification while IPFS stores large files (photos, documents) efficiently -- avoiding bloating the chain with large data", "IPFS is faster than blockchain"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "IoT Oracles & Data Integrity at the Farm Edge",
      objectives: [
        "Remember — define an oracle in a blockchain context.",
        "Understand — explain how sensor data moves from the farm to the ledger.",
        "Apply — design a data integrity path from sensor to record.",
        "Evaluate — judge the trustworthiness of sensor-sourced records.",
      ],
      content: [
        { type: "paragraph", text: "Blockchain guarantees data cannot be changed after writing -- but it cannot guarantee the data was true going in. This is the oracle problem: bridging physical reality onto the digital chain. If a farmer manually enters 'organic' into a blockchain but used pesticides, the blockchain faithfully records the lie forever. The solution: automated data capture through IoT sensors that sign and hash readings directly to the ledger, eliminating the human falsification opportunity." },
        { type: "paragraph", text: "Trusted Oracle Architecture: (1) Sensor layer: calibrated IoT devices (temperature loggers, GPS trackers, moisture sensors, spectroscopic analyzers) capture data at the point of generation. (2) Edge gateway: local device aggregates sensor data, adds timestamps, and computes a cryptographic hash (SHA-256) of the data packet. (3) Blockchain write: the hash (not the raw data) is written to the blockchain -- proving the data existed at that time and hasn't been tampered with. (4) Off-chain storage: raw data stored in IPFS or cloud database, linked by the hash. (5) Verification: anyone can retrieve the raw data, recompute the hash, and confirm it matches the on-chain record. This creates an auditable, tamper-evident data trail." },
        { type: "paragraph", text: "Practical Architecture for a Produce Cooperative: (1) Harvest: QR-coded crates scanned at field edge with GPS coordinates, timestamp, and farmer ID. (2) Transport: IoT temperature/humidity sensors in each pallet stream data through cellular gateways (NB-IoT or LoRaWAN) to the cloud platform. (3) Processing: automated weighbridge captures verify shipment weight against blockchain record. Spectroscopic quality scanner (NIR) writes sugar content, moisture, and defect scores. (4) Cold storage: continuous temperature monitoring with automated alerts if excursion detected. (5) Retail: receiving scan confirms delivery, triggers smart contract payment release. Each event is signed by the originating device's cryptographic key -- creating non-repudiation (no one can deny their device produced that data)." },
        { type: "paragraph", text: "Data Integrity Challenges and Mitigations: (1) Sensor drift: temperature sensors can drift 0.5-1 C over 6 months. Mitigation: schedule quarterly calibration against NIST-traceable standards, compare redundant sensors. (2) Power failure: data gaps during outages. Mitigation: battery-backed edge devices with local caching (store up to 72 hours offline, sync when connected). (3) Physical damage: sensors in transport can be bumped, dropped, or submerged. Mitigation: IP67-rated rugged enclosures, redundant sensors per pallet. (4) Human override: staff may try to disconnect sensors during non-compliance. Mitigation: tamper-evident seals, automatic alerts when sensors go offline unexpectedly. (5) Network gaps: rural areas with poor connectivity. Mitigation: store-and-forward architecture, satellite IoT (Starlink, Swarm) for remote areas." },
        { type: "paragraph", text: "Garbage In, Blockchain Forever: The most critical lesson in agricultural blockchain: bad data on-chain is worse than no blockchain at all, because it creates false confidence. Investment priorities: (1) Sensor calibration -- $200-500/year per sensor for professional calibration. (2) Operator training -- 2-4 hours per staff member on proper data entry and sensor handling. (3) Exception handling workflows -- what happens when a sensor fails, a shipment is delayed, or data conflicts arise. (4) Audit procedures -- monthly review of on-chain data for anomalies. Budget 60% of your traceability project time for people and processes, not technology. A well-executed pilot on one product line teaches more than any whitepaper or conference presentation." },
        { type: "note", tone: "warn", text: "Never claim blockchain traceability if your data input is manual. A blockchain that records manually-entered data is just an expensive spreadsheet -- it cannot verify truth, only immutability. The value of blockchain for agriculture comes entirely from automated, sensor-based data capture that eliminates the human falsification opportunity." },
        { type: "code", text: "IoT ORACLE ARCHITECTURE FOR AGRICULTURE\n\nDATA FLOW: Physical Reality -> Blockchain\n\n1. SENSOR LAYER (data generation)\n   Temperature logger: -18 to +60C, +-0.1C accuracy\n   GPS tracker: 2.5m accuracy, 5-min intervals\n   Moisture sensor: 0-100% VWC, +-2% accuracy\n   NIR analyzer: 900-1700nm, Brix/moisture/protein\n\n2. EDGE GATEWAY (data processing)\n   Aggregate sensor readings every 5-15 min\n   Add timestamp + device ID + location\n   Compute SHA-256 hash of data packet\n   Sign with device private key (non-repudiation)\n   Cache locally if offline (up to 72 hrs)\n\n3. BLOCKCHAIN WRITE (immutable record)\n   Store hash on-chain (not raw data)\n   Store raw data on IPFS/cloud (linked by hash)\n   Gas fee: $0.001-0.10 per write\n   Confirmation: 2-15 seconds depending on chain\n\n4. VERIFICATION (anyone can audit)\n   Retrieve raw data from IPFS/cloud\n   Recompute SHA-256 hash\n   Compare with on-chain hash\n   Match = data integrity confirmed\n\nDATA INTEGRITY THREATS & MITIGATIONS\n\nThreat            │ Risk    │ Mitigation\n──────────────────┼─────────┼───────────────────────\nSensor drift      │ Medium  │ Quarterly calibration\nPower failure     │ High    │ Battery backup + cache\nPhysical damage   │ Medium  │ IP67 enclosures + redundant\nHuman override    │ High    │ Tamper-evident + alerts\nNetwork gaps      │ Medium  │ Store-and-forward + satellite\n\nINVESTMENT PRIORITY (budget allocation)\n───────────────────────────────────────\nCategory              │ % of Budget │ Why\n──────────────────────┼─────────────┼──────────────\nPeople & training     │ 40-60%      │ Biggest failure point\nSensor hardware       │ 15-25%      │ Data quality foundation\nPlatform/software     │ 10-20%      │ Running costs\nConnectivity          │ 5-10%       │ Rural access\nContingency           │ 5-10%       │ Unexpected issues" },
        { type: "video", caption: "What are oracles in crypto — how blockchains get real-world data.", url: "https://www.youtube.com/watch?v=uycQ7ReSt_c", summary: "An animated explainer on oracles in crypto. It explains how blockchains get real-world data from outside sources." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Liu 2025 AI+IoT+Blockchain Traceability",
        url: "https://www.sciencedirect.com/science/article/abs/pii/S0924224425000615",
        note: "Integration enhancing food traceability systems.",
        },
        {
        label: "Kolokas 2026 Blockchain IIoT for SC",
        url: "https://www.mdpi.com/2076-3417/16/12/6119",
        note: "IIoT architecture with smart contracts for food industries.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the oracle problem in blockchain-based agricultural traceability?", options: ["Slow internet in rural areas", "QR codes fading in sunlight", "Blockchains predict crop prices", "Ensuring the data written to the chain accurately reflects real-world truth -- blockchain guarantees immutability, not accuracy of input data"], answerIndex: 3 },
          { question: "What is the strongest defense against false data entry in a blockchain traceability system?", options: ["Automated IoT sensor capture with cryptographic signing -- eliminating the human falsification opportunity", "More intermediaries reviewing the data", "Trusting all participants without verification", "Longer blockchains for more security"], answerIndex: 0 },
          { question: "Why should 60% of a traceability project budget go to people and processes rather than technology?", options: ["Technology is cheap", "Operator training, calibration schedules, exception workflows, and audit procedures are the biggest failure points -- bad data on-chain is worse than no blockchain at all", "People are more expensive than sensors", "Technology doesn't matter"], answerIndex: 1 },
          { question: "Why is IPFS used alongside blockchain rather than storing all data directly on-chain?", options: ["IPFS is faster than blockchain for all data types", "IPFS is a type of blockchain", "Blockchain stores the hash for verification while IPFS stores large files (photos, sensor logs) efficiently -- avoiding bloating the chain with large data that increases costs", "IPFS is required by law for food data"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Implementation Roadmap & Cost-Benefit Analysis",
      objectives: [
        "Remember — list the steps of a blockchain implementation.",
        "Understand — explain the costs of building and running a traceability chain.",
        "Apply — build a cost-benefit model for a traceability project.",
        "Create — draft an implementation roadmap for a supply chain.",
      ],
      content: [
        { type: "paragraph", text: "A realistic blockchain traceability rollout takes 12-18 months and follows four phases: discovery (months 1-3), digitization (months 4-8), integration (months 9-14), and optimization (months 15-18). Rushing to full deployment without proving value in a pilot is the most common cause of project failure -- 60% of blockchain supply chain projects that skip piloting are abandoned within 18 months." },
        { type: "paragraph", text: "Phase 1 -- Discovery (Months 1-3): Map your current traceability gaps. Where do you lose visibility? Which supply chain partners are most important? What data do buyers actually want? Select one high-value product line for pilot (highest margin, most traceability-demanding buyer, simplest supply chain). Define success metrics: price premium achieved, recall speed improvement, buyer onboarding time, cost per traceable unit. Budget: $5,000-15,000 (consulting + platform evaluation)." },
        { type: "paragraph", text: "Phase 2 -- Digitization (Months 4-8): Convert paper records to digital. Implement QR code or NFC tagging at farm gate. Set up basic IoT sensors (temperature, GPS) for transport. Create consumer-facing QR scan experience. Run pilot with 1-3 buyer partners. Test end-to-end data flow from harvest to retail. Budget: $15,000-40,000 (hardware + platform + integration)." },
        { type: "paragraph", text: "Phase 3 -- Integration (Months 9-14): Onboard remaining supply chain partners (processors, transporters, retailers). Connect to existing ERP/farm management systems. Implement smart contracts for automated payment and certification verification. Pursue GS1/EPCIS compliance for regulatory readiness. Train all staff on data quality protocols. Budget: $20,000-60,000 (partner onboarding + system integration + training)." },
        { type: "paragraph", text: "Phase 4 -- Optimization (Months 15-18): Analyze pilot data to identify bottlenecks. Scale to additional product lines. Implement advanced features (carbon tracking, dynamic pricing, AI quality prediction). Negotiate premium contracts based on proven traceability. Join industry consortiums for interoperability. Budget: $10,000-30,000 (optimization + scaling)." },
        { type: "paragraph", text: "Cost-Benefit Summary: Total 18-month investment: $50,000-145,000 depending on scale. Expected annual returns: premium pricing ($20,000-100,000), waste reduction ($10,000-40,000), new market access ($30,000-150,000), recall cost reduction ($5,000-20,000). Net annual benefit: $65,000-310,000. Payback period: 8-18 months. Beyond financial returns: enhanced brand reputation, regulatory preparedness (FSMA 204, EU Farm to Fork), and supply chain resilience through better visibility." },
        { type: "note", tone: "info", text: "The FDA's FSMA Rule 204 takes effect January 2026 and requires digital traceability for high-risk foods (leafy greens, tomatoes, tropical fruits, nut butters, certain cheeses). If you supply any of these products to the US market, blockchain traceability is not optional -- it is a regulatory requirement. Starting now gives you 18 months of lead time." },
        { type: "code", text: "18-MONTH IMPLEMENTATION ROADMAP\n\nPHASE 1: DISCOVERY (Months 1-3)\n──────────────────────────────────\nActivities:\n  [ ] Map current traceability gaps\n  [ ] Identify key buyer requirements\n  [ ] Select pilot product line\n  [ ] Evaluate 3 blockchain platforms\n  [ ] Define success metrics\nBudget: $5,000-15,000\n\nPHASE 2: DIGITIZATION (Months 4-8)\n─────────────────────────────────────\nActivities:\n  [ ] Deploy QR/NFC tagging at farm gate\n  [ ] Install IoT sensors (temp, GPS)\n  [ ] Build consumer QR scan experience\n  [ ] Pilot with 1-3 buyer partners\n  [ ] Test end-to-end data flow\nBudget: $15,000-40,000\n\nPHASE 3: INTEGRATION (Months 9-14)\n─────────────────────────────────────\nActivities:\n  [ ] Onboard all supply chain partners\n  [ ] Connect ERP/farm management systems\n  [ ] Implement smart contracts\n  [ ] Achieve GS1/EPCIS compliance\n  [ ] Train all staff on protocols\nBudget: $20,000-60,000\n\nPHASE 4: OPTIMIZATION (Months 15-18)\n──────────────────────────────────────\nActivities:\n  [ ] Analyze pilot data, fix bottlenecks\n  [ ] Scale to additional product lines\n  [ ] Implement advanced features\n  [ ] Negotiate premium contracts\n  [ ] Join industry consortiums\nBudget: $10,000-30,000\n\nCOST-BENEFIT SUMMARY\n─────────────────────\nTotal Investment (18 months): $50,000-145,000\nAnnual Returns:\n  Premium pricing:     $20,000-100,000\n  Waste reduction:     $10,000-40,000\n  New market access:   $30,000-150,000\n  Recall cost savings: $5,000-20,000\n  ─────────────────────────────────\n  Total annual benefit: $65,000-310,000\n  Payback period:       8-18 months\n\nREGULATORY DEADLINES\n─────────────────────\nFSMA Rule 204 (US):   January 2026\nEU Farm to Fork:       2030\nCodex Alimentarius:    Under development\nStart now for 18-month lead time" },
        { type: "video", caption: "Blockchain technology in supply chain — how it works.", url: "https://www.youtube.com/watch?v=aOP3CL-T1NA", summary: "A video on blockchain technology in the supply chain and how it works. It covers how blockchain is implemented in supply chains." },
        {
        type: "resources",
        title: "Go deeper",
        items: [
        {
        label: "Preprints Blockchain in Agriculture",
        url: "https://www.preprints.org/manuscript/202409.1443",
        note: "Transparency and traceability in agricultural food SC.",
        },
        {
        label: "TracEx Blockchain Traceability",
        url: "https://tracextech.com/blockchain-for-food-traceability/",
        note: "Immutable records for food safety and transparency.",
        },
        ],
        },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Where does most traceability project effort actually go, and why do 60% of projects that skip this fail?", options: ["Buying servers and sensors", "Designing logos and marketing materials", "Writing smart contracts -- the code is the hardest part", "People: training staff, onboarding partners, and establishing data quality protocols -- technology is only 40% of the project"], answerIndex: 3 },
          { question: "How does blockchain traceability reduce recall costs compared to traditional methods?", options: ["Affected batches are identified in hours (specific field, harvest date, transport route) instead of weeks, reducing recall scope by 40-70%", "Insurance becomes free with blockchain", "Recalls are eliminated entirely", "Recalls never happen with blockchain"], answerIndex: 0 },
          { question: "Why is the FDA FSMA Rule 204 relevant to blockchain traceability adoption?", options: ["It bans blockchain in food supply chains", "It requires digital traceability for high-risk foods by January 2026 -- making blockchain traceability a regulatory requirement, not optional, for US market suppliers", "It only applies to meat products", "It recommends blockchain but does not require it"], answerIndex: 1 },
          { question: "What is the expected payback period for a $50K-145K blockchain traceability investment?", options: ["10+ years", "Immediate", "8-18 months through premium pricing ($20-100K), waste reduction ($10-40K), and new market access ($30-150K)", "3-5 years"], answerIndex: 2 }
        ], passPercent: 70 }
      ]
    }
  ]
};
