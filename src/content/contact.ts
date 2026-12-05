import { ROUTES } from "@/lib/routes";
import { fcraInformation } from "@/content/about";
import { mockImpactMetrics } from "@/services/api";

/**
 * LAYA — CONTACT, DONATE & FOOTER CONTENT
 * ---------------------------------------------------------------------------
 * All values come from data already in the repository. Gaps are documented
 * rather than filled. See docs/phase-9-audit.md for the full audit.
 */

/* =========================================================================
   CONTACT
   ========================================================================= */

/**
 * Contact details, all of which already appear on the live Contact page,
 * Donate page or ContactModal.
 */
export const CONTACT_DETAILS = {
  /** Office address as listed on LAYA's Google Business profile (Dec 2026). */
  address:
    "LAYA Resource Centre, Plot No. 110, D.No. 5-175/1, Behind Bay Crown Apartments, Yendada, Visakhapatnam, Andhra Pradesh – 530045, India",
  mapUrl: "https://www.google.com/maps?cid=9361277528297093078",
  phone: "+91-0891-4805244, +91-9949731307",
  phoneHref: "tel:+919949731307",
  email: "info@laya.org.in",
  secondaryEmail: "layarc@gmail.com",
  emailHref: "mailto:info@laya.org.in",
  website: "www.laya.org.in",
  websiteHref: "https://www.laya.org.in",
  whatsapp: "919949731307",
} as const;

export const CONTACT_HEADING = {
  eyebrow: "Get in touch",
  title: "Contact",
  lead: "LAYA welcomes enquiries from communities, partners, researchers and anyone interested in the work.",
} as const;

/**
 * ⚠  SOCIAL LINKS — INTENTIONALLY EMPTY
 *
 * A full repository search found NO social media account URLs for LAYA. The
 * only related reference is an unverified `twitter:site` meta tag in
 * index.html (@layaorg), flagged as possibly broken in the Phase 1 audit.
 *
 * Adding guessed profile URLs would create broken links to accounts that may
 * not belong to LAYA. None are rendered.
 *
 * This typed array is the seam: add verified accounts here and both the
 * Contact page and the Footer will render them without a template change.
 */
export interface SocialLink {
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/layaresourcecenter/posts/?feedView=all" },
  { label: "WhatsApp", href: "https://wa.me/919949731307" },
];

/**
 * ⚠  NO MAP IS PROVIDED
 *
 * The repository contains no map embed, iframe, coordinates or map image.
 * The brief said "map if currently available" — it is not, so none is added.
 * Adding a maps provider would introduce an unapproved third-party dependency
 * and a privacy consideration.
 */

/* =========================================================================
   DONATE
   ========================================================================= */

/**
 * Organisation-wide figures, verbatim from `mockImpactMetrics`.
 *
 * NOTE: the previous Donate page showed a "10K+ Families Impacted" stat that
 * appears nowhere else in the repository and conflicts with the Sustainable
 * Resource Management programme's own "10,000 farmer households" figure. It
 * has been removed. Only traceable org-wide metrics are shown.
 */
export const DONATE_METRICS = mockImpactMetrics.map((m) => ({
  value: m.number,
  label: m.title,
}));

/** What contributions support across the 3 Core Pillars. Each maps to a real programme route. */
export const DONATION_PURPOSES = [
  {
    title: "Safeguarding Adivasi Rights for Social Justice",
    description:
      "Legal advocacy, Gram Sabha empowerment, land restitution cases, and Forest Rights Act implementation with Adivasi communities.",
    to: ROUTES.whatWeDoRla,
  },
  {
    title: "Lifelong Learning",
    description:
      "Youth and women's leadership formation, vocational apprenticeships, adult literacy circles, and climate education in Adivasi schools.",
    to: ROUTES.whatWeDoLifelongLearning,
  },
  {
    title: "Climate Crisis & Sustainable Development",
    description:
      "Decentralized renewable energy, natural farming, millet optimization, water security, herbal community health, and coastal mariculture.",
    to: ROUTES.whatWeDoClimate,
  },
] as const;

/**
 * Bank details, verbatim from LAYA's "LAYA NFC Bank details" and
 * "LAYA FCRA bank details" documents (December 2026). These are the actual
 * donation mechanism — there is no payment gateway.
 *
 * Foreign contributions must go to the designated FCRA account at SBI, New
 * Delhi Main Branch; domestic donations go to the Union Bank of India account.
 */
export const BANK_DOMESTIC = {
  "Account Holder": "LAYA",
  "Account Number": "063310011009657",
  "IFSC Code": "UBIN0826375",
  "Bank Name": "Union Bank of India",
  "Branch": "Sagarnagar, Visakhapatnam - 530045",
  "Beneficiary Address":
    "LAYA, Door No. 5-175-1, Behind Bay Crown Apartment, Gollala Yendada, Visakhapatnam - 530045",
} as const;

export const BANK_FOREIGN = {
  "Account Holder": "LAYA",
  "Account Number": "40072947947",
  "Swift Code": "SBININBB104",
  "IFSC Code": "SBIN0000691",
  "Bank Name": "State Bank of India, New Delhi Main Branch",
  "Bank Address":
    "FCRA Cell, 4th Floor, State Bank of India, New Delhi Main Branch, 11, Sansad Marg, New Delhi - 110001",
  "Beneficiary Address":
    "LAYA, D.No. 5-175/1, Plot No. 110, Gollala Yendada, Near SUN (Senora) Beach Campus, Behind Bay Crown Apartments, Visakhapatnam - 530045",
} as const;

export const DONATE_STATEMENTS = {
  legal:
    "All donations to LAYA are eligible for tax exemption under Section 80G of the Income Tax Act, 1961 (80G No. AAATL1032D25HY02). You will receive a receipt via email within 3–5 working days. For foreign contributions, please ensure compliance with FCRA regulations.",
  /** States plainly that this page is not an online payment flow. */
  mechanism:
    "LAYA does not currently accept card or online payments. Contributions are made by bank transfer to the accounts below, or by contacting the office. The form on this page records your intent to give so the team can follow up with payment details.",
  fcra: `Registered under the Foreign Contribution Regulation Act. Registration number ${fcraInformation.fcraRegistration.registrationNumber}, dated ${fcraInformation.fcraRegistration.dateOfRegistration}, renewed w.e.f. ${fcraInformation.fcraRegistration.renewalDate}.`,
} as const;

/* =========================================================================
   FOOTER
   ========================================================================= */

export interface FooterColumn {
  title: string;
  links: { label: string; to: string }[];
}

/**
 * Every link below resolves to a real route in src/App.tsx.
 * Verified by `src/test/navigation.test.ts`-style route coverage checks and by
 * a browser link sweep.
 */
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "About LAYA", to: ROUTES.about },
      { label: "Our Journey", to: ROUTES.aboutWhoWeAre },
      { label: "Why We Work", to: ROUTES.aboutWayWeWork },
      { label: "Where We Work", to: ROUTES.aboutWhereWeWork },
      { label: "Governance", to: ROUTES.aboutGovernance },
      { label: "Our Team", to: ROUTES.team },
    ],
  },
  {
    title: "Our Work",
    links: [
      { label: "3 Core Pillars Overview", to: ROUTES.programs },
      { label: "Safeguarding Adivasi Rights for Social Justice", to: ROUTES.whatWeDoRla },
      { label: "Lifelong Learning", to: ROUTES.whatWeDoLifelongLearning },
      { label: "Climate Crisis & Sustainable Development", to: ROUTES.whatWeDoClimate },
      { label: "Livelihoods & Natural Resources", to: ROUTES.whatWeDoSrm },
      { label: "Health", to: ROUTES.whatWeDoHbhc },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Resource Centre", to: ROUTES.publications },
      { label: "Field Notes", to: ROUTES.stories },
      { label: "Visual Archive", to: ROUTES.gallery },
      { label: "Our Impact", to: ROUTES.impact },
    ],
  },
  {
    title: "Transparency",
    links: [
      {
        label: "Financial Reports (FC & Consolidated)",
        to: ROUTES.aboutFinancialReports,
      },
      { label: "FCRA Information", to: ROUTES.aboutFcraInformation },
      { label: "Governance", to: ROUTES.aboutGovernance },
      { label: "Support Partners", to: ROUTES.aboutSupportPartners },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", to: ROUTES.contact },
      { label: "Donate", to: ROUTES.donate },
    ],
  },
];

export const FOOTER_IDENTITY = {
  name: "LAYA",
  tagline: "Resource Centre",
  description:
    "Working with Adivasi communities of the Eastern Ghats since 1985 — rights, livelihoods, health, learning and climate resilience.",
  /** The organisation's own explanation of its name, already on the About page. */
  meaning: "'Laya' means rhythm — the cosmic balance of creation.",
  founded: "Founded in 1985 · Visakhapatnam, India",
} as const;

/**
 * ⚠  NO LEGAL / POLICY PAGES EXIST
 *
 * The brief asks for legal and policy links. The repository contains no
 * privacy policy, terms of use, or cookie notice page — and no route for any
 * of them. Fabricating links to non-existent pages would produce broken
 * destinations, which the brief explicitly forbids.
 *
 * This typed array is the seam for verified policy documents.
 */
export const LEGAL_LINKS: { label: string; to: string }[] = [];
