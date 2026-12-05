import { ROUTES } from "@/lib/routes";

/**
 * LAYA — GLOBAL NAVIGATION CONFIGURATION
 * ---------------------------------------------------------------------------
 * Single source of truth for the header, the mobile drawer, and the footer's
 * sitemap. Change navigation here, not in components.
 *
 * ROUTE MAPPING CONTRACT
 *   Every route declared in `src/App.tsx` is reachable from this config.
 *   `NAV_ROUTE_COVERAGE` at the bottom of this file is asserted by a test, so
 *   adding a route without a navigation entry fails the build rather than
 *   silently orphaning a page.
 *
 * IA DECISIONS (deliberate, not accidental):
 *   - `Our Work` is the label for programmes: the index is `/our-work` and
 *     each programme lives under `/our-work/*`. URLs follow menu labels.
 *   - `Impact` groups the impact page with stories, which is where outcome
 *     narratives actually live.
 *   - `Resources` groups publications, gallery and financial/FCRA documents —
 *     everything a funder, journalist or researcher would look for.
 *   - `Publications` stays a top-level direct link (it is the single most
 *     externally referenced destination) AND appears under Resources for
 *     discoverability.
 *   - `Team` sits under About, where institutional readers expect it.
 *   - `Contact` is a top-level item: with the Donate CTA it is the primary
 *     conversion path, and it fits without crowding.
 *
 * `match` lists extra pathname prefixes that should light the item up as
 * active — used where a section's routes do not share a common prefix.
 */

export interface NavSubItem {
  label: string;
  path: string;
  hash?: string;
  /** Short tag, e.g. 'Division 01' */
  tag?: string;
  /** Optional one-line description, shown in the secondary flyout */
  description?: string;
}

export interface NavChild {
  label: string;
  path: string;
  /** Optional one-line description, shown in the desktop dropdown. */
  description?: string;
  /** Optional nested sub-items (e.g. 5 divisions under Climate Crisis) */
  subItems?: NavSubItem[];
}

export interface NavItem {
  label: string;
  path: string;
  children?: NavChild[];
  /** Extra pathname prefixes that mark this item active. */
  match?: string[];
}

/** Primary navigation — order is meaningful; it reads as a narrative. */
export const PRIMARY_NAV: NavItem[] = [
  {
    label: "Home",
    path: ROUTES.home,
  },
  {
    label: "About",
    path: ROUTES.about,
    children: [
      {
        label: "Who We Are",
        path: ROUTES.about,
        description: "Vision, mission and the values behind the work",
      },
      {
        label: "Our Story",
        path: ROUTES.about,
        description: "Four decades of accompaniment in the Eastern Ghats",
      },
      {
        label: "Our Journey",
        path: ROUTES.aboutOurJourney,
        description: "Seven phases of learning, from 1984 to today",
      },
      {
        label: "How We Work",
        path: ROUTES.aboutHowWeWork,
        description: "Management, systems and accountability",
      },
    ],
  },
  {
    label: "Organisation",
    path: ROUTES.organisationWhereWeWork,
    children: [
      {
        label: "Where We Work",
        path: ROUTES.organisationWhereWeWork,
        description: "Field units across Andhra Pradesh",
      },
      {
        label: "Our Team",
        path: ROUTES.team,
        description: "The people behind the mission",
      },
      {
        label: "Governance",
        path: ROUTES.organisationGovernance,
        description: "General Body and Board of Management",
      },
      {
        label: "Support Partners",
        path: ROUTES.organisationSupportPartners,
        description: "The institutions that make this work possible",
      },
    ],
  },
  {
    label: "Our Work",
    path: ROUTES.ourWork,
    match: [ROUTES.ourWork],
    children: [
      {
        label: "3 Core Pillars Overview",
        path: ROUTES.ourWork,
        description: "Overview of LAYA's 3 core pillars and initiatives",
      },
      {
        label: "Safeguarding Adivasi Rights for Social Justice",
        path: ROUTES.ourWorkRla,
        description: "Land rights, self-governance and legal accompaniment",
      },
      {
        label: "Lifelong Learning",
        path: ROUTES.ourWorkLifelongLearning,
        description: "Youth leadership and contextual community learning",
      },
      {
        label: "Climate Crisis & Sustainable Development",
        path: ROUTES.ourWorkClimate,
        description: "Climate resilience, clean energy and just transitions",
        subItems: [
          {
            label: "Sustainable Agriculture and Natural Resource Management",
            path: ROUTES.ourWorkSrm,
            tag: "Division 01",
            description: "10 Natural Farming Package of Practices, Gulli Ragi, seed centres & gravity irrigation",
          },
          {
            label: "Biodiversity, Landuse and Ecosystem Restoration",
            path: ROUTES.ourWorkHbhc,
            tag: "Division 02",
            description: "75 Traditional Health Practitioners, 26 Vanantharam medicines & boiled drinking water",
          },
          {
            label: "Climate-Friendly Technologies and Coastal Ecosystems",
            path: ROUTES.ourWorkClimateTechCoastal,
            tag: "Division 03",
            description: "22,714+ clean cookstoves, ceramic water filters, cool roofing & IMTA seaweed",
          },
          {
            label: "Urban and Peri-Urban Ecosystems",
            path: ROUTES.ourWorkUrbanPeriUrban,
            tag: "Division 04",
            description: "Citizen-Centric Climate Action Plans in Visakhapatnam & Yeleswaram with Andhra University",
          },
          {
            label: "Partner Engagements",
            path: ROUTES.ourWorkPartnerEngagements,
            tag: "Division 05",
            description: "RECAP Northeast India (Manipur), UTP Project Fund Administrator & India DONATES",
          },
        ],
      },
    ],
  },
  {
    label: "Impact",
    path: ROUTES.impact,
    match: [ROUTES.impact, ROUTES.stories],
    children: [
      {
        label: "Our Impact",
        path: ROUTES.impact,
        description: "Measurable outcomes across the Eastern Ghats",
      },
      {
        label: "Stories from the Field",
        path: ROUTES.stories,
        description: "Firsthand accounts of change and resilience",
      },
    ],
  },
  {
    label: "Resources",
    path: ROUTES.publications,
    match: [
      ROUTES.publications,
      ROUTES.gallery,
      ROUTES.resourcesFinancialReports,
      ROUTES.resourcesFcraInformation,
    ],
    children: [
      {
        label: "Publications",
        path: ROUTES.publications,
        description: "Research, policy briefs and field documentation",
      },
      {
        label: "Financial Reports",
        path: ROUTES.resourcesFinancialReports,
        description: "Year-wise foreign contribution disclosures",
      },
      {
        label: "FCRA Information",
        path: ROUTES.resourcesFcraInformation,
        description: "Registration details and quarterly receipts",
      },
      {
        label: "Gallery",
        path: ROUTES.gallery,
        description: "Photographs from LAYA's ongoing work",
      },
    ],
  },
];

/** Secondary items rendered on the right of the desktop nav, before Donate. */
export const SECONDARY_NAV: NavItem[] = [
  {
    label: "Contact",
    path: ROUTES.contact,
  },
];

/** The single primary call to action. There must be exactly one. */
export const DONATE_ITEM: NavItem = {
  label: "Donate",
  path: ROUTES.donate,
};

/**
 * ROUTE COVERAGE
 * Every route from `src/App.tsx` appears here, mapped to the nav entry that
 * surfaces it. `src/test/navigation.test.ts` asserts this matches ROUTES.
 */
export const NAV_ROUTE_COVERAGE: Record<string, string> = {
  [ROUTES.home]: "Home",
  [ROUTES.about]: "About",
  [ROUTES.aboutOurJourney]: "About",
  [ROUTES.aboutHowWeWork]: "About",
  [ROUTES.organisationWhereWeWork]: "Organisation",
  [ROUTES.resourcesFinancialReports]: "Resources",
  [ROUTES.resourcesFcraInformation]: "Resources",
  [ROUTES.organisationGovernance]: "Organisation",
  [ROUTES.organisationSupportPartners]: "Organisation",
  [ROUTES.ourWork]: "Our Work",
  [ROUTES.ourWorkRla]: "Our Work",
  [ROUTES.ourWorkHbhc]: "Our Work",
  [ROUTES.ourWorkSrm]: "Our Work",
  [ROUTES.ourWorkLifelongLearning]: "Our Work",
  [ROUTES.ourWorkClimate]: "Our Work",
  [ROUTES.ourWorkClimateTechCoastal]: "Our Work",
  [ROUTES.ourWorkUrbanPeriUrban]: "Our Work",
  [ROUTES.ourWorkPartnerEngagements]: "Our Work",
  [ROUTES.publications]: "Resources",
  [ROUTES.stories]: "Impact",
  [ROUTES.donate]: "Donate CTA",
  [ROUTES.impact]: "Impact",
  [ROUTES.gallery]: "Resources",
  [ROUTES.team]: "Organisation",
  [ROUTES.contact]: "Contact",
};

/** Flat list of every link the header can render — used by tests. */
export const ALL_NAV_PATHS: string[] = [
  ...PRIMARY_NAV.flatMap((i) => [
    i.path,
    ...(i.children?.flatMap((c) => [
      c.path,
      ...(c.subItems?.map((s) => s.path) ?? []),
    ]) ?? []),
  ]),
  ...SECONDARY_NAV.map((i) => i.path),
  DONATE_ITEM.path,
];
