/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as adaptiveQuiz from "../adaptiveQuiz.js";
import type * as admin from "../admin.js";
import type * as ai from "../ai.js";
import type * as aiChat from "../aiChat.js";
import type * as alumni from "../alumni.js";
import type * as analytics from "../analytics.js";
import type * as assessments from "../assessments.js";
import type * as audit from "../audit.js";
import type * as auth from "../auth.js";
import type * as bookings from "../bookings.js";
import type * as buddies from "../buddies.js";
import type * as bundles from "../bundles.js";
import type * as businessPlans from "../businessPlans.js";
import type * as caseStudies from "../caseStudies.js";
import type * as certTemplates from "../certTemplates.js";
import type * as certificates from "../certificates.js";
import type * as challenges from "../challenges.js";
import type * as comments from "../comments.js";
import type * as competencies from "../competencies.js";
import type * as contentTranslations from "../contentTranslations.js";
import type * as contentTranslationsAi from "../contentTranslationsAi.js";
import type * as coupons from "../coupons.js";
import type * as courses from "../courses.js";
import type * as cropDoctor from "../cropDoctor.js";
import type * as cropDoctorVision from "../cropDoctorVision.js";
import type * as downloads from "../downloads.js";
import type * as employerVerify from "../employerVerify.js";
import type * as extra_course_10 from "../extra_course_10.js";
import type * as extra_course_11 from "../extra_course_11.js";
import type * as extra_course_12 from "../extra_course_12.js";
import type * as extra_course_13 from "../extra_course_13.js";
import type * as extra_course_14 from "../extra_course_14.js";
import type * as extra_course_15 from "../extra_course_15.js";
import type * as extra_course_16 from "../extra_course_16.js";
import type * as extra_course_17 from "../extra_course_17.js";
import type * as extra_course_18 from "../extra_course_18.js";
import type * as extra_course_19 from "../extra_course_19.js";
import type * as extra_course_20 from "../extra_course_20.js";
import type * as extra_course_21 from "../extra_course_21.js";
import type * as extra_course_22 from "../extra_course_22.js";
import type * as extra_course_23 from "../extra_course_23.js";
import type * as extra_course_24 from "../extra_course_24.js";
import type * as extra_course_25 from "../extra_course_25.js";
import type * as extra_course_26 from "../extra_course_26.js";
import type * as extra_course_27 from "../extra_course_27.js";
import type * as extra_course_28 from "../extra_course_28.js";
import type * as extra_course_29 from "../extra_course_29.js";
import type * as extra_course_30 from "../extra_course_30.js";
import type * as extra_course_31 from "../extra_course_31.js";
import type * as extra_course_32 from "../extra_course_32.js";
import type * as extra_course_33 from "../extra_course_33.js";
import type * as extra_course_34 from "../extra_course_34.js";
import type * as extra_course_35 from "../extra_course_35.js";
import type * as extra_course_36 from "../extra_course_36.js";
import type * as extra_course_37 from "../extra_course_37.js";
import type * as extra_course_38 from "../extra_course_38.js";
import type * as extra_course_39 from "../extra_course_39.js";
import type * as extra_course_40 from "../extra_course_40.js";
import type * as extra_course_41 from "../extra_course_41.js";
import type * as extra_course_42 from "../extra_course_42.js";
import type * as extra_course_43 from "../extra_course_43.js";
import type * as extra_course_44 from "../extra_course_44.js";
import type * as extra_course_45 from "../extra_course_45.js";
import type * as extra_course_46 from "../extra_course_46.js";
import type * as extra_course_47 from "../extra_course_47.js";
import type * as extra_course_48 from "../extra_course_48.js";
import type * as extra_course_49 from "../extra_course_49.js";
import type * as extra_course_50 from "../extra_course_50.js";
import type * as extra_course_51 from "../extra_course_51.js";
import type * as extra_course_52 from "../extra_course_52.js";
import type * as extra_course_53 from "../extra_course_53.js";
import type * as extra_course_54 from "../extra_course_54.js";
import type * as extra_course_55 from "../extra_course_55.js";
import type * as extra_course_56 from "../extra_course_56.js";
import type * as extra_course_57 from "../extra_course_57.js";
import type * as extra_course_58 from "../extra_course_58.js";
import type * as extra_course_59 from "../extra_course_59.js";
import type * as extra_course_60 from "../extra_course_60.js";
import type * as extra_course_61 from "../extra_course_61.js";
import type * as extra_course_62 from "../extra_course_62.js";
import type * as extra_course_63 from "../extra_course_63.js";
import type * as extra_course_64 from "../extra_course_64.js";
import type * as extra_course_65 from "../extra_course_65.js";
import type * as extra_course_66 from "../extra_course_66.js";
import type * as extra_course_67 from "../extra_course_67.js";
import type * as extra_course_68 from "../extra_course_68.js";
import type * as extra_course_69 from "../extra_course_69.js";
import type * as extra_course_70 from "../extra_course_70.js";
import type * as extra_course_71 from "../extra_course_71.js";
import type * as extra_course_72 from "../extra_course_72.js";
import type * as extra_course_73 from "../extra_course_73.js";
import type * as extra_course_74 from "../extra_course_74.js";
import type * as extra_course_75 from "../extra_course_75.js";
import type * as extra_course_76 from "../extra_course_76.js";
import type * as extra_course_77 from "../extra_course_77.js";
import type * as extra_course_78 from "../extra_course_78.js";
import type * as extra_course_79 from "../extra_course_79.js";
import type * as extra_course_80 from "../extra_course_80.js";
import type * as extra_course_81 from "../extra_course_81.js";
import type * as extra_course_82 from "../extra_course_82.js";
import type * as extra_course_83 from "../extra_course_83.js";
import type * as extra_course_84 from "../extra_course_84.js";
import type * as extra_course_85 from "../extra_course_85.js";
import type * as extra_course_86 from "../extra_course_86.js";
import type * as extra_course_87 from "../extra_course_87.js";
import type * as extra_course_88 from "../extra_course_88.js";
import type * as extra_course_89 from "../extra_course_89.js";
import type * as extra_course_90 from "../extra_course_90.js";
import type * as farmAdvisory from "../farmAdvisory.js";
import type * as farmProgress from "../farmProgress.js";
import type * as farmSimulator from "../farmSimulator.js";
import type * as fieldJournal from "../fieldJournal.js";
import type * as flashcards from "../flashcards.js";
import type * as gamification from "../gamification.js";
import type * as http from "../http.js";
import type * as inapp from "../inapp.js";
import type * as insights from "../insights.js";
import type * as instructors from "../instructors.js";
import type * as leaderboard from "../leaderboard.js";
import type * as learningPaths from "../learningPaths.js";
import type * as liveSessions from "../liveSessions.js";
import type * as mentorships from "../mentorships.js";
import type * as microCredentials from "../microCredentials.js";
import type * as microLessons from "../microLessons.js";
import type * as moduleDiscussions from "../moduleDiscussions.js";
import type * as notifications from "../notifications.js";
import type * as nudges from "../nudges.js";
import type * as officeHours from "../officeHours.js";
import type * as orgProfile from "../orgProfile.js";
import type * as peerReviews from "../peerReviews.js";
import type * as peerTeaching from "../peerTeaching.js";
import type * as progress from "../progress.js";
import type * as quizzes from "../quizzes.js";
import type * as referrals from "../referrals.js";
import type * as revenue from "../revenue.js";
import type * as reviews from "../reviews.js";
import type * as roiCalculator from "../roiCalculator.js";
import type * as scheduled from "../scheduled.js";
import type * as seasonalChallenges from "../seasonalChallenges.js";
import type * as soilReports from "../soilReports.js";
import type * as store from "../store.js";
import type * as stripeWebhook from "../stripeWebhook.js";
import type * as stripeWebhookActions from "../stripeWebhookActions.js";
import type * as studyGroups from "../studyGroups.js";
import type * as studyplan from "../studyplan.js";
import type * as users from "../users.js";
import type * as virtualLabs from "../virtualLabs.js";
import type * as waitlist from "../waitlist.js";
import type * as wishlists from "../wishlists.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  adaptiveQuiz: typeof adaptiveQuiz;
  admin: typeof admin;
  ai: typeof ai;
  aiChat: typeof aiChat;
  alumni: typeof alumni;
  analytics: typeof analytics;
  assessments: typeof assessments;
  audit: typeof audit;
  auth: typeof auth;
  bookings: typeof bookings;
  buddies: typeof buddies;
  bundles: typeof bundles;
  businessPlans: typeof businessPlans;
  caseStudies: typeof caseStudies;
  certTemplates: typeof certTemplates;
  certificates: typeof certificates;
  challenges: typeof challenges;
  comments: typeof comments;
  competencies: typeof competencies;
  contentTranslations: typeof contentTranslations;
  contentTranslationsAi: typeof contentTranslationsAi;
  coupons: typeof coupons;
  courses: typeof courses;
  cropDoctor: typeof cropDoctor;
  cropDoctorVision: typeof cropDoctorVision;
  downloads: typeof downloads;
  employerVerify: typeof employerVerify;
  extra_course_10: typeof extra_course_10;
  extra_course_11: typeof extra_course_11;
  extra_course_12: typeof extra_course_12;
  extra_course_13: typeof extra_course_13;
  extra_course_14: typeof extra_course_14;
  extra_course_15: typeof extra_course_15;
  extra_course_16: typeof extra_course_16;
  extra_course_17: typeof extra_course_17;
  extra_course_18: typeof extra_course_18;
  extra_course_19: typeof extra_course_19;
  extra_course_20: typeof extra_course_20;
  extra_course_21: typeof extra_course_21;
  extra_course_22: typeof extra_course_22;
  extra_course_23: typeof extra_course_23;
  extra_course_24: typeof extra_course_24;
  extra_course_25: typeof extra_course_25;
  extra_course_26: typeof extra_course_26;
  extra_course_27: typeof extra_course_27;
  extra_course_28: typeof extra_course_28;
  extra_course_29: typeof extra_course_29;
  extra_course_30: typeof extra_course_30;
  extra_course_31: typeof extra_course_31;
  extra_course_32: typeof extra_course_32;
  extra_course_33: typeof extra_course_33;
  extra_course_34: typeof extra_course_34;
  extra_course_35: typeof extra_course_35;
  extra_course_36: typeof extra_course_36;
  extra_course_37: typeof extra_course_37;
  extra_course_38: typeof extra_course_38;
  extra_course_39: typeof extra_course_39;
  extra_course_40: typeof extra_course_40;
  extra_course_41: typeof extra_course_41;
  extra_course_42: typeof extra_course_42;
  extra_course_43: typeof extra_course_43;
  extra_course_44: typeof extra_course_44;
  extra_course_45: typeof extra_course_45;
  extra_course_46: typeof extra_course_46;
  extra_course_47: typeof extra_course_47;
  extra_course_48: typeof extra_course_48;
  extra_course_49: typeof extra_course_49;
  extra_course_50: typeof extra_course_50;
  extra_course_51: typeof extra_course_51;
  extra_course_52: typeof extra_course_52;
  extra_course_53: typeof extra_course_53;
  extra_course_54: typeof extra_course_54;
  extra_course_55: typeof extra_course_55;
  extra_course_56: typeof extra_course_56;
  extra_course_57: typeof extra_course_57;
  extra_course_58: typeof extra_course_58;
  extra_course_59: typeof extra_course_59;
  extra_course_60: typeof extra_course_60;
  extra_course_61: typeof extra_course_61;
  extra_course_62: typeof extra_course_62;
  extra_course_63: typeof extra_course_63;
  extra_course_64: typeof extra_course_64;
  extra_course_65: typeof extra_course_65;
  extra_course_66: typeof extra_course_66;
  extra_course_67: typeof extra_course_67;
  extra_course_68: typeof extra_course_68;
  extra_course_69: typeof extra_course_69;
  extra_course_70: typeof extra_course_70;
  extra_course_71: typeof extra_course_71;
  extra_course_72: typeof extra_course_72;
  extra_course_73: typeof extra_course_73;
  extra_course_74: typeof extra_course_74;
  extra_course_75: typeof extra_course_75;
  extra_course_76: typeof extra_course_76;
  extra_course_77: typeof extra_course_77;
  extra_course_78: typeof extra_course_78;
  extra_course_79: typeof extra_course_79;
  extra_course_80: typeof extra_course_80;
  extra_course_81: typeof extra_course_81;
  extra_course_82: typeof extra_course_82;
  extra_course_83: typeof extra_course_83;
  extra_course_84: typeof extra_course_84;
  extra_course_85: typeof extra_course_85;
  extra_course_86: typeof extra_course_86;
  extra_course_87: typeof extra_course_87;
  extra_course_88: typeof extra_course_88;
  extra_course_89: typeof extra_course_89;
  extra_course_90: typeof extra_course_90;
  farmAdvisory: typeof farmAdvisory;
  farmProgress: typeof farmProgress;
  farmSimulator: typeof farmSimulator;
  fieldJournal: typeof fieldJournal;
  flashcards: typeof flashcards;
  gamification: typeof gamification;
  http: typeof http;
  inapp: typeof inapp;
  insights: typeof insights;
  instructors: typeof instructors;
  leaderboard: typeof leaderboard;
  learningPaths: typeof learningPaths;
  liveSessions: typeof liveSessions;
  mentorships: typeof mentorships;
  microCredentials: typeof microCredentials;
  microLessons: typeof microLessons;
  moduleDiscussions: typeof moduleDiscussions;
  notifications: typeof notifications;
  nudges: typeof nudges;
  officeHours: typeof officeHours;
  orgProfile: typeof orgProfile;
  peerReviews: typeof peerReviews;
  peerTeaching: typeof peerTeaching;
  progress: typeof progress;
  quizzes: typeof quizzes;
  referrals: typeof referrals;
  revenue: typeof revenue;
  reviews: typeof reviews;
  roiCalculator: typeof roiCalculator;
  scheduled: typeof scheduled;
  seasonalChallenges: typeof seasonalChallenges;
  soilReports: typeof soilReports;
  store: typeof store;
  stripeWebhook: typeof stripeWebhook;
  stripeWebhookActions: typeof stripeWebhookActions;
  studyGroups: typeof studyGroups;
  studyplan: typeof studyplan;
  users: typeof users;
  virtualLabs: typeof virtualLabs;
  waitlist: typeof waitlist;
  wishlists: typeof wishlists;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
