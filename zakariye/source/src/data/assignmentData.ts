export type TabId =
  | 'home'
  | 'overview'
  | 'team'
  | 'slides'
  | 'agencies'
  | 'cases'
  | 'model'
  | 'references'
  | 'downloads';

export interface NavItem {
  id: TabId;
  label: string;
}

export interface OverviewCard {
  number: string;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
}

export interface OecdPrinciple {
  number: string;
  code: number;
  title: string;
  description: string;
}

export interface AgencyRow {
  agency: string;
  statutoryMandate: string;
  indirectTaxRelevance: string;
  informationExpertise: string;
  collaborativeRoleLimits: string;
}

export interface CoordinationCard {
  eyebrow: string;
  title: string;
  body: string;
}

export interface ChallengeCard {
  title: string;
  body: string;
}

export interface CaseStudy {
  eyebrow: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  paragraphs: string[];
  footnote: string;
}

export interface GateStage {
  label: string;
  title: string;
  subtitle: string;
}

export interface GateArchitectureRow {
  gate: string;
  agencies: string;
  oecdPrinciples: string;
  gatewaysSafeguards: string;
  resourcesKpis: string;
}

export interface TeamMember {
  order: number;
  role: string;
  name: string;
  contribution: string;
  timeSlot: string;
  startSlideIndex: number;
  imageSrc: string;
  imageAlt: string;
}

export interface LecturerInfo {
  eyebrow: string;
  name: string;
  course: string;
  imageSrc: string;
  imageAlt: string;
}

export interface PresentationSlide {
  slideNumber: number;
  presenterOrder: number;
  presenterName: string;
  presenterRole: string;
  timeWindow: string;
  title: string;
  bullets: string[];
  keyTakeaway: string;
  imageSrc: string;
  imageAlt: string;
}

export interface DownloadItem {
  id: string;
  formatLabel: string;
  title: string;
  fileName: string;
  mimeType: string;
  description: string;
  href: string;
}

export interface ReferenceItem {
  citation: string;
  url: string;
  sourceType: string;
}

export interface AssignmentContent {
  siteTitle: string;
  university: string;
  collegeAndSchool: string;
  facultySubtitle: string;
  courseCode: string;
  courseName: string;
  courseCodeAndName: string;
  assignmentLabel: string;
  assignmentTopic: string;
  presentationDuration: string;
  uumLogoSrc: string;
  uumCrestSrc: string;
  topicBackgroundSrc: string;
  teamBackgroundSrc: string;
  navItems: NavItem[];
  home: {
    kicker: string;
    heading: string;
    lead: string;
    highlights: Array<{ label: string; value: string }>;
  };
  overview: {
    kicker: string;
    heading: string;
    intro: string;
    cards: OverviewCard[];
  };
  framework: {
    kicker: string;
    heading: string;
    intro: string;
    principles: OecdPrinciple[];
    calloutStrong: string;
    calloutText: string;
  };
  agencies: {
    kicker: string;
    heading: string;
    intro: string;
    rows: AgencyRow[];
    coordinationCards: CoordinationCard[];
  };
  challenges: {
    kicker: string;
    heading: string;
    intro: string;
    cards: ChallengeCard[];
  };
  cases: {
    kicker: string;
    heading: string;
    intro: string;
    studies: CaseStudy[];
  };
  model: {
    kicker: string;
    heading: string;
    intro: string;
    illustrationSrc: string;
    illustrationAlt: string;
    gates: GateStage[];
    calloutStrong: string;
    calloutText: string;
    tableRows: GateArchitectureRow[];
    rolloutNote: string;
  };
  recommendations: {
    kicker: string;
    heading: string;
    intro: string;
    leadIn: string;
    items: string[];
    conclusionParagraphs: string[];
  };
  team: {
    kicker: string;
    heading: string;
    intro: string;
    lecturer: LecturerInfo;
    members: TeamMember[];
  };
  slides: PresentationSlide[];
  downloads: {
    kicker: string;
    heading: string;
    intro: string;
    items: DownloadItem[];
  };
  references: {
    kicker: string;
    heading: string;
    intro: string;
    items: ReferenceItem[];
  };
  footer: {
    university: string;
    course: string;
    topic: string;
    note: string;
  };
}

export const TOPIC_IMAGES = {
  portBg: '/src/assets/images/customs_port_background_1797321575969.jpg',
  auditDesk: '/src/assets/images/tax_audit_analytics_1797321576290.jpg',
  cargoGate: '/src/assets/images/malaysia_cargo_inspection_1797321577090.jpg',
  briefingRoom: '/src/assets/images/interagency_coordination_1797321576035.jpg',
  fiveGatesArt: '/src/assets/images/financial_compliance_network_1797321576210.jpg',
} as const;

export const ASSIGNMENT_CONTENT: AssignmentContent = {
  siteTitle: 'Whole-of-Government Approach | UUM Group 4',
  university: 'UNIVERSITI UTARA MALAYSIA',
  collegeAndSchool: 'College of Business · School of Accounting',
  facultySubtitle: 'COLLEGE OF BUSINESS · GROUP 4 RESEARCH',
  courseCode: 'BKAT5073',
  courseName: 'Indirect Tax Audit & Investigation',
  courseCodeAndName: 'BKAT5073 · Indirect Tax Audit & Investigation',
  assignmentLabel: 'Assignment (2) Group · 20-Minute Presentation',
  assignmentTopic: 'Whole-of-Government Approach in Combating Indirect Tax Crimes',
  presentationDuration: '20 Minutes · 4 Presenters (5 Mins Each)',
  uumLogoSrc: '/assets/uum-logo.png',
  uumCrestSrc: '/assets/uum-crest.png',
  topicBackgroundSrc: TOPIC_IMAGES.portBg,
  teamBackgroundSrc: TOPIC_IMAGES.briefingRoom,
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'overview', label: 'Overview' },
    { id: 'team', label: 'Team' },
    { id: 'slides', label: 'Slides' },
    { id: 'agencies', label: 'Agencies' },
    { id: 'cases', label: 'Cases' },
    { id: 'model', label: 'Five Gates' },
    { id: 'references', label: 'References' },
    { id: 'downloads', label: 'Downloads' },
  ],
  home: {
    kicker: 'BKAT5073 · Indirect Tax Audit & Investigation · Group 4',
    heading: 'Whole-of-Government Approach in Combating Indirect Tax Crimes',
    lead: 'Strengthening Malaysia’s multi-agency enforcement from policy coordination to lawful conviction.',
    highlights: [
      { label: 'University', value: 'Universiti Utara Malaysia (UUM) · School of Accounting' },
      { label: 'Course', value: 'BKAT5073 – Indirect Tax Audit & Investigation' },
      { label: 'Course Lecturer', value: 'Assoc. Prof. Dr. Idawati Binti Ibrahim' },
      { label: 'Assignment', value: 'Group Assignment 2 · 20-Minute Presentation' },
    ],
  },
  overview: {
    kicker: 'Simple Research Overview',
    heading: 'Why Agencies Must Work Together',
    intro:
      'Malaysia’s single-stage SST puts heavy compliance pressure on ports, factories, and service firms. When criminal syndicates smuggle goods, evade taxes, bribe officials, and launder money, one agency alone cannot solve the whole case.',
    cards: [
      {
        number: '01',
        title: 'Why Single Agencies Struggle',
        body: 'Tax records, customs manifests, company files, and bank alerts sit in different offices. Strict secrecy laws keep these clues locked in separate silos.',
        imageSrc: TOPIC_IMAGES.cargoGate,
        imageAlt: 'Airport cargo customs inspection terminal',
      },
      {
        number: '02',
        title: 'Clear Legal Boundaries',
        body: 'SST evasion, smuggling, bribery, and money laundering are separate crimes under different Malaysian laws. Good teamwork respects each agency’s legal powers.',
        imageSrc: TOPIC_IMAGES.auditDesk,
        imageAlt: 'Indirect tax audit files and analytics dashboard',
      },
      {
        number: '03',
        title: 'From Clues to Convictions',
        body: 'Sharing risk data early helps investigators separate honest filing mistakes from deliberate tax crime and build strong court-ready evidence.',
        imageSrc: TOPIC_IMAGES.briefingRoom,
        imageAlt: 'Inter-agency legal and enforcement briefing room',
      },
    ],
  },
  framework: {
    kicker: 'Analytical Framework',
    heading: 'Four Selected OECD Principles',
    intro:
      'Applying OECD (2021) Fighting Tax Crime – The Ten Global Principles (2nd ed.), this assignment uses exclusively Principles 2, 5, 6, and 8.',
    principles: [
      {
        number: '02',
        code: 2,
        title: 'Effective strategy',
        description:
          'Use threat and risk assessments to focus RMCD checks on high-risk smuggling corridors, bonded warehouses, and digital services.',
      },
      {
        number: '05',
        code: 5,
        title: 'Defined responsibilities',
        description:
          'Give each agency clear investigative, intelligence, or prosecution duties by law so teams do not overlap or clash.',
      },
      {
        number: '06',
        code: 6,
        title: 'Adequate resources',
        description:
          'Provide trained forensic accountants, digital forensic labs, and analytics tools to turn referrals into court cases.',
      },
      {
        number: '08',
        code: 8,
        title: 'Domestic cooperation',
        description:
          'Build lawful, auditable information-sharing gateways and joint teams across tax, customs, police, FIU, and anti-corruption bodies.',
      },
    ],
    calloutStrong: 'Core insight:',
    calloutText:
      'More committees alone do not stop tax crime. Without lawful data gateways, clear lead rules, and shared skills, multi-agency work stalls (Christensen & Lægreid, 2007; Ansell & Gash, 2008).',
  },
  agencies: {
    kicker: "Malaysia's Institutional Landscape",
    heading: 'Agencies, Mandates & Limits',
    intro:
      'Rigorous WoG analysis respects each Malaysian agency’s actual statutory mandate and jurisdictional boundaries.',
    rows: [
      {
        agency: 'RMCD',
        statutoryMandate:
          'Customs Act 1967 (Act 235); Sales Tax Act 2018 (Act 806); Service Tax Act 2018 (Act 807)',
        indirectTaxRelevance:
          'Administers and investigates SST, customs duties, excise, and smuggling',
        informationExpertise:
          'Customs declarations, manifests, bonded-warehouse and SST records',
        collaborativeRoleLimits:
          'Leads SST/customs audits and probes; bound by s. 7 (Act 806), s. 6 (Act 807), and ss. 124A/125A (Act 235); lacks general anti-corruption mandate',
      },
      {
        agency: 'MACC',
        statutoryMandate:
          'Malaysian Anti-Corruption Commission Act 2009 (Act 694)',
        indirectTaxRelevance:
          'Investigates bribery and abuse of office enabling customs or tax leakage',
        informationExpertise:
          'Anti-corruption intelligence, asset-tracing, AML division',
        collaborativeRoleLimits:
          'Investigates corrupt officers and bribers; cannot assess civil SST or customs duties',
      },
      {
        agency: 'PDRM',
        statutoryMandate:
          'Police Act 1967 (Act 344); Criminal Procedure Code (Act 593); AMLA (Act 613)',
        indirectTaxRelevance:
          'Investigates organized smuggling syndicates, Penal Code fraud, and AML predicates',
        informationExpertise:
          'Criminal intelligence, arrest/remand powers, syndicate surveillance',
        collaborativeRoleLimits:
          'Handles organized networks and forged documents; lacks specialized SST assessment jurisdiction',
      },
      {
        agency: 'BNM & FIU',
        statutoryMandate:
          'Central Bank of Malaysia Act 2009 (Act 701); AMLA (Act 613, ss. 8–9, 11–12)',
        indirectTaxRelevance:
          'Competent authority and national FIU for AML/CFT/CPF intelligence',
        informationExpertise:
          'Suspicious transaction reports (STRs), cash threshold reports, financial analytics',
        collaborativeRoleLimits:
          'Not a general criminal investigation agency; authorizes intelligence access to LEAs under s. 9(1) AMLA subject to ss. 9(3) and 11',
      },
      {
        agency: 'IRBM (LHDN)',
        statutoryMandate:
          'Inland Revenue Board of Malaysia Act 1995 (Act 533); Income Tax Act 1967 (Act 53)',
        indirectTaxRelevance:
          'Administers direct income tax; does not administer SST',
        informationExpertise:
          'Direct tax returns, wealth profiles, MyInvois e-invoicing data',
        collaborativeRoleLimits:
          'Cross-checks turnover against SST/customs data; strictly bound by s. 138 ITA secrecy except narrow statutory exceptions',
      },
      {
        agency: 'SSM',
        statutoryMandate:
          'Companies Commission of Malaysia Act 2001 (Act 614); Companies Act 2016 (Act 777)',
        indirectTaxRelevance:
          'Corporate registrar maintaining incorporation and beneficial ownership filings',
        informationExpertise:
          'Directorship, shareholding, statutory accounts, beneficial ownership registries',
        collaborativeRoleLimits:
          'Maps shell/front entities; SSM records alone do not establish criminal wrongdoing without corroborative evidence',
      },
      {
        agency: 'AGC',
        statutoryMandate: 'Federal Constitution, Art. 145(3)',
        indirectTaxRelevance:
          'Sole constitutional authority to institute, conduct, or discontinue criminal proceedings',
        informationExpertise:
          'Prosecutorial discretion, evidentiary vetting, charge formulation',
        collaborativeRoleLimits:
          'Evaluates admissibility and prosecutes in court; does not conduct ordinary field investigations',
      },
      {
        agency: 'NFCC',
        statutoryMandate:
          'National Anti-Financial Crime Centre Act 2019 (Act 822, ss. 3, 16, 18)',
        indirectTaxRelevance:
          'Statutory coordinating centre under Prime Minister’s Department for integrated financial-crime operations',
        informationExpertise:
          'Centralized data system and written notice power to gather information (s. 16)',
        collaborativeRoleLimits:
          'Coordinates multi-agency enforcement; bound by s. 18 secrecy and lacks unrestricted override of other Acts',
      },
    ],
    coordinationCards: [
      {
        eyebrow: 'Policy coordination',
        title: 'National Coordination Committee (NCC)',
        body: 'Chaired by a Bank Negara Malaysia (BNM) Deputy Governor with BNM as Secretariat, the NCC comprises 17 member ministries, regulators, and law enforcement agencies—including RMCD, MACC, PDRM, IRBM, SSM, AGC, and the NFCC (BNM, n.d.). It oversees AML/CFT/CPF strategies and National Risk Assessments as a policy forum rather than an operational SST enforcement agency.',
      },
      {
        eyebrow: 'Operational coordination',
        title: 'National Anti-Financial Crime Centre (NFCC)',
        body: 'Established under the NFCC Act 2019 (Act 822), the NFCC serves as a statutory operational coordinator managing integrated operations and a centralized data system (FATF & APG, 2025). Neither NCC nor NFCC replaces RMCD tax probes; indirect tax evasion usually enters their scope only when tied to major corruption or money laundering.',
      },
    ],
  },
  challenges: {
    kicker: 'Critical Evaluation',
    heading: 'Implementation Challenges',
    intro:
      'Bridging formal policy coordination and day-to-day operational collaboration exposes five key barriers in developing jurisdictions and Malaysia.',
    cards: [
      {
        title: 'Statutory secrecy barriers',
        body: 'Confidentiality under s. 138 (Act 53), s. 7 (Act 806), s. 6 (Act 807), and ss. 124A/125A (Act 235) restricts routine flows. Act 822 s. 16 (subject to s. 18) and AMLA s. 9(1) (subject to ss. 9(3), 11, 12) do not override all revenue secrecy or convert FIU intelligence into court evidence.',
      },
      {
        title: 'Four legal data categories',
        body: 'Lawful Principle 8 sharing keeps four categories distinct: (i) statutory gateway/MOU data (e.g., MyInvois–RMCD cross-checks); (ii) FIU intelligence under AMLA s. 9; (iii) formal evidence via warrants/notices; and (iv) protected taxpayer or informer records.',
      },
      {
        title: 'Mandate overlap & unclear lead',
        body: 'Horizontal WoG bodies clash with vertical budgets and agency KPIs (Christensen & Lægreid, 2007). When smuggling overlaps with bribery and money laundering, NCC membership alone does not settle who commands searches or owns case progression.',
      },
      {
        title: 'Forensic & resource asymmetries',
        body: 'Trade-based money laundering and digital evasion require forensic accountants and cyber-trade analysts (OECD, 2021, 2025). When BNM FIU intelligence outpaces RMCD investigative capacity, capability gaps weaken partner trust (Ansell & Gash, 2008).',
      },
      {
        title: 'Investigation-to-conviction gaps',
        body: 'In the December 2025 Fifth Round MER—despite 24 Compliant and 16 Largely Compliant technical ratings—Malaysia scored Moderate Effectiveness on five Immediate Outcomes, citing difficulties converting financial probes into ML convictions and confiscations (FATF & APG, 2025).',
      },
      {
        title: 'Integrity leaks & developing pressures',
        body: 'Alleged border bribery in Ops Samba 2.0 exposed vulnerability to internal leaks (New Straits Times, 2024). Partner agencies rationally withhold intelligence without strict recipient vetting, compounded by uneven digital infrastructure.',
      },
    ],
  },
  cases: {
    kicker: 'Comparative Case Studies',
    heading: 'Malaysia and Australia',
    intro:
      'Real-world enforcement cases demonstrate both the strengths and the strict legal boundaries of coordinated action.',
    studies: [
      {
        eyebrow: 'Malaysia · Ops Samba 2.0',
        title: 'KLIA Cargo Multi-Agency Operation',
        imageSrc: TOPIC_IMAGES.cargoGate,
        imageAlt: 'International airport cargo customs inspection bay',
        paragraphs: [
          'Conducted from 11 to 25 March 2024 by MACC’s Anti-Money Laundering Division with IRBM and BNM targeting alleged border smuggling and bribery involving RMCD personnel at KLIA Cargo in Sepang (Malay Mail, 2024; Scoop, 2024). MACC led anti-corruption and AML probes, BNM traced mule-account flows, and IRBM verified tax profiles alongside institutional customs engagement.',
          'Enforcement actions included the March 2024 arrest of 34 RMCD officers (Grades 19–44) and 27 private individuals/company owners, seizure of luxury vehicles and devices, and freezing of 231 bank accounts containing roughly RM18 million. In May 2024, MACC announced 23 customs officers and personnel would be charged under s. 17(a) of the MACC Act 2009 and s. 165 of the Penal Code (Malay Mail, 2024; New Straits Times, 2024).',
          'Academic precision requires seven legal distinctions: allegation vs. proven fact; arrest vs. charge; charge vs. conviction; ongoing trial vs. completed prosecution; frozen accounts vs. seized assets; seized assets vs. finally confiscated assets; and MACC’s RM2 billion leakage estimate vs. adjudicated tax loss or recovery. Ops Samba 2.0 combined customs smuggling, bribery, and AML predicates—not SST fraud alone.',
        ],
        footnote:
          'Evidentiary note: Cited 2024 reports establish arrests, freezes, and announced charges, not final judicial outcomes.',
      },
      {
        eyebrow: 'Australia · SFCT',
        title: 'Serious Financial Crime Taskforce',
        imageSrc: TOPIC_IMAGES.briefingRoom,
        imageAlt: 'Government taskforce conference room with legal statutes',
        paragraphs: [
          'Established on 1 July 2015 and led by the Australian Taxation Office (ATO), the SFCT unites AFP, ACIC, ABF, ASIC, AUSTRAC, AGD, Services Australia, and the CDPP (ATO, 2026a). Each partner retains statutory powers while ATO leads prioritization, ABF provides border data, AUSTRAC supplies financial intelligence, AFP investigates crimes, and CDPP advises on prosecution.',
          'From 1 July 2015 to 30 June 2026, published cumulative SFCT outcomes reached 2,870 audits and reviews completed, 112 individuals convicted, over AUD 3.5 billion in liabilities raised, and more than AUD 1.2 billion collected (ATO, 2026a). Within GST enforcement specifically, ATO-led Operation Protego addressed over 57,000 alleged GST refund-fraud participants (ATO, 2026b).',
          'Malaysia cannot directly copy SFCT because Australia unifies income tax and GST under the ATO whereas Malaysia separates IRBM and RMCD. Still, three mechanisms transfer well: formalized lead-agency governance (Principles 2 & 5), ring-fenced multi-year analytics funding (Principle 6), and early CDPP/AGC pre-charge consultation (Principle 8).',
        ],
        footnote:
          'Scope note: Cumulative SFCT figures cover all serious financial crimes—not GST enforcement only.',
      },
    ],
  },
  model: {
    kicker: 'Original Group Proposal',
    heading: "Malaysia's Five Gates Model",
    intro:
      'An original proposed operational chain translating coordination into lawful investigative, prosecutorial, and recovery outcomes mapped to OECD Principles 2, 5, 6, and 8.',
    illustrationSrc: TOPIC_IMAGES.fiveGatesArt,
    illustrationAlt: 'Five Gates architectural compliance workflow',
    gates: [
      { label: 'GATE 01', title: 'DETECT', subtitle: 'Risk identification and triage' },
      { label: 'GATE 02', title: 'SHARE', subtitle: 'Lawful intelligence exchange' },
      { label: 'GATE 03', title: 'INVESTIGATE', subtitle: 'Joint, mandate-based inquiry' },
      { label: 'GATE 04', title: 'PROSECUTE', subtitle: 'Evidence-led AGC review' },
      { label: 'GATE 05', title: 'RECOVER', subtitle: 'Lawful asset and tax recovery' },
    ],
    calloutStrong: 'Important:',
    calloutText:
      'Malaysia’s Five Gates Model is an original group proposal created for this assignment—not an existing official Malaysian Government framework.',
    tableRows: [
      {
        gate: '1. Detect',
        agencies: 'Lead: RMCD; Support: IRBM, SSM',
        oecdPrinciples: 'Principles 2, 6',
        gatewaysSafeguards: 'Risk matrix; civil vs. criminal triage criteria',
        resourcesKpis:
          'SST/customs analytics unit; KPI: referral precision & false-positive rate',
      },
      {
        gate: '2. Share',
        agencies:
          'Facilitator: NFCC; Intelligence: BNM FIU; Partners: RMCD, IRBM, SSM',
        oecdPrinciples: 'Principle 8',
        gatewaysSafeguards:
          'AMLA s. 9; Act 822 ss. 16 & 18; audit logs respecting s. 138 ITA, s. 7 Act 806, s. 6 Act 807, s. 125A Act 235',
        resourcesKpis:
          'Role-based encrypted portal; KPI: lawful request turnaround & audit compliance',
      },
      {
        gate: '3. Investigate',
        agencies: 'Lead: RMCD / MACC / PDRM (offence-based)',
        oecdPrinciples: 'Principles 5, 6',
        gatewaysSafeguards: 'JIT charter; statutory warrants; insider vetting',
        resourcesKpis:
          'Joint forensic accountants & cyber labs; KPI: % JIT files meeting AGC admissibility',
      },
      {
        gate: '4. Prosecute',
        agencies: 'Lead: AGC (Art. 145(3)); Support: RMCD, MACC, PDRM',
        oecdPrinciples: 'Principles 5, 8',
        gatewaysSafeguards:
          'Early pre-charge case conferencing; prosecutorial independence',
        resourcesKpis:
          'Specialised financial-crime DPPs; KPI: charge & conviction conversion rates',
      },
      {
        gate: '5. Recover',
        agencies: 'Lead: AGC / RMCD / MACC; Support: BNM',
        oecdPrinciples: 'Principles 2, 6',
        gatewaysSafeguards:
          'Judicial oversight; strict frozen vs. seized vs. confiscated separation',
        resourcesKpis:
          'Asset-recovery unit; KPI: net duties/SST collected & final confiscations',
      },
    ],
    rolloutNote:
      'Phased 36-month rollout: Phase 1 (Months 1–6) purpose-limited MOUs & KLIA/Port Klang pilot; Phase 2 (Months 7–18) MyInvois–customs matching & early AGC vetting; Phase 3 (Months 19–36) nationwide scale-up with annual reporting to NCC and Parliament.',
  },
  recommendations: {
    kicker: 'Policy Implications & Conclusion',
    heading: 'Five Evidence-Based Recommendations',
    intro:
      'Translating the Five Gates Model into lawful, measurable, and accountable Malaysian enforcement practice.',
    leadIn:
      'Five justified recommendations translate the Five Gates Model into practice:',
    items: [
      '1. Enact Purpose-Limited Information-Sharing Gateways (Principle 8 / Gate 2): Harmonize s. 138 (Act 53), s. 7 (Act 806), s. 6 (Act 807), s. 125A (Act 235), and ss. 16 & 18 (Act 822) for auditable, criminal-predicate tax intelligence exchange.',
      '2. Adopt a Dedicated Indirect Tax & Illicit-Trade Sub-Strategy (Principle 2 / Gate 1): Embed an indirect-tax risk strategy within NCC/NFCC planning targeting bonded warehouses, free zones, excise smuggling, and digital services.',
      '3. Codify Offence-Based JIT Leadership Charters (Principle 5 / Gate 3): Establish standing JIT procedures designating lead-agency authority across RMCD, MACC, and PDRM alongside internal integrity vetting.',
      '4. Build Joint Forensic and Early AGC Consultation Capacity (Principles 6 & 8 / Gates 3 & 4): Pair cross-agency forensic training with early AGC pre-charge units to close the FATF/APG (2025) investigation-to-conviction gap.',
      '5. Standardize Disaggregated Asset-Recovery Reporting (Principle 2 / Gate 5): Require enforcement reporting to separate estimated leakage, assessed tax liabilities, frozen accounts, seized property, and court-ordered confiscations.',
    ],
    conclusionParagraphs: [
      'A Whole-of-Government approach strengthens indirect tax audit and investigation only when policy-level coordination becomes lawful, properly resourced, and operationally accountable collaboration (Ansell & Gash, 2008; Christensen & Lægreid, 2007). In Malaysia, 17-agency NCC coordination and NFCC operational support coexist with fiscal secrecy clauses, RMCD–IRBM separation, forensic asymmetries, and moderate conviction conversion (FATF & APG, 2025).',
      'Evaluating Ops Samba 2.0 alongside Australia’s SFCT shows that dismantling connected indirect tax, customs, bribery, and money-laundering networks requires respecting distinct agency mandates while connecting detection, lawful intelligence sharing, joint forensics, early AGC consultation, and transparent asset recovery through the proposed Five Gates Model.',
    ],
  },
  team: {
    kicker: 'Group 4 · UUM School of Accounting',
    heading: 'Lecturer & Presenting Team',
    intro:
      'Group 4 · Indirect Tax Audit & Investigation · Click any presenter to jump to their slides.',
    lecturer: {
      eyebrow: 'Course Lecturer',
      name: 'Assoc. Prof. Dr. Idawati Binti Ibrahim',
      course: 'BKAT5073 · Indirect Tax Audit & Investigation',
      imageSrc: '/assets/aistudio/prof_idawati_dbf2296a.jpeg',
      imageAlt: 'Assoc. Prof. Dr. Idawati Binti Ibrahim portrait',
    },
    members: [
      {
        order: 1,
        role: 'Presenter 1',
        name: 'Abdirizak Mohamed Salad',
        contribution: 'Introduction, WoG concept & OECD Principles 2, 5, 6 and 8',
        timeSlot: '00:00 – 05:00 (Slides 1–3)',
        startSlideIndex: 0,
        imageSrc: '/assets/aistudio/Abdirisak_mohamed_salad_672946ae.jpeg',
        imageAlt: 'Abdirizak Mohamed Salad portrait',
      },
      {
        order: 2,
        role: 'Presenter 2',
        name: 'Ahmednour Koosaar Dirie',
        contribution: 'Malaysian agencies, statutory mandates, NCC & NFCC',
        timeSlot: '05:00 – 10:00 (Slides 4–6)',
        startSlideIndex: 3,
        imageSrc: '/assets/aistudio/Ahmednour_koosaar_dirie_8df90952.jpeg',
        imageAlt: 'Ahmednour Koosaar Dirie portrait',
      },
      {
        order: 3,
        role: 'Presenter 3',
        name: 'Sakarie Khalid Abdirahman',
        contribution: 'Implementation challenges, Ops Samba 2.0 & Australia SFCT',
        timeSlot: '10:00 – 15:00 (Slides 7–9)',
        startSlideIndex: 6,
        imageSrc: '/assets/aistudio/sakarie_khalid_Abdirahman_4e379e6e.jpeg',
        imageAlt: 'Sakarie Khalid Abdirahman portrait',
      },
      {
        order: 4,
        role: 'Presenter 4',
        name: 'Deeq Ahmed Mohamed',
        contribution: 'Five Gates Model, recommendations & conclusion',
        timeSlot: '15:00 – 20:00 (Slides 10–12)',
        startSlideIndex: 9,
        imageSrc: '/assets/aistudio/Deeq_Ahmed_mohamed_b9f7d921.jpeg',
        imageAlt: 'Deeq Ahmed Mohamed portrait',
      },
    ],
  },
  slides: [
    {
      slideNumber: 1,
      presenterOrder: 1,
      presenterName: 'Abdirizak Mohamed Salad',
      presenterRole: 'Presenter 1',
      timeWindow: '00:00 – 01:40',
      title: 'Indirect Tax Crime Convergence in Malaysia',
      bullets: [
        'Tax crime = intentional violation of tax law prosecuted through criminal procedures (OECD, 2021), including VAT/GST/SST.',
        'Customs smuggling (Act 235), public-sector bribery (Act 694), and money laundering (Act 613) remain legally distinct offences.',
        'Malaysia’s single-stage SST (Acts 806 & 807) lacks multi-stage input-tax cross-checking, concentrating risk at ports and manufacturing thresholds.',
        'Investigators must clearly separate administrative error, civil tax recovery, and intentional criminal conduct.',
      ],
      keyTakeaway:
        'Criminal syndicates combine SST evasion, smuggling, bribery, and laundering in one chain—exceeding any single agency’s powers.',
      imageSrc: TOPIC_IMAGES.portBg,
      imageAlt: 'Malaysian maritime cargo port at dusk',
    },
    {
      slideNumber: 2,
      presenterOrder: 1,
      presenterName: 'Abdirizak Mohamed Salad',
      presenterRole: 'Presenter 1',
      timeWindow: '01:40 – 03:20',
      title: 'Why Whole-of-Government (WoG) Matters',
      bullets: [
        'WoG emerged to overcome New Public Management silos by aligning agencies across portfolio boundaries (Christensen & Lægreid, 2007).',
        'Lasting inter-agency cooperation depends on balanced starting conditions, facilitative leadership, clear rules, and trust (Ansell & Gash, 2008).',
        'Adding more agencies without clear statutory gateways and lead rules stalls enforcement in turf rivalry.',
        'Effective WoG separates formal policy meetings from lawful operational evidence building.',
      ],
      keyTakeaway:
        'Integrating customs manifests, tax profiles, corporate records, and FIU alerts turns fragmented clues into prosecutable files.',
      imageSrc: TOPIC_IMAGES.auditDesk,
      imageAlt: 'Tax audit binders and data charts',
    },
    {
      slideNumber: 3,
      presenterOrder: 1,
      presenterName: 'Abdirizak Mohamed Salad',
      presenterRole: 'Presenter 1',
      timeWindow: '03:20 – 05:00',
      title: 'Analytical Scope: OECD (2021) Principles 2, 5, 6 & 8',
      bullets: [
        'Principle 2 (Effective Strategy): Risk-targeted oversight of smuggling corridors, bonded warehouses, and digital services.',
        'Principle 5 (Defined Responsibilities): Clear legal allocation of investigative, intelligence, and prosecutorial duties.',
        'Principle 6 (Adequate Resources): Dedicated budgets, forensic accountants, digital forensics, and data analytics.',
        'Principle 8 (Domestic Co-operation): Lawful, auditable intelligence sharing and joint investigations.',
      ],
      keyTakeaway:
        'Exclusively Principles 2, 5, 6, and 8 form one operational chain: Strategy → Roles → Capacity → Lawful Sharing.',
      imageSrc: TOPIC_IMAGES.fiveGatesArt,
      imageAlt: 'Structured compliance framework illustration',
    },
    {
      slideNumber: 4,
      presenterOrder: 2,
      presenterName: 'Ahmednour Koosaar Dirie',
      presenterRole: 'Presenter 2',
      timeWindow: '05:00 – 06:40',
      title: 'Core Enforcement & Revenue Agencies in Malaysia',
      bullets: [
        'RMCD: Leads SST, customs duty, excise & smuggling probes (Acts 235, 806, 807); bound by statutory secrecy; no general bribery mandate.',
        'IRBM (LHDN): Administers direct income tax & MyInvois data (Acts 533, 53); does not administer SST; bound by s. 138 ITA secrecy.',
        'MACC: Investigates bribery & abuse of office (Act 694); cannot assess civil SST or customs duties.',
        'PDRM: Investigates organised smuggling syndicates, Penal Code fraud & AML predicates (Acts 344, 593, 613).',
      ],
      keyTakeaway:
        'Each agency holds distinct statutory tools and limits—Malaysia divides direct (IRBM) and indirect tax (RMCD) administration.',
      imageSrc: TOPIC_IMAGES.cargoGate,
      imageAlt: 'International cargo inspection and screening gate',
    },
    {
      slideNumber: 5,
      presenterOrder: 2,
      presenterName: 'Ahmednour Koosaar Dirie',
      presenterRole: 'Presenter 2',
      timeWindow: '06:40 – 08:20',
      title: 'Financial Intelligence, Corporate Registry & Prosecution',
      bullets: [
        'BNM & FIU: National AML/CFT/CPF intelligence authority (Act 701; AMLA ss. 8–9, 11–12); shares intelligence via s. 9(1) subject to ss. 9(3) & 11.',
        'SSM: Corporate & beneficial ownership registrar (Acts 614 & 777); helps map shell companies but records alone do not prove crime.',
        'AGC: Sole constitutional authority to institute, conduct, or discontinue criminal charges (Federal Constitution Art. 145(3)).',
      ],
      keyTakeaway:
        'Intelligence analysis (BNM FIU), corporate data (SSM), investigation (RMCD/MACC/PDRM), and prosecution (AGC) remain legally separate.',
      imageSrc: TOPIC_IMAGES.briefingRoom,
      imageAlt: 'Judicial and policy briefing chamber',
    },
    {
      slideNumber: 6,
      presenterOrder: 2,
      presenterName: 'Ahmednour Koosaar Dirie',
      presenterRole: 'Presenter 2',
      timeWindow: '08:20 – 10:00',
      title: 'Coordination Bodies: 17-Agency NCC & NFCC (Act 822)',
      bullets: [
        'NCC: Chaired by a BNM Deputy Governor with 17 member ministries, regulators & LEAs; sets AML/CFT/CPF policy and National Risk Assessments.',
        'NFCC (Act 822): Statutory operational coordinator under the Prime Minister’s Department managing centralized data & s. 16 written notices.',
        'Critical Boundary: Neither NCC nor NFCC replaces substantive RMCD tax audits; Act 822 s. 18 preserves secrecy limits.',
      ],
      keyTakeaway:
        'Routine SST evasion rarely triggers NCC/NFCC action unless linked to major corruption or AML thresholds.',
      imageSrc: TOPIC_IMAGES.auditDesk,
      imageAlt: 'Financial analytics and compliance files',
    },
    {
      slideNumber: 7,
      presenterOrder: 3,
      presenterName: 'Sakarie Khalid Abdirahman',
      presenterRole: 'Presenter 3',
      timeWindow: '10:00 – 11:40',
      title: 'Five Implementation Challenges & FATF/APG (2025)',
      bullets: [
        'Secrecy Silos (P8): s. 138 ITA, s. 7 Act 806, s. 6 Act 807, ss. 124A/125A Act 235 restrict routine sharing; 4 legal data tiers must stay distinct.',
        'Unclear Lead (P5): Horizontal coordination clashes with vertical agency budgets & KPIs (Christensen & Lægreid, 2007).',
        'Forensic Asymmetry (P6): Specialist digital & trade-based ML skills lag behind FIU referrals.',
        'Prosecution Gap (P5 & P8): Dec 2025 Fifth Round MER rated Malaysia Moderately Effective on 5 Immediate Outcomes (FATF & APG, 2025).',
        'Integrity Risks (P2 & P8): Insider leaks deter intelligence sharing without strict unit vetting.',
      ],
      keyTakeaway:
        'Technical compliance is strong (24 C, 16 LC), yet converting complex probes into criminal convictions remains a key bottleneck.',
      imageSrc: TOPIC_IMAGES.briefingRoom,
      imageAlt: 'Briefing room representing governance coordination barriers',
    },
    {
      slideNumber: 8,
      presenterOrder: 3,
      presenterName: 'Sakarie Khalid Abdirahman',
      presenterRole: 'Presenter 3',
      timeWindow: '11:40 – 13:20',
      title: 'Malaysia Case Study: Ops Samba 2.0 (KLIA Cargo)',
      bullets: [
        '11–25 March 2024: MACC AML Division, IRBM & BNM targeted alleged KLIA Cargo smuggling and bribery involving RMCD staff.',
        'Documented actions: 34 RMCD officers & 27 private individuals arrested; 231 accounts (~RM18M) frozen; 23 customs staff announced for charges (May 2024).',
        'Seven legal distinctions: allegation ≠ fact; arrest ≠ charge; charge ≠ conviction; trial ≠ completion; frozen ≠ seized ≠ confiscated; RM2B leakage ≠ recovery.',
        'Lesson: Multi-agency tracing works (P8), yet reactive origin proves need for RMCD risk analytics (P2) & early asset tracing (P6).',
      ],
      keyTakeaway:
        'Ops Samba 2.0 combined customs smuggling, bribery, and AML—media reports establish announced charges, not final verdicts.',
      imageSrc: TOPIC_IMAGES.cargoGate,
      imageAlt: 'Airport air-cargo logistics and customs screening gate',
    },
    {
      slideNumber: 9,
      presenterOrder: 3,
      presenterName: 'Sakarie Khalid Abdirahman',
      presenterRole: 'Presenter 3',
      timeWindow: '13:20 – 15:00',
      title: 'International Benchmark: Australia SFCT',
      bullets: [
        'ATO-led taskforce (est. 1 July 2015) uniting AFP, ACIC, ABF, ASIC, AUSTRAC, AGD, Services Australia & CDPP (ATO, 2026a).',
        '2015–2026 outcomes: 2,870 audits completed, 112 convicted, >AUD 3.5B raised, >AUD 1.2B collected; Operation Protego (>57,000 GST fraud participants).',
        'Transferability Limit: Australia places direct tax & GST under one commissioner (ATO); Malaysia separates IRBM and RMCD.',
        'Transferable Mechanisms: Lead-agency governance, ring-fenced analytics funding, and early CDPP/AGC pre-charge advice.',
      ],
      keyTakeaway:
        'Aggregate SFCT outcomes cover all serious financial crimes—not GST only—yet its taskforce discipline transfers cleanly.',
      imageSrc: TOPIC_IMAGES.portBg,
      imageAlt: 'International port benchmark visual',
    },
    {
      slideNumber: 10,
      presenterOrder: 4,
      presenterName: 'Deeq Ahmed Mohamed',
      presenterRole: 'Presenter 4',
      timeWindow: '15:00 – 16:40',
      title: "Original Proposal: Malaysia's Five Gates Model",
      bullets: [
        'Original Group 4 academic proposal (not an existing official Malaysian Government framework), mapped to OECD Principles 2, 5, 6 & 8.',
        'Gate 1 DETECT (RMCD + IRBM/SSM): Automated risk matrix & formal civil–criminal triage (Principles 2 & 6).',
        'Gate 2 SHARE (NFCC + BNM FIU): Role-based encrypted portal under AMLA s. 9 & Act 822 ss. 16/18 respecting tax secrecy (Principle 8).',
        'Gate 3 INVESTIGATE (RMCD / MACC / PDRM): Offence-based JIT leadership, warrants & insider vetting (Principles 5 & 6).',
        'Gate 4 PROSECUTE (AGC Art. 145(3)) & Gate 5 RECOVER: Early vetting & separated frozen / seized / confiscated reporting.',
      ],
      keyTakeaway:
        'Each gate assigns a clear lead agency, statutory gateway, safeguard, and measurable KPI.',
      imageSrc: TOPIC_IMAGES.fiveGatesArt,
      imageAlt: 'Five Gates structured enforcement workflow',
    },
    {
      slideNumber: 11,
      presenterOrder: 4,
      presenterName: 'Deeq Ahmed Mohamed',
      presenterRole: 'Presenter 4',
      timeWindow: '16:40 – 18:20',
      title: '36-Month Phased Implementation & KPIs',
      bullets: [
        'Phase 1 (Months 1–6): Formalise RMCD–IRBM–MACC–BNM–AGC MOU, civil–criminal triage criteria, and KLIA / Port Klang pilot cell.',
        'Phase 2 (Months 7–18): Deploy lawful MyInvois–customs automated matching via NFCC, joint forensic accreditation & early AGC vetting.',
        'Phase 3 (Months 19–36): Scale nationwide across ports and bonded zones with annual KPI reporting to NCC and Parliament.',
        'KPI Focus: Referral precision, audit turnaround time, % JIT files passing AGC admissibility, conviction rates & net tax recovered.',
      ],
      keyTakeaway:
        'Realistic 3-stage rollout avoids abrupt institutional upheaval while fixing the FATF/APG conviction bottleneck.',
      imageSrc: TOPIC_IMAGES.auditDesk,
      imageAlt: 'Analytics KPI dashboard and tax audit folders',
    },
    {
      slideNumber: 12,
      presenterOrder: 4,
      presenterName: 'Deeq Ahmed Mohamed',
      presenterRole: 'Presenter 4',
      timeWindow: '18:20 – 20:00',
      title: 'Five Recommendations & Conclusion',
      bullets: [
        '1. Enact purpose-limited information gateways aligning s. 138 (Act 53), s. 7 (Act 806), s. 6 (Act 807), s. 125A (Act 235) & Act 822 ss. 16/18.',
        '2. Adopt a dedicated Indirect Tax & Illicit-Trade Sub-Strategy under NCC/NFCC.',
        '3. Codify offence-based JIT leadership charters with strict internal vetting.',
        '4. Invest in joint forensic capacity and early AGC pre-charge consultation cells.',
        '5. Standardise disaggregated asset-recovery reporting (leakage vs. assessed vs. frozen vs. seized vs. confiscated).',
      ],
      keyTakeaway:
        'Whole-of-Government works when policy coordination becomes lawful, resourced, and accountable action from detection to conviction.',
      imageSrc: TOPIC_IMAGES.briefingRoom,
      imageAlt: 'Institutional conference room conclusion',
    },
  ],
  downloads: {
    kicker: 'Assignment Documents',
    heading: 'Download Report & Presentation',
    intro:
      'Download the complete BKAT5073 Group 4 written report (PDF), 20-minute presentation slides (PPTX), or the full developer website ZIP package.',
    items: [
      {
        id: 'report-pdf',
        formatLabel: 'PDF Document',
        title: 'Whole-of-Government Approach in Combating Indirect Tax Crimes — Full Assignment Report (PDF)',
        fileName: 'Whole_of_Government_Indirect_Tax_Crimes_Report_UUM.pdf',
        mimeType: 'application/pdf',
        description:
          'Complete 19-page UUM BKAT5073 written assignment covering OECD Principles 2, 5, 6 & 8, Malaysian agencies, Ops Samba 2.0, Australia SFCT, Malaysia’s Five Gates Model, recommendations, and 26 references.',
        href: '/downloads/Whole_of_Government_Indirect_Tax_Crimes_Report_UUM.pdf',
      },
      {
        id: 'slides-pptx',
        formatLabel: 'PowerPoint (.PPTX)',
        title: 'Whole-of-Government Approach in Combating Indirect Tax Crimes — 20-Minute Presentation (PPTX)',
        fileName: 'Whole_of_Government_Indirect_Tax_Crimes_Presentation_UUM.pptx',
        mimeType:
          'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        description:
          'Ordered 12-slide presentation deck structured for all four Group 4 presenters (5 minutes each), matching UUM Navy & Gold styling.',
        href: '/downloads/Whole_of_Government_Indirect_Tax_Crimes_Presentation_UUM.pptx',
      },
      {
        id: 'developer-zip',
        formatLabel: 'Developer Website Package (.ZIP)',
        title: 'Complete UUM Website Source Code + Ready-to-Host Build (ZIP)',
        fileName: 'UUM_Group4_Developer_Full_Package.zip',
        mimeType: 'application/zip',
        description:
          'Full handover ZIP for your developer: contains the complete editable React/Vite source code (with all member photos, UUM logo, topic visuals, PDF & PPTX) plus a ready-to-upload production dist/ folder and instructions.',
        href: '/downloads/UUM_Group4_Developer_Full_Package.zip',
      },
    ],
  },
  references: {
    kicker: 'Clickable Sources & Further Reading',
    heading: 'References',
    intro:
      'All 26 academic, statutory, and official sources from the UUM report. Click any reference to open its original source.',
    items: [
      {
        citation:
          'Ansell, C., & Gash, A. (2008). Collaborative governance in theory and practice. Journal of Public Administration Research and Theory, 18(4), 543–571.',
        url: 'https://doi.org/10.1093/jopart/mum032',
        sourceType: 'Journal DOI',
      },
      {
        citation:
          'Anti-Money Laundering, Anti-Terrorism Financing and Proceeds of Unlawful Activities Act 2001 (Act 613) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=613&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation:
          'Australian Taxation Office. (2026a). Keep up to date with the taskforce: Serious Financial Crime Taskforce. Australian Government.',
        url: 'https://www.ato.gov.au/about-ato/tax-avoidance/the-fight-against-tax-crime/our-focus/serious-financial-crime-taskforce/keep-up-to-date-with-the-taskforce',
        sourceType: 'ATO Official',
      },
      {
        citation:
          'Australian Taxation Office. (2026b). Operation Protego. Australian Government.',
        url: 'https://www.ato.gov.au/about-ato/tax-avoidance/gst-refund-fraud-attempts/operation-protego',
        sourceType: 'ATO Official',
      },
      {
        citation:
          'Bank Negara Malaysia. (n.d.). National Coordination Committee to Counter Money Laundering (NCC). AML/CFT Portal.',
        url: 'https://amlcft.bnm.gov.my/domestic-coordination',
        sourceType: 'BNM AML/CFT Portal',
      },
      {
        citation: 'Central Bank of Malaysia Act 2009 (Act 701) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=701&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation:
          'Christensen, T., & Lægreid, P. (2007). The whole-of-government approach to public sector reform. Public Administration Review, 67(6), 1059–1066.',
        url: 'https://doi.org/10.1111/j.1540-6210.2007.00797.x',
        sourceType: 'Journal DOI',
      },
      {
        citation: 'Companies Act 2016 (Act 777) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=777&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation: 'Companies Commission of Malaysia Act 2001 (Act 614) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=614&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation: 'Criminal Procedure Code (Act 593) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=593&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation: 'Customs Act 1967 (Act 235) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=235&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation: 'Federal Constitution (Malaysia).',
        url: 'https://lom.agc.gov.my/federal-constitution.php',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation:
          'Financial Action Task Force, & Asia/Pacific Group on Money Laundering. (2025). Anti-money laundering and counter-terrorist financing measures – Malaysia, Fifth Round Mutual Evaluation Report. FATF / APG.',
        url: 'https://www.fatf-gafi.org/content/fatf-gafi/en/countries/detail/Malaysia.html',
        sourceType: 'FATF Country Report',
      },
      {
        citation: 'Income Tax Act 1967 (Act 53) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=53&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation: 'Inland Revenue Board of Malaysia Act 1995 (Act 533) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=533&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation:
          'Malay Mail. (2024, May 23). Leakage of RM2b tax revenue at KLIA cargo section: 23 Customs Dept officers, personnel will be charged, says MACC.',
        url: 'https://www.malaymail.com/amp/news/malaysia/2024/05/23/leakage-of-rm2b-tax-revenue-at-klia-cargo-section-23-customs-dept-officers-personnel-will-be-charged-says-macc/136103',
        sourceType: 'Malay Mail',
      },
      {
        citation:
          'Malaysian Anti-Corruption Commission Act 2009 (Act 694) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=694&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation:
          'National Anti-Financial Crime Centre Act 2019 (Act 822) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=822&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation:
          'New Straits Times. (2024, May 26). 23 Customs officers detained under MACC’s Ops Samba to be charged from May 28.',
        url: 'https://www.nst.com.my/news/nation/2024/05/1053744/23-customs-officers-detained-under-maccs-ops-samba-be-charged-may-28',
        sourceType: 'New Straits Times',
      },
      {
        citation:
          'Organisation for Economic Co-operation and Development. (2016). Illicit trade: Converging criminal networks. OECD Publishing.',
        url: 'https://doi.org/10.1787/9789264251847-en',
        sourceType: 'OECD DOI',
      },
      {
        citation:
          'Organisation for Economic Co-operation and Development. (2021). Fighting tax crime – The ten global principles (2nd ed.). OECD Publishing.',
        url: 'https://doi.org/10.1787/006a6512-en',
        sourceType: 'OECD DOI',
      },
      {
        citation:
          'Organisation for Economic Co-operation and Development. (2025). Designing a tax crime investigation manual: Key elements and considerations. OECD Publishing.',
        url: 'https://doi.org/10.1787/f2870e23-en',
        sourceType: 'OECD DOI',
      },
      {
        citation: 'Police Act 1967 (Act 344) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=344&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation: 'Sales Tax Act 2018 (Act 806) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=806&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
      {
        citation:
          'Scoop. (2024, May 23). MACC’s Op Samba 2.0 detects RM2 bil in tax revenue leakage from March 11 to 25.',
        url: 'https://www.scoop.my/news/200783/maccs-op-samba-2-0-detects-rm2-bil-in-tax-revenue-leakage-from-march-11-to-25/',
        sourceType: 'Scoop',
      },
      {
        citation: 'Service Tax Act 2018 (Act 807) (Malaysia).',
        url: 'https://lom.agc.gov.my/act-detail.php?act=807&lang=BI',
        sourceType: 'Laws of Malaysia (AGC)',
      },
    ],
  },
  footer: {
    university: 'UNIVERSITI UTARA MALAYSIA',
    course: 'BKAT5073 · Indirect Tax Audit & Investigation',
    topic: 'Whole-of-Government Approach in Combating Indirect Tax Crimes',
    note: 'Group 4 Academic Project · Lecturer: Assoc. Prof. Dr. Idawati Binti Ibrahim',
  },
};
