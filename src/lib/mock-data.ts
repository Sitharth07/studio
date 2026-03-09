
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
  modelVersion: string;
  notes?: string;
}

export const AUDIT_LOGS: AuditLog[] = [
  {
    id: 'l1',
    projectId: '1',
    timestamp: '2024-05-20 14:22:10',
    user: 'Sarah Mitchell',
    actionType: 'Admin Override',
    questionAsked: 'Normal Retirement Age',
    aiAnswer: '60 (inferred)',
    confidence: 'Medium',
    humanEdit: '65',
    sourceCited: 'Trust Deed 2023, p.12',
    modelVersion: 'Gemini 2.5 Pro',
    notes: 'Corrected based on Rule 4.2 definitions.'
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
    sourceCited: 'Trust Deed 2023, p.4',
    modelVersion: 'Gemini 2.5 Pro'
  },
  {
    id: 'l3',
    projectId: '1',
    timestamp: '2024-05-21 09:15:22',
    user: 'James Wilson',
    actionType: 'Compliance Check',
    questionAsked: 'Does Franking apply?',
    aiAnswer: 'Yes',
    confidence: 'High',
    humanEdit: null,
    sourceCited: 'Scheme Rules, p.88',
    modelVersion: 'Gemini 2.5 Pro'
  },
  {
    id: 'l4',
    projectId: '2',
    timestamp: '2024-05-21 11:30:00',
    user: 'Admin System',
    actionType: 'Document Upload',
    questionAsked: 'BBS Rules.pdf',
    aiAnswer: 'Ingested',
    confidence: 'High',
    humanEdit: null,
    sourceCited: 'System',
    modelVersion: 'N/A'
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
  message: string;
  traceId: string;
  details?: string;
}

export const SYSTEM_LOGS: SystemLog[] = [
  {
    id: 's1',
    timestamp: '2024-05-22 10:00:00',
    service: 'AI Engine',
    eventType: 'Inference',
    status: 'Success',
    projectId: '1',
    latency: '1.2s',
    message: 'Successful extraction for project PROJ-1',
    traceId: 'tr-8829-xcy'
  },
  {
    id: 's2',
    timestamp: '2024-05-22 10:05:15',
    service: 'Vector DB',
    eventType: 'Indexing',
    status: 'Completed',
    projectId: '1',
    latency: '0.8s',
    message: 'Document segments indexed successfully',
    traceId: 'tr-8830-xbz'
  },
  {
    id: 's3',
    timestamp: '2024-05-22 11:30:22',
    service: 'Ingestion Engine',
    eventType: 'Document OCR',
    status: 'Error',
    projectId: '2',
    latency: '0.5s',
    message: 'OCR Engine failure: Timeout on page 42',
    traceId: 'tr-8831-err',
    details: 'Error: Failed to fetch OCR results from cloud provider. HTTP 504 Gateway Timeout.'
  }
];
