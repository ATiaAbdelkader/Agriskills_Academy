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
  description: "Use blockchain technology to create transparent, tamper-proof supply chains for agricultural products — from farm to consumer — building trust and reducing fraud.",
  category: "AgriTech",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Prof. James Nakamura",
  instructorTitle: "Blockchain & Agricultural Supply Chain Expert",
  order: 69,
  modules: [
    {
      title: "Blockchain Fundamentals for Agriculture",
      content: [
        { type: "paragraph", text: "Blockchain is a distributed, immutable ledger that records transactions across a network of computers. Once data is recorded, it cannot be altered without consensus — making it ideal for supply chain traceability where trust is critical." },
        { type: "paragraph", text: "Why Agriculture Needs Blockchain: Food fraud costs $40B annually. Supply chains involve 5-10 intermediaries, each adding opacity. Consumers want proof of origin, organic certification, and fair trade claims. Blockchain provides a single, verifiable truth." },
        { type: "paragraph", text: "How It Works: Each product gets a unique digital identity. At every stage (harvest, transport, processing, retail), data is recorded as a 'block' linked to the previous one. Consumers scan a QR code to see the entire journey — farm, dates, handlers, certifications." },
        { type: "paragraph", text: "Key Platforms: IBM Food Trust (used by Walmart, Carrefour), VeChain (used by many Asian food companies), AgriDigital (grain supply chains), and Hyperledger Fabric (enterprise). Each offers different tradeoffs between cost, speed, and decentralization." },
        { type: "note", tone: "info", text: "Open-Source Tools: Hyperledger Fabric (hyperledger.org) is a free, enterprise-grade blockchain platform. Pair it with farmOS (farmOS.org) for farm-level data capture and QGIS for geospatial mapping of supply chain routes." },
        { type: "video", caption: "Watch: Blockchain in Agriculture — How distributed ledgers create transparent food supply chains.", url: "https://example.com/agri-block/intro" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "How much does food fraud cost globally per year?", options: ["$4 billion", "$40 billion", "$400 billion", "$4 trillion"], answerIndex: 1 },
          { question: "What happens when data is recorded on a blockchain?", options: ["It can be easily changed", "It is permanent and cannot be altered without consensus", "It expires after 24 hours", "It is stored on one computer only"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Implementing Traceability Systems",
      content: [
        { type: "paragraph", text: "Traceability Architecture: Assign unique identifiers (QR codes, RFID tags, NFC chips) at the farm level. Connect physical products to digital records. Use IoT sensors for automated data capture (temperature, humidity, location) during transport." },
        { type: "paragraph", text: "Data Standards: GS1 standards provide globally recognized product identification. Each item gets a GTIN (Global Trade Item Number). Events (harvest, transformation, shipping) follow EPCIS (Electronic Product Code Information Services) format." },
        { type: "paragraph", text: "Integration with Farm Systems: Connect blockchain records to existing farm management software, GPS tracking on vehicles, temperature loggers in cold chain, and quality testing equipment. Automation reduces human error and data entry costs." },
        { type: "paragraph", text: "Consumer Interface: Simple QR code scan on packaging reveals the product's complete journey. Show farm name, location (map), harvest date, processing facility, transport conditions, and quality test results. Transparency builds brand loyalty and premium pricing." },
        { type: "note", tone: "info", text: "Start simple: use a free blockchain explorer to create proof-of-concept records for your product. Scale to IoT integration once you've proven value with a pilot program." },
        { type: "code", prompt: true, text: "Blockchain Traceability Proof of Concept\n─────────────────────────────────────\nStep 1: Choose platform (Hyperledger Fabric, VeChain, or Ethereum)\nStep 2: Define data model for your product:\n  - Farm ID, GPS coordinates, crop type\n  - Harvest date, batch number\n  - Quality test results\n  - Transport temperature log\n  - Certification records\nStep 3: Create QR code linking to blockchain record\nStep 4: Test with a small pilot batch\nStep 5: Scale to full production" },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What standard provides global product identification?", options: ["ISO 9001", "GS1", "RFC 791", "IEEE 802.11"], answerIndex: 1 },
          { question: "What do consumers see when they scan a QR code on a blockchain-traced product?", options: ["Only the price", "The product's complete journey from farm to shelf", "A marketing website", "Nothing useful"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Smart Contracts, Certifications & Market Access",
      content: [
        { type: "paragraph", text: "Smart Contracts: Self-executing agreements coded on the blockchain. Example: When a shipment's temperature logger confirms cold chain was maintained, payment is automatically released to the farmer. No paperwork, no delays, no disputes." },
        { type: "paragraph", text: "Digital Certifications: Organic, fair trade, and sustainability certifications recorded on blockchain are tamper-proof. Inspectors record results on-chain. Buyers can verify any certification in seconds rather than relying on paper certificates that can be forged." },
        { type: "paragraph", text: "Market Access: Blockchain enables smallholder farmers to reach premium markets. Verified provenance opens doors to high-value buyers (restaurants, exporters, organic retailers) who need proof to justify premium prices to their customers." },
        { type: "paragraph", text: "Tokenized Assets: Some platforms tokenize agricultural commodities — each token represents a verified unit of grain, coffee, or cocoa at a specific quality level. Farmers can sell forward before harvest, and buyers can trace exactly what they purchased." },
        { type: "video", caption: "Watch: Smart Contracts for Agriculture — Automating payments and verification in supply chains.", url: "https://example.com/agri-block/smart" },
        { type: "note", tone: "info", text: "Practical Tool: Use OpenTeam (openteam.io) — an open-source ecosystem for agricultural management that integrates with blockchain traceability. It provides free APIs for connecting farm data to supply chain records." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is a smart contract?", options: ["A paper contract stored digitally", "A self-executing agreement coded on blockchain", "A contract with a lawyer", "A software license"], answerIndex: 1 },
          { question: "How does blockchain help smallholder farmers?", options: ["It grows their crops faster", "It helps them reach premium markets with verified provenance", "It eliminates the need for farming", "It reduces their water usage"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
