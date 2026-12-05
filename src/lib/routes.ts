/**
 * LAYA — ROUTE CONSTANTS
 * ---------------------------------------------------------------------------
 * Canonical path strings for every route declared in `src/App.tsx`.
 *
 * Why this exists: navigation, the footer, in-page links and tests all need to
 * agree on exact paths. String literals scattered across the codebase drift
 * silently — a typo produces a 404 rather than a build error.
 *
 * These values mirror `src/App.tsx` exactly. If a route is added there, add it
 * here too; `src/test/navigation.test.ts` asserts the two stay in sync.
 */

export const ROUTES = {
  home: "/",

  // About
  about: "/about",
  aboutOurJourney: "/about/our-journey",
  aboutHowWeWork: "/about/how-we-work",
  organisationWhereWeWork: "/organisation/where-we-work",
  resourcesFinancialReports: "/resources/financial-reports",
  resourcesFcraInformation: "/resources/fcra-information",
  organisationGovernance: "/organisation/governance",
  organisationSupportPartners: "/organisation/support-partners",

  // Programmes
  ourWork: "/our-work",
  ourWorkRla: "/our-work/rla",
  ourWorkHbhc: "/our-work/hbhc",
  ourWorkSrm: "/our-work/srm",
  ourWorkLifelongLearning: "/our-work/lifelong-learning",
  ourWorkClimate: "/our-work/climate-crisis-sustainable-development",
  ourWorkClimateTechCoastal: "/our-work/climate-friendly-technologies-coastal-ecosystems",
  ourWorkUrbanPeriUrban: "/our-work/urban-peri-urban-ecosystems",
  ourWorkPartnerEngagements: "/our-work/partner-engagements",

  // Content
  publications: "/publications",
  stories: "/stories",
  impact: "/impact",
  gallery: "/gallery",
  team: "/team",

  // Conversion
  donate: "/donate",
  contact: "/contact",

  // Admin CMS
  admin: "/admin",
} as const;

export type RouteKey = keyof typeof ROUTES;

/**
 * Every concrete, navigable route path.
 * `src/App.tsx` renders `Programs` at /our-work and each programme page
 * (`OurWorkProgramme`) individually under /our-work/*.
 */
export const ALL_ROUTE_PATHS: string[] = [
  ROUTES.home,
  ROUTES.about,
  ROUTES.aboutOurJourney,
  ROUTES.aboutHowWeWork,
  ROUTES.organisationWhereWeWork,
  ROUTES.resourcesFinancialReports,
  ROUTES.resourcesFcraInformation,
  ROUTES.organisationGovernance,
  ROUTES.organisationSupportPartners,
  ROUTES.ourWork,
  ROUTES.ourWorkRla,
  ROUTES.ourWorkHbhc,
  ROUTES.ourWorkSrm,
  ROUTES.ourWorkLifelongLearning,
  ROUTES.ourWorkClimate,
  ROUTES.ourWorkClimateTechCoastal,
  ROUTES.ourWorkUrbanPeriUrban,
  ROUTES.ourWorkPartnerEngagements,
  ROUTES.publications,
  ROUTES.stories,
  ROUTES.impact,
  ROUTES.gallery,
  ROUTES.team,
  ROUTES.donate,
  ROUTES.contact,
];
