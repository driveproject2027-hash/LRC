import { referenceProgramImages } from "@/assets/referenceAssets";
import { illustrationAssets } from "@/assets/illustrationAssets";
import { ROUTES } from "@/lib/routes";

/**
 * LAYA — ABOUT SECTION CONTENT
 * ---------------------------------------------------------------------------
 * Verbatim moved from `src/pages/AboutCategory.tsx`, which held all of this as
 * an inline 483-line `aboutPages` constant.
 *
 * CONTENT INTEGRITY
 *   Every string below — phase titles, year ranges, highlight bullets, board
 *   member names and roles, partner amounts, FCRA numbers, donor receipt rows,
 *   addresses and pincodes — is copied UNCHANGED from the source. Nothing has
 *   been added, softened, merged, reordered or removed.
 *
 *   The only edits are structural: the per-phase decorative `color` keys
 *   (`bg-emerald-500`, `bg-blue-500`, …) were dropped because the redesign uses
 *   a single restrained accent from the design system rather than seven
 *   arbitrary Tailwind colours. No information is lost — those keys carried no
 *   meaning beyond hue.
 *
 * NOTE ON "OUR STORY" vs "OUR JOURNEY"
 *   `/about` (About.tsx) is the organisational story: founding, vision, mission,
 *   goals.
 *   `/about/our-journey` carries the seven-phase historical timeline.
 *   Both are preserved; the navigation labels them "Our Story" and "Our Journey"
 *   respectively.
 */

/* =========================================================================
   WHO WE ARE — organisational identity + the seven-phase journey
   ========================================================================= */

export const whoWeAre = {
  title: "Who We Are",
  subtitle: "Looking Backward... Looking Forward",
  description:
    "LAYA's journey began in 1985 in a remote Adivasi area of East Godavari. Over four decades, we have evolved through multiple phases of learning, legal engagement, unit-based decentralization, and long-term accompaniment with Adivasi communities in the Eastern Ghats.",
  intro:
    "Our involvement with Adivasi communities comprises various phases of engagement, each marked by significant learning, challenges, and growth. From initial grassroots work to establishing resource centers, from legal advocacy to climate action, LAYA has continuously adapted to meet the changing needs of the communities we serve.",
  image: illustrationAssets.forestStewardship.src,
  imageAlt: illustrationAssets.forestStewardship.alt,
  imageCaption: illustrationAssets.forestStewardship.caption,
  imageDisclosure: illustrationAssets.forestStewardship.disclosure,
} as const;

/**
 * THE JOURNEY — all seven phases, verbatim.
 * `highlights` are the exact bullets from the source, in the original order.
 */
export interface JourneyPhase {
  phase: string;
  years: string;
  title: string;
  description: string;
  highlights: string[];
}

export const journeyPhases: JourneyPhase[] = [
  {
    phase: "Phase 1",
    years: "1984–1989",
    title: "Learning from Adivasi Communities",
    description:
      "The entire LAYA team was based at Addateegala, East Godavari district. Initial learning of the worldview of Adivasi communities came from day-to-day interactions with local representatives.",
    highlights: [
      "Learning and responding to land alienation issues",
      "Access to forests and natural resources",
      "Addressing depletion of water resources",
      "Lack of access to government programs",
      "Issues related to agricultural credit",
      "Lack of access to education",
    ],
  },
  {
    phase: "Phase 2",
    years: "1989–1995",
    title: "Establishing Independence",
    description:
      "LAYA was independently registered as a society and the Resource Centre was established at Visakhapatnam. This phase marked the evolution of the youth agenda and alternative education processes.",
    highlights: [
      "Independent registration as a society",
      "Resource Centre established at Visakhapatnam",
      "Evolution of youth agenda",
      "Alternative education processes",
      "Engagement in herbal based health care",
      "Exploration of field base in remote Adivasi belt",
      "Campaign on displacement along river belt",
      "Introduction of decentralized processes",
    ],
  },
  {
    phase: "Phase 3",
    years: "1995–2000",
    title: "Strengthening Systems",
    description:
      "Post 1995, LAYA was registered under FCRA (Foreign Contribution Regulation Act). This phase strengthened management and governance systems and enabled systematic intervention strategies through unit approaches.",
    highlights: [
      "FCRA registration (1995)",
      "Strengthened management systems",
      "Unit-based approach implementation",
      "Structural backbone of LAYA formed",
      "Systematic intervention strategies",
    ],
  },
  {
    phase: "Phase 4",
    years: "2000–2008",
    title: "Climate Action & Health Systems",
    description:
      "LAYA expanded its work to include climate change initiatives and strengthened health systems through the Vanantharam program and various training initiatives.",
    highlights: [
      "Climate change initiatives launched",
      "Vanantharam health systems program",
      "Training and capacity building programs",
      "Networking with national and international organizations",
    ],
  },
  {
    phase: "Phase 5",
    years: "2008–2013",
    title: "Renewable Energy & Expansion",
    description:
      "LAYA expanded its climate work to include renewable energy projects and carbon credit initiatives, working towards sustainable development in Adivasi regions.",
    highlights: [
      "Renewable energy projects initiated",
      "Climate work expansion",
      "Carbon credit initiatives",
      "Sustainable development programs",
    ],
  },
  {
    phase: "Phase 6",
    years: "2013–2020",
    title: "Recognition & Learning Systems",
    description:
      "This phase saw LAYA's new office establishment, UNESCO recognition, and the development of community learning systems. The organization received several awards for its work.",
    highlights: [
      "New office establishment",
      "UNESCO recognition for education work",
      "Community learning systems developed",
      "Awards and recognition received",
      "Strengthened documentation and networking",
    ],
  },
  {
    phase: "Current Phase",
    years: "2020–Present",
    title: "Change Management & Sustainability",
    description:
      "LAYA is currently focused on change management, sustainability, and expanding programs. The organization responded effectively to the pandemic and continues to innovate in its approaches.",
    highlights: [
      "Change management initiatives",
      "Focus on long-term sustainability",
      "Pandemic response systems strengthened",
      "Program expansion and innovation",
      "Social enterprise transition",
      "Digital documentation and networking",
    ],
  },
];

/** Three Core Fields of Work defining LAYA's strategic framework. */
export const coreFieldsOfWork = [
  {
    number: "01",
    title: "Safeguarding Adivasi Rights for Social Justice",
    description:
      "Securing ancestral land tenure, asserting community forest rights under the Forest Rights Act (FRA), empowering Gram Sabhas for self-governance, and providing constitutional legal accompaniment through RLA (Resource for Legal Action) across Scheduled Area districts in Andhra Pradesh.",
    to: ROUTES.ourWorkRla,
    badge: "Land & Forest Rights · Legal Action",
  },
  {
    number: "02",
    title: "Lifelong Learning",
    description:
      "Equipping young Adivasi women and men through contextual education, adult literacy circles, leadership formation, and the vital revitalization of indigenous language, knowledge systems, and cultural dignity.",
    to: ROUTES.ourWorkLifelongLearning,
    badge: "Youth Leadership · Indigenous Knowledge",
  },
  {
    number: "03",
    title: "Climate Crisis & Sustainable Development",
    description:
      "An integrated framework addressing ecological vulnerabilities and building community sovereignty through decentralized renewable energy, participatory climate adaptation, sustainable agriculture, biodiversity conservation, and herbal-based community healthcare.",
    to: ROUTES.ourWorkClimate,
    badge: "Renewable Energy · Ecosystems · Health",
  },
] as const;

export const programAreas = coreFieldsOfWork;

export const leadership = {
  title: "Leadership & Vision",
  description:
    "LAYA's leadership focuses on linking local issues to global concerns through active networking, community partnerships, and policy engagement. Under the guidance of our Executive Director and Board of Management, the organisation maintains a vital bridge between grassroots tribal realities and national and global climate policy.",
  points: [
    "Consolidating workstreams into three interconnected strategic pillars",
    "Linking local community issues to state, national and international policy",
    "Active grassroots networking with 100+ community-based organisations",
    "Long-term institutional resilience, financial stewardship, and governance integrity",
  ],
} as const;

/**
 * Executive Director Statement & Strategic Transition
 * Sourced directly from LAYA Annual Report 2025–2026.
 */
export const executiveDirectorMessage = {
  director: "Siddharth DSouza",
  title: "Executive Director, LAYA",
  date: "September 2026",
  heading: "Illuminating Minds, Changing Lives",
  statement:
    "The year 2025–26 marked a significant transition for LAYA, where we consolidated five workstreams into three strategic themes. A comprehensive peer review strengthened clarity on thematic architecture, human resources, finances, and ecosystem relationships. Despite challenges and staff transitions, LAYA is now more interconnected, purpose-driven, and resilient, reaffirming its commitment to empower marginalized communities.",
  perspectiveQuote: {
    quote: "Give me the strength never to disown the poor or bend my knees before insolent might",
    author: "Rabindranath Tagore",
  },
  teamSummary:
    "A team of 55 members works across these areas, reaching communities and partners through a range of initiatives across the Eastern Ghats.",
} as const;

export const futureVision = {
  title: "Future Vision",
  description:
    "LAYA envisions a future where Adivasi communities are empowered through education for sustainable development and social enterprise initiatives that ensure long-term sustainability and self-reliance.",
  points: [
    "Education for sustainable development",
    "Social enterprise initiatives",
    "Long-term sustainability and self-reliance",
    "Continued accompaniment with Adivasi communities",
  ],
} as const;

/* =========================================================================
   WAY WE WORK
   ========================================================================= */

export interface WorkSection {
  heading: string;
  paragraph: string;
  bullets?: string[];
  image?: string;
}

export const wayWeWork = {
  title: "How We Work",
  subtitle: "Management, systems, and monitoring",
  description:
    "LAYA's management structure and organizational systems are designed to ensure decentralized functioning, transparency, and effective program implementation through unit-based approaches and collaborative partnerships with community-based organizations.",
  sections: [
    {
      heading: "Management",
      paragraph:
        "The management comprises the Executive Director, who takes overall direction and is responsible for resource generation for the organization. The Executive Director is assisted by an Associate Director, who, besides taking responsibility for project-direction-related tasks, also takes specific responsibility for Finance and Administration. The Directors are supported by a Program Policy Team comprising the unit facilitators and personnel in senior management roles.",
      bullets: [
        "Executive Director: Overall direction and resource generation",
        "Associate Director: Project direction, Finance and Administration",
        "Program Policy Team: Unit facilitators and senior management personnel",
        "Unit approach: Decentralized systems for effective functioning",
        "Field collaboration: Adivasi representatives and community-based organisations (CBOs)",
        "Small core personnel with wider outreach through CBO and NGO networks",
      ],
      image: illustrationAssets.multilingualLearning.src,
      imageAlt: illustrationAssets.multilingualLearning.alt,
      imageCaption: illustrationAssets.multilingualLearning.caption,
      imageDisclosure: illustrationAssets.multilingualLearning.disclosure,
    },
    {
      heading: "Organisational Systems",
      paragraph:
        "Our organisational systems encourage the units to function autonomously. In due time, LAYA envisages that some of these units will emerge as autonomous organisations and it will provide a co-ordinating link for a network of organisations. The system encourages transparency and maintains broad policies to facilitate management efficiency.",
      bullets: [
        "Units encouraged to function autonomously in administrative matters",
        "Organic linkages and collaboration between units on the program front",
        "Future vision: Units emerging as autonomous organisations with LAYA as the coordinating link",
        "Transparency and broad policies for management efficiency",
        "Financial standards and principles for daily functioning at main and field offices",
        "Enhanced financial control systems at main office and field offices",
        "Transparent reporting systems with quality standards and regular monitoring",
        "Financial sustainability through service cost recovery and training centre usage",
        "Voluntary contributions for periodicals and publications aiding self-financing",
      ],
    },
    {
      heading: "Monitoring and Reporting Systems",
      paragraph:
        "The LAYA team meets regularly to coordinate, report and plan strategically. Team building and linkages are maintained among staff through structured meetings and learning-sharing sessions.",
      bullets: [
        "Monthly and fortnightly staff meetings organized at the unit and Resource Center level",
        "Quarterly coordination unit meetings organized at unit levels",
        "Six-monthly strategic meetings with the representatives of each of the units",
        "Policy meetings held annually and when required",
        "Sharing of learning from workshops, seminars, training programs attended",
      ],
    },
  ] as WorkSection[],
  points: [
    "The thrust areas, goals and specific objectives, planned activities for each program and the expected outcomes form the basis of the monitoring and reporting systems.",
  ],
  image: illustrationAssets.multilingualLearning.src,
  imageAlt: illustrationAssets.multilingualLearning.alt,
  imageCaption: illustrationAssets.multilingualLearning.caption,
  imageDisclosure: illustrationAssets.multilingualLearning.disclosure,
} as const;

/* =========================================================================
   WHERE WE WORK
   ========================================================================= */

export const whereWeWork = {
  title: "Where We Work",
  subtitle: "Field and resource locations across the Eastern Ghats",
  description:
    "Adivasi regions with wider engagement across coastal, urban and peri-urban communities of northern Andhra Pradesh and through networks and partnerships at state, national and international levels.",
  headquarters: {
    name: "LAYA",
    address: "Plot No. 110, D.No. 5-175/1, Behind Bay Crown Apartments, Yendada, Visakhapatnam, Andhra Pradesh – 530045, India",
    phone: "+91-0891-4805244, +91-9949731307",
    email: "layarc@gmail.com",
    website: "www.laya.org.in",
  },
  locations: [
    {
      name: "LAYA",
      type: "Headquarters",
      district: "Visakhapatnam",
      address: "Plot No. 110, D.No. 5-175/1, Behind Bay Crown Apartments, Yendada, Visakhapatnam, Andhra Pradesh",
      pincode: "530045",
      phone: "+91-0891-4805244, +91-9949731307",
    },
    {
      name: "LAYA Field Unit — Addateegala",
      type: "Field Office",
      district: "Alluri Seetarama Raju District",
      address: "Addateegala, Agency Area (Vanantharam Campus)",
      pincode: "533428",
    },
    {
      name: "LAYA Field Unit — Rampa Chodavaram",
      type: "Field Office",
      district: "Alluri Seetarama Raju District",
      address: "Rampa Chodavaram Agency Area",
      pincode: "533288",
    },
    {
      name: "LAYA Field Unit — Paderu",
      type: "Field Office",
      district: "Alluri Seetarama Raju District",
      address: "Kangaruputtu, Paderu Agency Area",
      pincode: "531077",
    },
    {
      name: "LAYA Field Unit — Veeraghattam",
      type: "Field Office",
      district: "Parvathipuram Manyam District",
      address: "Veeraghattam Agency Area",
      pincode: "532460",
    },
  ],
  coverage: {
    title: "Eastern Ghats Region & Beyond",
    description:
      "Our work spans the tribal belt of northern Andhra Pradesh — Alluri Seetarama Raju, Parvathipuram Manyam, Visakhapatnam, and adjoining coastal and peri-urban areas — accompanying Adivasi communities through rights, livelihoods, health, and climate action.",
    districts: ["Alluri Seetarama Raju", "Parvathipuram Manyam", "Visakhapatnam", "East Godavari", "Srikakulam"],
  },
  points: [
    "Field presence is linked with district-level partnerships and community institutions across the Eastern Ghats.",
  ],
  image: illustrationAssets.easternGhatsLandscape.src,
  imageAlt: illustrationAssets.easternGhatsLandscape.alt,
  imageCaption: illustrationAssets.easternGhatsLandscape.caption,
  imageDisclosure: illustrationAssets.easternGhatsLandscape.disclosure,
} as const;

/**
 * Annual Program Expenditure (2025–2026)
 * Sourced directly from LAYA Annual Report 2025–2026.
 */
export const programExpenditure = {
  title: "Program Expenditure (2025–2026)",
  subtitle: "Strategic resource allocation across the 3 Core Pillars",
  totalExpenditure: "~ 3.4 CRORES",
  reportingPeriod: "Financial Year 2025–2026",
  source: "LAYA Annual Report 2025–2026",
  pillars: [
    {
      name: "Climate Crisis & Sustainable Development",
      percentage: "60.7%",
      percentNumber: 60.7,
      color: "#1e3a5f",
      description: "Decentralized renewable energy, sustainable agriculture, soil nutrient management, herbal healthcare, clean cookstoves, gravity water systems, and coastal aquaculture.",
    },
    {
      name: "Lifelong Learning",
      percentage: "33.4%",
      percentNumber: 33.4,
      color: "#7664B5",
      description: "Youth and panchayat orientations, vocational & livelihood skills, school education, adult literacy, tuition centres, and CBO capacity building.",
    },
    {
      name: "Safeguarding Adivasi Rights for Social Justice",
      percentage: "5.9%",
      percentNumber: 5.9,
      color: "#55B1EB",
      description: "Legal accompaniment, land restitution cases, constitutional values fellowship, CFR titles under FRA, and PESA policy advocacy.",
    },
  ],
} as const;

/* =========================================================================
   FINANCIAL REPORTS — six annual disclosures
   ========================================================================= */

export const financialReports = {
  title: "Financial Reports",
  subtitle: "Year-wise foreign contribution disclosures",
  description:
    "LAYA publishes annual foreign contribution reports in compliance with FCRA requirements, ensuring transparency and public accountability in all financial operations.",
  intro:
    "LAYA publishes annual foreign contribution reports in compliance with FCRA requirements, ensuring transparency and public accountability in all financial operations.",
  reports: [
    { year: "2025-2026", label: "LAYA's Foreign Contribution", url: "/financials/LAYA-FC-Financials-2025-2026.pdf" },
    { year: "2024-2025", label: "LAYA's Foreign Contribution", url: "/financials/LAYA-FC-Financials-2024-2025.pdf" },
    { year: "2023-2024", label: "LAYA's Foreign Contribution", url: "https://laya.org.in/Finance/Laya-FC-2023-24.pdf" },
    { year: "2022-2023", label: "LAYA's Foreign Contribution", url: "https://laya.org.in/Finance/Laya-FC-2022-2023.pdf" },
    { year: "2021-2022", label: "LAYA's Foreign Contribution", url: "https://laya.org.in/Finance/Laya-FC-2021-2022.pdf" },
    { year: "2020-2021", label: "LAYA's Foreign Contribution", url: "https://laya.org.in/Finance/Laya-FC-2020-2021.pdf" },
    { year: "2019-2020", label: "LAYA's Foreign Contribution", url: "https://laya.org.in/Finance/Laya-FC-2019-2020.pdf" },
  ],
  points: [
    "These disclosures align with LAYA's transparency and governance commitments under the Foreign Contribution Regulation Act (FCRA).",
  ],
} as const;

/* =========================================================================
   FCRA INFORMATION — registration, bank, quarterly receipts
   ========================================================================= */

export interface Receipt {
  donor: string;
  amount: string;
  date: string;
}
export interface ReceiptQuarter {
  name: string;
  receipts: Receipt[];
}
export interface ReceiptYear {
  year: string;
  quarters: ReceiptQuarter[];
}

export const fcraInformation = {
  title: "FCRA Information",
  subtitle: "Foreign Contribution Regulation Act (FCRA), 2010 Related Information",
  description:
    "LAYA is registered under FCRA with complete transparency in financial disclosures as per regulatory requirements.",
  fcraRegistration: {
    registrationNumber: "010350057",
    dateOfRegistration: "28 February 1995",
    renewalDate: "01 October 2022",
  },
  /** From LAYA's "LAYA FCRA bank details" document (Dec 2026). */
  fcraBank: {
    name: "State Bank of India, New Delhi Main Branch",
    address: "FCRA Cell, 4th Floor, State Bank of India, New Delhi Main Branch, 11, Sansad Marg, New Delhi - 110001",
    branchCode: "00691",
    accountNumber: "40072947947",
    ifscCode: "SBIN0000691",
    swiftCode: "SBININBB104",
  },
  /**
   * Statutory registration particulars, from LAYA's "Registration Particulars"
   * document (Dec 2026). Only the particulars are published; the review notes
   * in that document are not page copy.
   */
  registrationParticulars: [
    { label: "Society Registration Number", value: "667/1989" },
    { label: "PAN", value: "AAATL1032D" },
    { label: "12A Registration Number", value: "AAATL1032D25HY01" },
    { label: "80G Registration Number", value: "AAATL1032D25HY02" },
    { label: "NGO Darpan ID", value: "AP/2010/0029000" },
  ],
  financialStatementsLink: "/resources/financial-reports",
  /**
   * Every donor row verbatim — names, amounts and dates exactly as published
   * in LAYA's "Receipts 2023-24 / 2024-25 / 2025-26" documents (Dec 2026),
   * generated from the .docx tables rather than retyped.
   * These are FCRA Rule 13(b) disclosures; do not round or reformat amounts.
   */
  quarterlyReceipts: [
    {
      year: "F.Y 2025 - 2026",
      quarters: [
        {
          name: "Quarter - I (April - June 2025)",
          receipts: [
            { donor: "Green Energy Against Poverty e.V, Kenigsberg 15, 53229 Bonn, Germany", amount: "5,67,040", date: "24.04.2025" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "77,15,175", date: "07.04.2025" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "7,57,906", date: "25.04.2025" },
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany.", amount: "39,83,239", date: "16.05.2025" },
            { donor: "Human Capability Foundation, UK for “Gravity Flow and Solar water pumping system.", amount: "19,89,780", date: "06.05.2025" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "18,94,212", date: "26.05.2025" },
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany. (Project Partner: Christian Commission for Development in Bangladesh – CCDB)", amount: "9,51,838", date: "29.05-2025" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "88,100", date: "06.06.2025" },
            { donor: "Bank Interest", amount: "6,125", date: "07.04.2025" },
            { donor: "Bank Interest", amount: "31,814", date: "25.06.2025" },
          ],
        },
        {
          name: "Quarter - II (July - September 2025)",
          receipts: [
            { donor: "Green Energy Against Poverty e.V, Kenigsberg 15, 53229 Bonn, Germany", amount: "6,25,897", date: "15.07.2025" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "29,88,300", date: "14.07.2025" },
            { donor: "Asia South Pacific Association For Basic & Adult Education , 116 Maginhawa Street Quezon City, Foreign Philippines-1101", amount: "1,71,341", date: "01.08.2025" },
            { donor: "Association for Indias Development Inc , 5011 Tecumseh St Col, 20741 US", amount: "6,92,105", date: "11.08.2025" },
            { donor: "Asha For Education , 440N Barranea Covina, CA 91723", amount: "9,27,000", date: "22.08.2025" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "7,97,243", date: "28.08.2025" },
            { donor: "Bank Interest", amount: "8,464", date: "25.09.2025" },
          ],
        },
        {
          name: "Quarter - III (October- December 2025)",
          receipts: [
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "58,20,500", date: "03.10.2025" },
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany.", amount: "22,59,313", date: "07.10.2025" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "9,03,257", date: "12.11.2025" },
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany. (Project Partner: Christian Commission for Development in Bangladesh – CCDB)", amount: "6,04,304", date: "24.11.2025" },
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany.", amount: "89,21,616", date: "24.12.2025" },
            { donor: "Bank Interest", amount: "7,392", date: "25.12.2025" },
          ],
        },
        {
          name: "Quarter - IV (January-March 2026)",
          receipts: [
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "1,60,442", date: "02.01.2026" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "3,56,900", date: "02.01.2026" },
            { donor: "Association for Indias Development Inc , 5011 Tecumseh St Col, 20741 US", amount: "8,61,028", date: "28.01.2026" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "55,47,270", date: "03.02.2026" },
            { donor: "Germanwatch e.V , DE", amount: "6,43,547", date: "21.02.2026" },
            { donor: "Bank Interest", amount: "9,169", date: "25.03.2026" },
          ],
        },
      ],
    },
    {
      year: "F.Y 2024 - 2025",
      quarters: [
        {
          name: "Quarter - I (April - June 2024)",
          receipts: [
            { donor: "Asha for Education, 340 S Lemon Ave, Ste 2742, Walnut, CA 91789", amount: "4,70,391", date: "04-Apr-2024" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "39,85,650", date: "25-Apr-2024" },
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany.", amount: "45,38,687", date: "29-Apr-2024" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "22,21,188", date: "02-May-2024" },
            { donor: "Global Green Grant Fund, 2840 Wilderness Place, Suite E, Boulder, CO 80301 USA", amount: "8,27,300", date: "07-May-2024" },
            { donor: "Bank Interest", amount: "48,667", date: "30-Jun-2024" },
          ],
        },
        {
          name: "Quarter - II (July - September 2024)",
          receipts: [
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "5,90,940", date: "02-Jul-2024" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "51,75,743", date: "19-Jul-2024" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten, Germany", amount: "7,28,697", date: "20-Aug-2024" },
            { donor: "Green Energy Against Poverty e.V, Kenigsberg 15, 53229 Bonn, Germany", amount: "5,62,531", date: "04-Sep-2024" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "20,74,669", date: "06-Sep-2024" },
            { donor: "SAWEC - USA (Safe Water Educaton Centre), 319 Prestwick Way Edision, NJ, 08820 US", amount: "5,46,755", date: "06-Sep-2024" },
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany.", amount: "68,00,707", date: "12-Sep-2024" },
            { donor: "Association for India's Development (AID), 5011 Tecumseh St, College Park, MD 20740, USA", amount: "7,44,750", date: "20-Sep-2024" },
            { donor: "Bank Interest", amount: "26,428", date: "30-Sep-2024" },
          ],
        },
        {
          name: "Quarter - III (October- December 2024)",
          receipts: [
            { donor: "Asha for Education, 340 S Lemon Ave, Ste 2742, Walnut, CA 91789", amount: "10,78,000", date: "07-Oct-2024" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "24,83,880", date: "25-Nov-2024" },
            { donor: "Germany Watch – G PN 22197", amount: "6,20,259", date: "06-Dec-2024" },
            { donor: "ASPBAE", amount: "2,34,891", date: "29-Nov-2024" },
            { donor: "Bank Interest", amount: "18,681", date: "31-Dec-24" },
          ],
        },
        {
          name: "Quarter - IV (January-March 2025)",
          receipts: [
            { donor: "Bread for the World (BFW)- Protestant Development Service Protestant Agency for Diakonia and Development, P.O. Box 40164 D-10061 Berlin, Germany.", amount: "16,64,867", date: "14-Jan-2025" },
            { donor: "Association for India's Development (AID), 5011 Tecumseh St, College Park, MD 20740, USA", amount: "6,91,200", date: "13-Mar-2025" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "14,20,039", date: "28-Jan-2025" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V, Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "16,14,364", date: "23-Jan-2025" },
            { donor: "ASPBAE", amount: "42,728", date: "30-Jan-2025" },
            { donor: "Bank Interest", amount: "89,189", date: "31-Mar-25" },
          ],
        },
      ],
    },
    {
      year: "F.Y 2023 - 2024",
      quarters: [
        {
          name: "Quarter - I (April - June 2023)",
          receipts: [
            { donor: "Bread for the World(BFW)- Protestant Development Service Protestant Agency for Diakonia and Development,P.O.Box 40164 D-10061 Berlin, Germany.", amount: "23,17,490", date: "12-May-2023" },
            { donor: "HCF Capability Foundation", amount: "29,64,481", date: "24-May-2023" },
            { donor: "HCF Capability Foundation", amount: "3,01,846", date: "24-May-2023" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V., Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "66,72,437.50", date: "24-May-2023" },
            { donor: "iPartner", amount: "1,12,500", date: "15-Jun-2023" },
            { donor: "Bank Interest", amount: "63,118", date: "30-Jun-2023" },
          ],
        },
        {
          name: "Quarter - II (July - September 2023)",
          receipts: [
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V., Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "41,33,925", date: "21-Jul-2023" },
            { donor: "Association for India's Development(AID), 5011 Tecumseh St, College Park, MD 20740, USA", amount: "6,92,495", date: "31-Jul-2023" },
            { donor: "Bread for the World(BFW)- Protestant Development Service Protestant Agency for Diakonia and Development,P.O.Box 40164 D-10061 Berlin, Germany.", amount: "29,70,058", date: "04-Aug-2023" },
            { donor: "Asha for Education, 340 S Lemon Ave, Ste 2742, Walnut, CA 91789", amount: "5,20,000", date: "24-Aug-2023" },
            { donor: "Bank Interest", amount: "59,357", date: "30-Sep-2023" },
          ],
        },
        {
          name: "Quarter - III (October- December 2023)",
          receipts: [
            { donor: "Forderverein e.V.Ashakiran, Sonnebuhlweg 15, 79856 Hinterzarten ,Germany", amount: "6,29,873", date: "25-Oct-2023" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V., Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "53,88,300", date: "20-Nov-2023" },
            { donor: "Bread for the World(BFW)- Protestant Development Service Protestant Agency for Diakonia and Development,P.O.Box 40164 D-10061 Berlin, Germany.", amount: "28,99,413", date: "21-Nov-2023" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V., Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "36,50,900", date: "01-Dec-2023" },
            { donor: "Ashakiran Forderverein Cap, Sonnebuhlweg 15, 79856 Hinterzarten ,Germany", amount: "7,14,192", date: "21-Dec-2023" },
            { donor: "Bank Interest", amount: "72,240", date: "31-Dec-23" },
          ],
        },
        {
          name: "Quarter - IV (January-March 2024)",
          receipts: [
            { donor: "Asha for Education, 340 S Lemon Ave, Ste 2742, Walnut, CA 91789", amount: "40,000", date: "10-Jan-2024" },
            { donor: "Forderverein e.V.Ashakiran, Sonnebuhlweg 15, 79856 Hinterzarten ,Germany", amount: "7,00,315", date: "31-Jan-2024" },
            { donor: "HCF Capability Foundation", amount: "30,11,412", date: "29-Feb-2024" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V., Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "21,54,960", date: "13-Mar-2024" },
            { donor: "Katholische Zentralstelle fur Entwicklungshilfe e.V., Postfach 10 15 45, 52015, Aachen, Deutschland, Germany", amount: "31,43,000", date: "13-Mar-2024" },
            { donor: "Bank Interest", amount: "46,815", date: "31-Mar-24" },
          ],
        },
      ],
    },
  ] as ReceiptYear[],
} as const;

/* =========================================================================
   GOVERNANCE
   ========================================================================= */

export const governance = {
  title: "Governance",
  subtitle: "General Body and Board of Management",
  description:
    "LAYA is governed by a General Body comprising 16 General Body Members from academic and development practice and a Board of Management (BoM) comprising 7 elected members. The BoM meets four times a year and the General Body of LAYA meets once a year.",
  governanceProcesses: [
    "The BoM meeting is preceded as a general practice by a one-day substantive workshop comprising the members of the BoM as well as senior management and coordinators of LAYA.",
    "One of the meetings of the BoM, in a year, includes field exposure and critical reflection on programme activities.",
  ],
  /**
   * ⚠  SOURCE INCONSISTENCY — DO NOT SILENTLY RECONCILE
   *
   * `description` above states the General Body comprises **16** members. The
   * current member list supplied by LAYA ("Info for website – Governance",
   * December 2026) names **13**. The page header reports the organisation's
   * stated figure and the roster shows a note while the two differ.
   *
   * ACTION: confirm with LAYA whether the General Body currently has 16 members.
   */

  /** Stated composition, per the source description. */
  statedComposition: {
    generalBodyCount: 16,
    boardOfManagementCount: 7,
  },

  /**
   * General Body — names and roles verbatim from LAYA's December 2026 list.
   * `photo` is a key into `GOVERNANCE_PHOTOS` (src/assets/governanceAssets.ts).
   */
  generalBody: [
    { name: "Ms. Rama Nandanavanam", role: "Senior Director, Operations, Sikshana Foundation (Bangalore), Hyderabad", nationality: "Indian", photo: "rama-nandanavanam" },
    { name: "Ms. Nandini Narula", role: "Development Consultant, New Delhi", nationality: "Indian", photo: "nandini-narula" },
    { name: "Dr. B. Devi Prasad", role: "Retd. Professor, Centre for Equity for Women, Children and Families, School of Social Work, Tata Institute of Social Sciences, Mumbai", nationality: "Indian", photo: "devi-prasad" },
    { name: "Dr. Lata Narayan", role: "Rtd Professor, Centre for Lifelong Learning, Tata Institute of Social Sciences, Mumbai", nationality: "Indian", photo: "lata-narayan" },
    { name: "Ms. Mani Mistry Elavia", role: "Free Lancer, Facilitator, Child Empowerment, Mumbai", nationality: "Indian", photo: "mani-mistry-elavia" },
    { name: "Prof. Ritesh Khunyakari", role: "Professor, Tata Institute of Social Sciences (TISS), Hyderabad", nationality: "Indian", photo: "ritesh-khunyakari" },
    { name: "Ms. Pallavi Chaman", role: "Director, Finance, Climate Collective Foundation", nationality: "Indian", photo: "pallavi-chaman" },
    { name: "Mr. Sanjay Khatua", role: "Freelance Consultant / Facilitator, Research and Communication concerning Climate - Inclusive Sustainable Development, Bhubaneswar", nationality: "Indian", photo: "sanjay-khatua" },
    { name: "Mr. Walter Mendoza", role: "Development Consultant, Pune", nationality: "Indian", photo: "walter-mendoza" },
    { name: "Dr. D.V.R. Murthy", role: "Vice-Chancellor, Andhra Kesari University, Ongole", nationality: "Indian", photo: "dvr-murthy" },
    { name: "Ms. Shabnam Patel", role: "Architect, Visakhapatnam", nationality: "Indian", photo: "shabnam-patel" },
    { name: "Dr. Biswaranjan Tripura", role: "Assistant Professor, Centre for Social Justice and Governance, School of Social Work, Tata Institute of Social Sciences (TISS), Mumbai", nationality: "Indian" },
    { name: "Ms. Brinda Pancholi", role: "Freelancer, Bangalore", nationality: "Indian", photo: "brinda-pancholi" },
  ] as { name: string; role: string; nationality?: string; photo?: string }[],
  /**
   * Board of Management — 7 elected members, per LAYA's December 2026 list.
   * Names match `generalBody` exactly so the page can find each photo.
   */
  boardOfManagement: [
    { name: "Ms. Rama Nandanavanam", role: "President", designation: "Senior Director, Operations, Sikshana Foundation (Bangalore), Hyderabad" },
    { name: "Dr. B. Devi Prasad", role: "Secretary", designation: "Retd. Professor, Centre for Equity for Women, Children and Families, School of Social Work, Tata Institute of Social Sciences, Mumbai" },
    { name: "Ms. Nandini Narula", role: "Treasurer", designation: "Development Consultant, New Delhi" },
    { name: "Dr. Lata Narayan", role: "Member", designation: "Rtd Professor, Centre for Lifelong Learning, Tata Institute of Social Sciences, Mumbai" },
    { name: "Ms. Mani Mistry Elavia", role: "Member", designation: "Free Lancer, Facilitator, Child Empowerment, Mumbai" },
    { name: "Prof. Ritesh Khunyakari", role: "Member", designation: "Professor, Tata Institute of Social Sciences (TISS), Hyderabad" },
    { name: "Ms. Pallavi Chaman", role: "Member", designation: "Director, Finance, Climate Collective Foundation" },
  ],
} as const;

/* =========================================================================
   SUPPORT PARTNERS — 2023-24 to 2025-26, verbatim amounts
   ========================================================================= */

export interface SupportPartnerRecord {
  name: string;
  location: string;
  amount: string;
}
export interface SupportPartnerYear {
  /** Financial year key, e.g. "2025-2026". */
  year: string;
  /** Label used in the UI, e.g. "2025–26". */
  label: string;
  partners: SupportPartnerRecord[];
}

/**
 * From LAYA's "Our Support Partners" documents for 2023-24, 2024-25 and
 * 2025-26 (December 2026), in the order each document lists them.
 *
 * Normalised from the source, nothing else changed:
 *  - "green energy against poverty e.V." (lower case, duplicated line in the
 *    source) is shown once as "Green Energy Against Poverty e.V.".
 *  - Global Green Grants Fund 2024-25 reads "0.83" with no unit in the source;
 *    shown as "0.83 Million INR" to match every other row.
 */
const SUPPORT_PARTNER_YEARS: SupportPartnerYear[] = [
  {
    year: "2025-2026",
    label: "2025–26",
    partners: [
      { name: "Katholische Zentralstelle fur Entwicklungshilfe e.V.", location: "Aachen, Germany", amount: "22.07 Million INR" },
      { name: "Bread for the World", location: "Berlin, Germany", amount: "16.73 Million INR" },
      { name: "Foerderverein e.V., Ashakiran", location: "Hinterzarten, Germany", amount: "4.95 Million INR" },
      { name: "Association for India's Development (AID)", location: "Maryland, USA", amount: "1.56 Million INR" },
      { name: "Asha for Education", location: "", amount: "0.93 Million INR" },
      { name: "Green Energy Against Poverty e.V.", location: "", amount: "1.12 Million INR" },
      { name: "Human Capability Foundation", location: "", amount: "1.99 Million INR" },
      { name: "Azim Premji Foundation", location: "", amount: "19.39 Million INR" },
      { name: "Tribal Cultural Research & Training Mission, AP", location: "", amount: "2.24 Million INR" },
      { name: "German Watch – G PN 22197", location: "", amount: "0.65 Million INR" },
      { name: "ASPBAE (Asia South Pacific Association for Basic and Adult Education)", location: "", amount: "0.17 Million INR" },
    ],
  },
  {
    year: "2024-2025",
    label: "2024–25",
    partners: [
      { name: "Katholische Zentralstelle fur Entwicklungshilfe e.V.", location: "Aachen, Germany", amount: "18.97 Million INR" },
      { name: "Bread for the World", location: "Berlin, Germany", amount: "13.18 Million INR" },
      { name: "Foerderverein e.V., Ashakiran", location: "Hinterzarten, Germany", amount: "1.82 Million INR" },
      { name: "Association for India's Development (AID)", location: "Maryland, USA", amount: "1.43 Million INR" },
      { name: "Asha for Education", location: "", amount: "1.55 Million INR" },
      { name: "Green Energy Against Poverty e.V.", location: "", amount: "1.08 Million INR" },
      { name: "Human Capability Foundation", location: "", amount: "2.00 Million INR" },
      { name: "Global Green Grants Fund", location: "", amount: "0.83 Million INR" },
      { name: "Department of Science & Technology", location: "", amount: "0.12 Million INR" },
      { name: "Azim Premji Foundation", location: "", amount: "19.52 Million INR" },
      { name: "Tribal Cultural Research & Training Mission, AP", location: "", amount: "2.80 Million INR" },
      { name: "SAWEC Foundation USA", location: "", amount: "0.55 Million INR" },
      { name: "German Watch – G PN 22197", location: "", amount: "0.62 Million INR" },
      { name: "ASPBAE (Asia South Pacific Association for Basic and Adult Education)", location: "", amount: "0.28 Million INR" },
    ],
  },
  {
    year: "2023-2024",
    label: "2023–24",
    partners: [
      { name: "Katholische Zentralstelle fur Entwicklungshilfe e.V.", location: "Aachen, Germany", amount: "25.14 Million INR" },
      { name: "Bread for the World", location: "Berlin, Germany", amount: "8.19 Million INR" },
      { name: "Foerderverein e.V., Ashakiran", location: "Hinterzarten, Germany", amount: "1.34 Million INR" },
      { name: "Association for India's Development (AID)", location: "Maryland, USA", amount: "1.39 Million INR" },
      { name: "Asha for Education", location: "", amount: "0.56 Million INR" },
      { name: "i-Partner India", location: "", amount: "0.11 Million INR" },
      { name: "Human Capability Foundation", location: "", amount: "6.28 Million INR" },
      { name: "Department of Science & Technology", location: "", amount: "1.75 Million INR" },
      { name: "Azim Premji Foundation", location: "", amount: "13.54 Million INR" },
      { name: "Tribal Cultural Research & Training Mission, AP", location: "", amount: "0.99 Million INR" },
      { name: "AP Medicinal & Aromatic Plant Board", location: "", amount: "0.31 Million INR" },
    ],
  },
];

export const supportPartners = {
  title: "Our Support Partners",
  subtitle: `Support partners (${SUPPORT_PARTNER_YEARS[0].label})`,
  description:
    "LAYA's support ecosystem includes international development agencies, foundations, public institutions, and civil society partners.",
  /** Newest year first. */
  years: SUPPORT_PARTNER_YEARS,
  /** The most recent year's listing. */
  partners: SUPPORT_PARTNER_YEARS[0].partners,
};

/** Eyebrow labels used above each page title. */
export const ABOUT_HERO_LABELS: Record<string, string> = {
  "/about/our-journey": "About LAYA",
  "/about/how-we-work": "How LAYA Operates",
  "/organisation/where-we-work": "Andhra Pradesh, India",
  "/resources/financial-reports": "Transparency & Accountability",
  "/resources/fcra-information": "FCRA Compliance",
  "/organisation/governance": "Governance",
  "/organisation/support-partners": "Partners & Allies",
};
