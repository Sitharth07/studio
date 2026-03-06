
export interface ComplianceQuestion {
  id: string;
  category: string;
  question: string;
  handlingLogic?: string;
  predefinedOptions?: string[];
}

export interface ExtractionField extends ComplianceQuestion {
  fieldName: string;
  description: string;
  validValues: string;
}

const ALL_CCW_DATA = [
  {
    category: "SCHEME INFORMATION",
    fieldName: "Date Accrual Ceased",
    description: "The date on which pensionable service accrual under the Scheme ceased",
    validValues: "Date",
    handlingLogic: "Locate definitions related to the cessation of benefit accrual or the freezing of the Final Salary section. Extract the specific calendar date associated with the 'Freezing Date' or similar term."
  },
  {
    category: "DEFINITIONS",
    fieldName: "Normal Retirement Age",
    description: "The age specified in the rules at which a member normally retires.",
    validValues: "Integer",
    handlingLogic: "Identify the standard age defined for retirement in the 'Definitions' or 'Appendix'. Distinguish between the target age (e.g., 65) and specific dates (e.g., the last day of the month)."
  },
  {
    category: "DEFINITIONS",
    fieldName: "Minimum Retirement Age",
    description: "The earliest age in which a member can retire in good health.",
    validValues: "Integer",
    handlingLogic: "Search for 'Minimum Pension Age' in the definitions. Identify the age specified for the main UK scheme, noting any jurisdictional differences for the Channel Islands."
  },
  {
    category: "REVALUATION",
    fieldName: "Does Franking apply?",
    description: "Offsetting revaluation of deferred GMP against excess benefits.",
    validValues: "Boolean",
    handlingLogic: "Examine the revaluation or anti-franking provisions in the technical schedules. Determine if the rules permit or explicitly prohibit the offsetting of GMP increases against other benefits."
  },
  {
    category: "REVALUATION",
    fieldName: "Anti Franking Requirements Apply?",
    description: "Compliance with statutory anti-franking legislation.",
    validValues: "Boolean",
    handlingLogic: "Identify if the scheme rules mandate compliance with the anti-franking requirements of the Pension Schemes Act 1993."
  },
  {
    category: "GMP",
    fieldName: "Has the Scheme chosen to convert GMP benefits at retirement?",
    description: "Formal choice regarding GMP conversion process.",
    validValues: "String",
    handlingLogic: "Search for any formal Trustee choice or procedural rules regarding the conversion of GMP into standard scheme benefits at retirement."
  },
  {
    category: "REVALUATION",
    fieldName: "Future Revaluation Assumption - Excess Pension",
    description: "Assumption used to revalue pension in excess of GMP to a future date.",
    validValues: "Rate/Method",
    handlingLogic: "ACTUARIAL ASSUMPTION FORMAT: Identify the methodology for increasing the pension above the GMP (e.g., LPI 5% or RPI). If the document provides a formula but no numerical future projection, return '0%' or 'Fixed per Rules' to satisfy the proforma's assumption requirement."
  },
  {
    category: "REVALUATION",
    fieldName: "Future Revaluation Assumption - GMP (Limited Rate)",
    description: "Assumption to revalue the GMP to a date in the future.",
    validValues: "Rate/Method",
    handlingLogic: "ACTUARIAL ASSUMPTION FORMAT: Identify the statutory or fixed-rate revaluation method for the GMP component during deferment. If only an index (e.g., RPI) is found but no future numerical projection is provided, you MUST return '0.0%' as the current assumption."
  },
  {
    category: "PCLS",
    fieldName: "AVC Commutation",
    description: "PCLS basis for DC benefits (100% or 25%).",
    validValues: "Enum (100%, 25%, No Commutation)",
    handlingLogic: "DEFAULT HIERARCHY: Search for 'AVC' or 'Additional Voluntary Contributions' in retirement benefits. Check if the rules permit the 'entirety' of the AVC pot to be used toward the tax-free lump sum before commuting the main pension.",
    predefinedOptions: ["100%", "25%", "No Commutation"]
  },
  {
    category: "PCLS",
    fieldName: "Commutation Rule",
    description: "Method used to commute pension for cash (Pro Rata or Specific Order).",
    validValues: "Enum (Pro-Rata, Order of Commutation)",
    handlingLogic: "INFERENCE ALLOWED: Search for how the tax-free lump sum reduction is applied. Look for terms like 'proportionate', 'pro-rata', 'across all tranches' -> Pro-Rata. Look for 'sequential', 'order', 'prioritize' -> Order of Commutation.",
    predefinedOptions: ["Pro-Rata", "Order of Commutation"]
  },
  {
    category: "PCLS",
    fieldName: "Does Scheme Specific Lump Sum Protection (SSLSP) apply?",
    description: "Protection for pre 06/04/2006 tax free cash entitlements.",
    validValues: "Boolean",
    handlingLogic: "Identify provisions protecting tax-free cash entitlements that existed prior to April 2006, often referenced via 'Revenue Limits' or historic HMRC practice notes."
  },
  {
    category: "PCLS",
    fieldName: "Current PCLS Basis",
    description: "Basis for commuting pension for a tax free lump sum.",
    validValues: "Enum (Post A-Day Max, 3n/80ths)",
    handlingLogic: "MANDATORY JURISDICTIONAL FILTER: Identify the 'Cash Sum Limit' in the Appendix. If it refers to the 'permitted maximum' under 'Schedule 29 of the Finance Act 2004', you MUST return 'Post A-Day Max'.",
    predefinedOptions: ["Post A-Day Max", "3n/80ths"]
  },
  {
    category: "PCLS",
    fieldName: "Triviality Threshold",
    description: "Monetary threshold for trivial commutation (aggregate limit for cashing out small DB pensions).",
    validValues: "Currency",
    handlingLogic: "Locate the definition of 'Commutation Limit' or 'Trivial Commutation'. Extract the specific monetary amount. UK Statutory default is £30,000."
  },
  {
    category: "PCLS",
    fieldName: "Triviality Small Pots Threshold",
    description: "Monetary threshold for small pots lump sum (per-pot limit for DC/money purchase pensions).",
    validValues: "Currency",
    handlingLogic: "IMPORTANT: This is DIFFERENT from Triviality Threshold. Small Pots applies to individual DC/money purchase pots. UK Statutory default is £10,000 per pot."
  },
  {
    category: "GMP",
    fieldName: "When the member is past GMP age but retiring before Normal Pension Age, do the ERFs still get applied to the GMP?",
    description: "Application of ERFs to GMP source vs XS only.",
    validValues: "Enum (XS Pension Only, Each Source)",
    handlingLogic: "SCHEME-SPECIFIC CALCULATION: Examine the early retirement reduction rules in Rule 13. If reductions apply to 'entire pension', return 'Each Source'.",
    predefinedOptions: ["XS Pension Only", "Each Source"]
  },
  {
    category: "GMP",
    fieldName: "Pension at Date of Retirement does not cover GMP at GMP Age",
    description: "Process if total Scheme Pension does not cover GMP on early retirement.",
    validValues: "Enum (Retirement not allowed, GMP roll back check, Step up pension, Discounted GMP)",
    handlingLogic: "Identify the procedural path for early retirement when the standard pension is below the statutory GMP floor.",
    predefinedOptions: ["Retirement not allowed", "GMP roll back check", "Step up pension", "Discounted GMP"]
  },
  {
    category: "GMP",
    fieldName: "GMP at GMP Age measured against?",
    description: "The portion of the pension compared against the GMP to ensure coverage.",
    validValues: "Enum (Pre 97 Service Pension Only, Whole Pension)",
    handlingLogic: "Determine the scope of service used for the statutory minimum comparison. Look for Pre-1997 service limitations.",
    predefinedOptions: ["Pre 97 Service Pension Only", "Whole Pension"]
  },
  {
    category: "GMP",
    fieldName: "Is the GMP check against the Scheme benefits to be compared against a discounted GMP or the statutory GMP at GMPA?",
    description: "Comparison against a discounted value or fixed statutory value.",
    validValues: "Enum (Discounted GMP, Statutory GMP at GMP Age)",
    handlingLogic: "Identify if the comparison uses the fixed statutory value at age 60/65 or an actuarially discounted value.",
    predefinedOptions: ["Discounted GMP", "Statutory GMP at GMP Age"]
  },
  {
    category: "GMP",
    fieldName: "GMP discount rate to apply",
    description: "The specific interest or discount rate applied to the GMP.",
    validValues: "Rate",
    handlingLogic: "Locate the provision delegating the selection of actuarial factors. Identify if Trustees or Actuary set this assumption."
  },
  {
    category: "PCLS",
    fieldName: "Is there a minimum amount that the member's residual pension can be?",
    description: "Restrictions on the minimum allowable residual pension after commutation.",
    validValues: "Enum (Amount, %, Spouse's pension, GMP at GMPA, GMP at GMPA rolled back)",
    handlingLogic: "Examine commutation limits in technical schedules regarding residual pension floors.",
    predefinedOptions: ["Amount", "%", "Spouse's pension", "GMP at GMPA", "GMP at GMPA rolled back"]
  },
  {
    category: "DEFINITIONS",
    fieldName: "Does the scheme allow for any DC benefits to be exchanged for a pension from the scheme.",
    description: "Conversion of AVCs/DC accounts into a defined benefit pension.",
    validValues: "Boolean",
    handlingLogic: "Search for 'Trustee Powers' regarding AVCs. Check for permission to purchase 'Internal Scheme Benefits'."
  },
  {
    category: "GMP",
    fieldName: "How is GMP treated past GMPD?",
    description: "Methodology for GMP increases past the statutory payment date.",
    validValues: "Enum (LRF, Statutory, Max of LRF or statutory)",
    handlingLogic: "Analyze late retirement provisions in the GMP Schedule regarding Section 15 increases.",
    predefinedOptions: ["LRF", "Statutory", "Max of LRF or statutory"]
  },
  {
    category: "DEFINITIONS",
    fieldName: "Are ERF's applied to the pension revalued to ERD or NRD?",
    description: "Revaluation point used before applying reductions.",
    validValues: "Enum (ERD, NRD)",
    handlingLogic: "Determine the order of operations: Revalue to NRD and cut back, or revalue only to ERD?",
    predefinedOptions: ["ERD", "NRD"]
  },
  {
    category: "DEFINITIONS",
    fieldName: "How are part year ERFs calculated?",
    description: "Interval used for part-year benefit reductions.",
    validValues: "String (Months, Days, Pro-Rata)",
    handlingLogic: "Identify the time unit specified for actuarial reductions (e.g., 'complete months').",
    predefinedOptions: ["Months", "Days", "Pro-Rata"]
  },
  {
    category: "DEFINITIONS",
    fieldName: "Attained age or months early?",
    description: "Basis for determining the early retirement reduction factor.",
    validValues: "String (Attained Age, Years and Months Early)",
    handlingLogic: "Identify if the reduction tables are based on age reached or period remaining.",
    predefinedOptions: ["Attained Age", "Years and Months Early"]
  },
  {
    category: "DEFINITIONS",
    fieldName: "Can members convert DC benefits to a Scheme Pension under the DB Scheme?",
    description: "Do the Rules allow member to convert their DC pot to a pension under the DB Scheme?",
    validValues: "Boolean",
    handlingLogic: "Search for DC to DB conversion rules and specific conversion rates."
  },
  {
    category: "DEATH BENEFITS",
    fieldName: "Is the Spouse/Civil Partner DAR Pension based on the members pre or post commuted pension?",
    description: "Spouse pension basis regarding member commutation.",
    validValues: "Enum (Pre commuted, Post commuted)",
    handlingLogic: "Check if spouse pension is calculated on pension before or after member took cash.",
    predefinedOptions: ["Pre commuted", "Post commuted"]
  },
  {
    category: "DEATH BENEFITS",
    fieldName: "How many years is the members full pension guaranteed for?",
    description: "Length of time pension is guaranteed to be paid (e.g. 5 years).",
    validValues: "Integer",
    handlingLogic: "Identify the guarantee period (typically 5 or 10 years) mentioned in death-in-retirement rules."
  },
  {
    category: "DEATH BENEFITS",
    fieldName: "Does the scheme cater for children's pensions on the death of a member?",
    description: "Do the rules allow for children's pensions to be paid?",
    validValues: "Boolean",
    handlingLogic: "Identify if children's pensions are provided and the eligibility criteria (e.g., age 18 or 23 if in education)."
  }
];

export const EXTRACTION_FIELDS: ExtractionField[] = ALL_CCW_DATA.map((item, idx) => ({
  id: `f${idx + 1}`,
  category: item.category,
  fieldName: item.fieldName,
  question: item.fieldName,
  description: item.description,
  validValues: item.validValues,
  handlingLogic: item.handlingLogic || ""
}));

export const COMPLIANCE_QUESTIONS: ComplianceQuestion[] = ALL_CCW_DATA.map((item, idx) => ({
  id: `q${idx + 1}`,
  category: item.category,
  question: item.fieldName,
  handlingLogic: item.handlingLogic,
  predefinedOptions: item.predefinedOptions
}));

export interface AuditLog {
  id: string;
  projectId: string;
  timestamp: string;
  user: string;
  actionType: string;
  questionAsked: string;
  aiAnswer: string;
  confidence: 'High' | 'Medium' | 'Low';
  humanEdit: string | null;
  sourceCited: string;
}

export const AUDIT_LOGS: AuditLog[] = [
  {
    id: 'l1',
    projectId: '1',
    timestamp: '2024-05-20 14:22:10',
    user: 'Sarah Mitchell',
    actionType: 'Answer Overridden',
    questionAsked: 'Normal Retirement Age',
    aiAnswer: '60 (inferred)',
    confidence: 'Medium',
    humanEdit: '65',
    sourceCited: 'Trust Deed 2023, p.12'
  },
  {
    id: 'l2',
    projectId: '1',
    timestamp: '2024-05-20 14:25:05',
    user: 'Sarah Mitchell',
    actionType: 'AI Extraction',
    questionAsked: 'Date Accrual Ceased',
    aiAnswer: '31/03/2012',
    confidence: 'High',
    humanEdit: null,
    sourceCited: 'Trust Deed 2023, p.4'
  }
];

export interface SystemLog {
  id: string;
  timestamp: string;
  service: string;
  eventType: string;
  status: 'Success' | 'Processing' | 'Error' | 'Completed';
  projectId: string;
  latency: string;
  details?: string;
}

export const SYSTEM_LOGS: SystemLog[] = [
  {
    id: 's1',
    timestamp: '2024-05-22 10:00:00',
    service: 'Ingestion Engine',
    eventType: 'Document OCR',
    status: 'Completed',
    projectId: '1',
    latency: '4.2s'
  },
  {
    id: 's4',
    timestamp: '2024-05-22 11:30:22',
    service: 'Ingestion Engine',
    eventType: 'Document Upload',
    status: 'Error',
    projectId: '2',
    latency: '0.5s',
    details: 'File corruption detected during stream processing.'
  }
];
