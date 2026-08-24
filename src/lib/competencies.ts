/**
 * Competence-Based Learning (CBL) Framework
 * 
 * Each course is broken down into specific, measurable competencies.
 * Learners progress by DEMONSTRATING ability — not just completing content.
 * 
 * Competency Levels:
 * - 0: Not started
 * - 1: Awareness (exposed to concept)
 * - 2: Understanding (can explain)
 * - 3: Application (can do it with guidance)
 * - 4: Mastery (can do it independently)
 * - 5: Expert (can teach it to others)
 */

export type CompetencyLevel = 0 | 1 | 2 | 3 | 4 | 5;

export interface Competency {
  id: string;
  courseId: string;
  title: string;
  description: string;
  category: "knowledge" | "skill" | "attitude" | "practical";
  assessmentMethods: AssessmentMethod[];
  maxLevel: CompetencyLevel;
  prerequisites?: string[]; // competency IDs
}

export type AssessmentMethod = 
  | "quiz"           // Knowledge test
  | "demonstration"  // Show you can do it
  | "portfolio"      // Collect evidence
  | "peer_review"    // Others verify your skill
  | "simulation"     // Farm simulator performance
  | "fieldwork"      // Real-world application
  | "teaching"       // Explain to others (highest level)
  | "self_assessment"; // Reflect on your learning

export interface LearnerCompetency {
  competencyId: string;
  level: CompetencyLevel;
  evidence: Evidence[];
  lastAssessed: number;
  assessedBy: "self" | "instructor" | "peer" | "ai" | "simulation";
  verified: boolean;
}

export interface Evidence {
  id: string;
  type: "text" | "photo" | "video" | "document" | "quiz_result" | "simulation_score" | "peer_feedback";
  content: string;
  url?: string;
  timestamp: number;
  courseId: string;
}

export interface CompetencyGap {
  competencyId: string;
  currentLevel: CompetencyLevel;
  targetLevel: CompetencyLevel;
  gap: number;
  recommendedActions: string[];
  estimatedHours: number;
}

export interface LearningPath {
  id: string;
  name: string;
  description: string;
  competencies: string[]; // competency IDs in order
  estimatedDuration: number; // hours
  targetRole: string;
}

/** Get proficiency label for a competency level */
export function getLevelLabel(level: CompetencyLevel): string {
  const labels: Record<CompetencyLevel, string> = {
    0: "Not Started",
    1: "Awareness",
    2: "Understanding",
    3: "Application",
    4: "Mastery",
    5: "Expert",
  };
  return labels[level];
}

/** Get proficiency color for a competency level */
export function getLevelColor(level: CompetencyLevel): string {
  const colors: Record<CompetencyLevel, string> = {
    0: "bg-muted text-muted-foreground",
    1: "bg-blue-100 text-blue-700",
    2: "bg-amber-100 text-amber-700",
    3: "bg-orange-100 text-orange-700",
    4: "bg-agri-green/10 text-agri-green",
    5: "bg-purple-100 text-purple-700",
  };
  return colors[level];
}

/** Get icon for assessment method */
export function getAssessmentIcon(method: AssessmentMethod): string {
  const icons: Record<AssessmentMethod, string> = {
    quiz: "📝",
    demonstration: "🎯",
    portfolio: "📁",
    peer_review: "👥",
    simulation: "🎮",
    fieldwork: "🌱",
    teaching: "🎓",
    self_assessment: "🪞",
  };
  return icons[method];
}

/** Calculate overall competence score for a course */
export function calculateCourseCompetenceScore(
  competencies: Competency[],
  learnerCompetencies: LearnerCompetency[],
): { score: number; total: number; percentage: number; level: CompetencyLevel } {
  const total = competencies.length;
  if (total === 0) return { score: 0, total: 0, percentage: 0, level: 0 };
  
  let score = 0;
  for (const comp of competencies) {
    const learner = learnerCompetencies.find(l => l.competencyId === comp.id);
    if (learner) {
      score += learner.level;
    }
  }
  
  const maxPossible = total * 5;
  const percentage = Math.round((score / maxPossible) * 100);
  const avgLevel = Math.round(score / total);
  
  return { score, total, percentage, level: Math.min(avgLevel, 5) as CompetencyLevel };
}

/** Generate gap analysis for a learner */
export function analyzeCompetencyGaps(
  competencies: Competency[],
  learnerCompetencies: LearnerCompetency[],
  targetLevel: CompetencyLevel = 4,
): CompetencyGap[] {
  const gaps: CompetencyGap[] = [];
  
  for (const comp of competencies) {
    const learner = learnerCompetencies.find(l => l.competencyId === comp.id);
    const currentLevel = learner?.level ?? 0;
    
    if (currentLevel < targetLevel) {
      const gap = targetLevel - currentLevel;
      const estimatedHours = gap * 3; // ~3 hours per level
      
      const actions: string[] = [];
      if (currentLevel === 0) actions.push("Complete the course modules");
      if (currentLevel <= 1) actions.push("Pass the module quizzes");
      if (currentLevel <= 2) actions.push("Complete practical exercises");
      if (currentLevel <= 3) actions.push("Upload evidence of real-world application");
      if (currentLevel <= 4) actions.push("Teach the concept to a peer");
      
      gaps.push({
        competencyId: comp.id,
        currentLevel,
        targetLevel,
        gap,
        recommendedActions: actions,
        estimatedHours,
      });
    }
  }
  
  return gaps.sort((a, b) => b.gap - a.gap);
}
