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

export const extraCourse83: ExtraCourse = {
  title: "Good Agricultural Practices & Food Safety",
  description: "Implement GAP standards and food safety systems on the farm — contamination prevention, water testing, worker hygiene, traceability, and audit readiness.",
  category: "Quality & Certification",
  priceCents: 0,
  durationMinutes: 1200,
  instructor: "Dr. Camille Rousseau",
  instructorTitle: "Food Safety & Certification Auditor",
  order: 83,
  modules: [
    {
      title: "Why Food Safety Starts on the Farm",
      content: [
        { type: "paragraph", text: "Most foodborne illness outbreaks traced to fresh produce begin at production, not in kitchens. E. coli on leafy greens, Salmonella on melons, Listeria in packing facilities — all are farm-level failures. Food safety is a system of habits, not a one-time cleanup." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "The hazard framework covers three categories: biological (bacteria, viruses, parasites — the biggest killer), chemical (pesticide residues, heavy metals, lubricant drips), and physical (glass, metal fragments, plastic). Each demands different controls, but biological hazards dominate produce safety." },
        { type: "paragraph", text: "Beyond ethics and health, certification is market access. Supermarket chains and exporters increasingly require GLOBALG.A.P. or equivalent; buyers ask for audit certificates before contracts. A documented food safety program is both protection and a sales asset." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which hazard category causes most produce-related illness?", options: ["Physical", "Biological", "Chemical", "Radiological"], answerIndex: 1 },
          { question: "Why do commercial buyers demand GAP certification?", options: ["Tradition", "Audit certificates are required for market access and liability protection", "It lowers their taxes", "It improves flavor"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Water Quality & Irrigation Safety",
      content: [
        { type: "paragraph", text: "Water is the most common contamination vector because it touches everything: irrigation, spraying, washing, ice, and handwashing. Test sources at least seasonally (more often for surface water) for generic E. coli as an indicator organism. Standards differ by use: foliar contact water demands stricter limits than drip irrigation to soil." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Risk hierarchy by source: municipal/deep well water lowest risk; shallow wells moderate; surface water (rivers, ponds, canals) highest — wildlife, livestock upstream, and runoff make it unpredictable. Time irrigation to reduce risk: applying contact water days rather than hours before harvest lets natural die-off work." },
        { type: "paragraph", text: "Treat when needed: sand filtration, chlorination, UV, or ozone systems make marginal sources usable. Post-treatment, verify with regular testing — a sanitizer system nobody monitors provides false confidence, which is worse than no system because it removes vigilance." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Which water source carries the highest contamination risk?", options: ["Municipal supply", "Deep wells", "Surface water such as rivers and ponds", "Rainwater collected off clean roofs"], answerIndex: 2 },
          { question: "What organism indicates fecal contamination in water tests?", options: ["Algae", "Generic E. coli", "Iron bacteria", "Amoebas"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Worker Hygiene & Facility Sanitation",
      content: [
        { type: "paragraph", text: "People are the second major contamination source. Handwashing stations must exist where workers need them: field edges near harvest crews, packing areas, toilets — with soap, running water, single-use towels, and a covered waste bin. Signs in workers' languages matter more than signs in management's language." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "Written policies should cover illness reporting (no one with vomiting/diarrhea/jaundice handles produce), wound covering with waterproof dressings under gloves, no eating or chewing in harvest/pack areas, and jewelry limits in packing lines. Train at hiring and refresh annually — document every training session with signatures." },
        { type: "paragraph", text: "Sanitation follows a sequence: remove debris first (organic load disables sanitizers), rinse, apply detergent where needed, then sanitize with an approved product at correct concentration — verified with test strips, not smell. Clean-then-sanitize, never sanitize-dirty surfaces." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the correct sanitation order?", options: ["Sanitize first, always", "Remove debris → rinse → detergent → sanitize", "Rinse → sanitize → scrub later", "Just spray sanitizer"], answerIndex: 1 },
          { question: "How should worker training be documented?", options: ["Verbally is fine", "Signed attendance records refreshed annually", "Only new hires need training ever", "Posters alone suffice"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Traceability & Record Keeping",
      content: [
        { type: "paragraph", text: "Traceability means answering two questions fast: where did this lot come from, and where did it go? One-step-back, one-step-forward is the minimum standard. Lot codes linking harvest date, field, and crew turn a vague crisis into a precise recall — the difference between pulling 200 crates and destroying a whole season's inventory." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Minimum records that auditors check first: planting/harvest logs, spray application records (product, rate, date, pre-harvest interval, operator), water test results, training logs, and corrective actions from previous inspections. Records prove the system runs daily, not just on audit day." },
        { type: "paragraph", text: "Mock recalls once or twice a year test whether traceability actually works: pick a random lot code and time how long tracing takes. Under four hours is a good target. If it takes days, fix the paperwork chain before a real incident finds the gap." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does 'one step back, one step forward' mean?", options: ["A dance move", "Know your immediate supplier and immediate customer for each lot", "Record only sales", "Track only your own fields"], answerIndex: 1 },
          { question: "How often should you run a mock recall?", options: ["Never", "Once or twice per year", "Every week", "Only after outbreaks"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Audit Readiness & Continuous Improvement",
      content: [
        { type: "paragraph", text: "Audits reward boring consistency: same procedures, done daily, written down. Prepare a self-assessment against your target standard (GLOBALG.A.P., USDA GAP, local equivalent) three months ahead, close gaps systematically, and assemble the document file — certificates, water tests, training records, maps, SOPs." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mHfMFzLJMQU",
          caption: "Certification strategy.",
        },
        { type: "paragraph", text: "Common audit failures are mundane: missing signatures, expired water tests, unlabeled chemicals, broken toilet facilities, no corrective-action follow-up. Assign one person clear ownership of food safety documentation — shared responsibility reliably becomes no responsibility." },
        { type: "paragraph", text: "Treat the system as living: every incident, near-miss, or complaint feeds corrective actions that update procedures. Food safety culture shows when workers report problems without fear — audits measure paper, but culture prevents outbreaks. Build the culture and the certificate follows." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What is the most common cause of failed audits?", options: ["Exotic pathogens", "Mundane documentation gaps like missing signatures and expired tests", "New regulations", "Bad luck"], answerIndex: 1 },
          { question: "What signals genuine food safety culture?", options: ["Framed certificates", "Workers reporting problems without fear of blame", "Expensive equipment", "Long manuals nobody reads"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
