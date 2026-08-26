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

export const extraCourse84: ExtraCourse = {
  title: "Sheep & Goat Production",
  description: "Run profitable small ruminant operations — breeding, nutrition, parasite control, housing, and marketing meat, milk, and fiber from sheep and goats.",
  category: "Animal Science",
  priceCents: 0,
  durationMinutes: 1500,
  instructor: "Dr. Yusuf Al-Rashid",
  instructorTitle: "Small Ruminant Veterinarian",
  order: 84,
  modules: [
    {
      title: "Choosing Your System & Breeds",
      content: [
        { type: "paragraph", text: "Small ruminants suit small farms remarkably well: low capital entry, fast reproduction (goats can kid twice in three years; ewes lamb annually), and multiple revenue streams — meat, milk, fiber, and land clearing. Choose your primary product first; it dictates breed, infrastructure, and market." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=BkV1HjY2NPg",
          caption: "Introduction and overview.",
        },
        { type: "paragraph", text: "Meat-focused breeds: Boer goats and Dorper/Katahdin sheep lead growth rates. Dairy: Saanen and Alpine goats; East Friesian sheep. Fiber: Angora (mohair) and Cashmere goats, Merino sheep. Hair sheep breeds (Katahdin, St. Croix) trade wool value for superior parasite resistance — a decisive advantage in humid climates." },
        { type: "paragraph", text: "Match animals to your resources honestly. Intensive dairy demands twice-daily milking without exception; pasture-based meat flocks tolerate part-time management. Buying proven stock from tested flocks beats rescuing cheap animals with unknown health histories — one bought-in case of CL or CAE can infect a herd permanently." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why choose hair sheep breeds like Katahdin in humid climates?", options: ["They grow largest", "Superior parasite resistance", "Better milk yield", "They need no water"], answerIndex: 1 },
          { question: "What is the risk of buying cheap untested stock?", options: ["None if they look healthy", "Introducing permanent infections such as CL or CAE", "Higher feed costs only", "They grow faster"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Nutrition & Feeding Management",
      content: [
        { type: "paragraph", text: "Sheep and goats are ruminants designed to harvest forage — grain-heavy feeding is expensive and invites acidosis, urinary calculi, and enterotoxemia. Base the ration on forage (pasture, hay), supplement strategically: lactating does/ewes, growing lambs/kids, and late gestation females have genuinely higher needs than the maintenance flock." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=NEFGxu2sVYc",
          caption: "Hands-on demonstration.",
        },
        { type: "paragraph", text: "Body condition scoring (BCS 1-5 by feeling spine and ribs) is your cheapest diagnostic tool. Target 2.5-3.5 at breeding; thin females fail to conceive, overly fat ones suffer pregnancy toxemia. Score monthly and adjust feed groups accordingly — one ration cannot fit a mixed-condition flock." },
        { type: "paragraph", text: "Mineral supplementation is non-negotiable: loose minerals formulated for sheep/goats offered free-choice. Critical warning: sheep are copper-sensitive — never feed goat or cattle minerals to sheep. Goats, conversely, often need more copper than multi-species mixes provide. Provide clean water always; lactating females drink 4-10 liters daily." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What BCS range should breeding females hit?", options: ["0.5-1.0", "2.5-3.5", "5.0", "BCS doesn't matter"], answerIndex: 1 },
          { question: "Which mineral rule protects sheep?", options: ["Double all copper", "Never feed goat/cattle minerals to sheep — copper toxicity", "No minerals needed on grass", "Salt alone suffices"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Parasite Control Done Right",
      content: [
        { type: "paragraph", text: "Haemonchus contortus (barber pole worm) is the number one killer of sheep and goats worldwide, thriving in warm, humid conditions. The old calendar-deworming approach created drug resistance — many farms now face worms surviving every available dewormer. Resistance management IS parasite control now." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=9Rp5aUqMSyA",
          caption: "Advanced techniques.",
        },
        { type: "paragraph", text: "The FAMACHA system scores eyelid anemia (1 = healthy pink to 5 = pale) so you treat only animals that need it, refugia-preserving susceptible worm populations that dilute resistant genes. Combine with fecal egg counts on a sample of animals and targeted selective treatment." },
        { type: "paragraph", text: "Management reduces chemical dependence: rotate pastures and avoid grazing below 8-10 cm (most larvae live in lower sward), move animals to fresh ground after deworming waits are handled correctly (actually return treated animals TO contaminated pasture briefly to preserve refugia), graze cattle or horses before small ruminants (their parasites don't cross over), and select breeding stock partly on parasite resilience." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "What does FAMACHA scoring measure?", options: ["Weight gain", "Eyelid color indicating anemia level", "Wool quality", "Appetite"], answerIndex: 1 },
          { question: "Why graze cattle before sheep?", options: ["Cattle mow the grass evenly", "Cattle parasites don't infect sheep — breaks the worm cycle", "Sheep follow cattle naturally", "It doubles stocking rate"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Breeding, Kidding & Lambing",
      content: [
        { type: "paragraph", text: "Plan breeding seasons around feed and markets. Ewes cycle seasonally (fall breeding, spring lambs); does cycle year-round but respond to flushing (increasing nutrition 2-3 weeks pre-breeding) with higher ovulation rates. One ram/buck serves 30-50 females; mark harnesses record who got bred when." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=pqVMBWhb2dY",
          caption: "Practical field application.",
        },
        { type: "paragraph", text: "Gestation runs ~150 days (goats) to ~147 days (sheep). Late gestation triples fetal growth — increase energy gradually in the final 4-6 weeks while watching for pregnancy toxemia in multiples-bearing thin-or-fat females. Vaccinate for clostridium (CDT) at this window so colostrum passes immunity to newborns." },
        { type: "paragraph", text: "At birthing: observe but interfere minimally — most deliveries need nothing. Intervene when labor exceeds ~30-60 minutes of unproductive straining. Newborn essentials: clear airways, dry or mother-dry them, verify colostrum within 2 hours (first-milk antibodies are life or death), dip navels in iodine, and identify/tag each animal." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "Why vaccinate pregnant females for CDT pre-lambing?", options: ["Protects the mother only", "Colostrum transfers protective antibodies to newborns", "Increases birth weight", "Regulation requires it"], answerIndex: 1 },
          { question: "When should you intervene during delivery?", options: ["Immediately at first contraction", "After 30-60 minutes of unproductive straining", "Never under any circumstance", "Only for valuable animals"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Health, Housing & Daily Management",
      content: [
        { type: "paragraph", text: "Daily observation catches problems early: an animal standing apart, not coming to feed, or grinding teeth is already sick. Hoof trimming every 6-8 weeks prevents foot rot and lameness; foot baths help in wet climates. Vaccination core: clostridium CDT annually plus tetanus coverage at procedures." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=mHfMFzLJMQU",
          caption: "Troubleshooting and tips.",
        },
        { type: "paragraph", text: "Housing needs are modest: rain-shelter and dry bedding matter more than enclosed barns in most climates. Ventilation beats warmth — closed barns concentrate ammonia and respiratory pathogens. Fencing is the real investment: woven wire or well-tensioned electric (goats test everything; a bored goat defeats lazy fencing). Predator pressure determines night confinement needs." },
        { type: "paragraph", text: "Biosecurity basics: quarantine new arrivals 3-4 weeks, separate sick animals immediately, control visitor access, and keep feed storage rodent-proof. The cheapest disease treatment remains the one prevented at the fence line." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "An animal standing apart and not feeding indicates:", options: ["Contentment", "Already-sick status needing prompt attention", "Dominance behavior", "Normal resting"], answerIndex: 1 },
          { question: "What matters more than warm enclosed barns?", options: ["Decorations", "Dry shelter, ventilation, and dry bedding", "Heat lamps year-round", "Concrete floors"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    },
    {
      title: "Marketing Meat, Milk & Fiber",
      content: [
        { type: "paragraph", text: "Meat drives global demand — goat is the world's most-consumed red meat, and ethnic markets create reliable holiday-driven demand spikes (Easter, Ramadan, Orthodox Christmas) that reward planned production calendars. Selling directly to these markets typically doubles returns versus auction barns." },
        {
          type: "video",
          url: "https://www.youtube.com/watch?v=xFQVreJvaXs",
          caption: "Market strategy.",
        },
        { type: "paragraph", text: "Know buyer specifications cold: weight ranges (many ethnic buyers want 25-40 kg live weight kids/lambs), finish condition, age, and intact males for some traditions. Build relationships with halal/kosher processors, restaurant chefs, and cultural community buyers months ahead — these markets run on trust and consistency." },
        { type: "paragraph", text: "Diversify streams deliberately: dairy products (check local licensing — raw milk rules vary enormously), fiber sales to hand-spinners (small volumes, premium prices, direct relationships), breeding stock sales from documented genetics, and even grazing services (vegetation management contracts for municipalities and vineyards). Multiple modest streams beat one volatile stream." },
        { type: "quiz", title: "Module Quiz", questions: [
          { question: "When do ethnic meat markets show demand peaks?", options: ["Randomly", "Religious holidays such as Easter and Ramadan", "Midsummer only", "They never vary"], answerIndex: 1 },
          { question: "Why do vegetation-management grazing contracts add value?", options: ["Free publicity only", "Municipalities and vineyards pay for targeted browsing services", "They replace fencing", "Government mandate"], answerIndex: 1 }
        ], passPercent: 70 }
      ]
    }
  ]
};
