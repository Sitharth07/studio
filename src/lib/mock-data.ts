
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

export const COMPLIANCE_QUESTIONS: ComplianceQuestion[] = [
  // Scheme Information
  { 
    id: 'si5', 
    category: 'SCHEME INFORMATION', 
    question: 'Date Accrual Ceased',
    handlingLogic: "Locate definitions related to the cessation of benefit accrual or the freezing of the Final Salary section. Extract the specific calendar date associated with the 'Freezing Date' or similar term."
  },

  // Definitions
  { 
    id: 'def1', 
    category: 'DEFINITIONS', 
    question: 'Normal Retirement Age',
    handlingLogic: "Identify the standard age defined for retirement in the 'Definitions' or 'Appendix'. Distinguish between the target age (e.g., 65) and specific dates (e.g., the last day of the month)."
  },
  { 
    id: 'def4', 
    category: 'DEFINITIONS', 
    question: 'Minimum Retirement Age',
    handlingLogic: "Search for 'Minimum Pension Age' in the definitions. Identify the age specified for the main UK scheme, noting any jurisdictional differences for the Channel Islands."
  },

  // Revaluation
  { 
    id: 'rev1', 
    category: 'REVALUATION', 
    question: 'Does Franking apply?',
    handlingLogic: "Examine the revaluation or anti-franking provisions in the technical schedules. Determine if the rules permit or explicitly prohibit the offsetting of GMP increases against other benefits."
  },
  { 
    id: 'rev2', 
    category: 'REVALUATION', 
    question: 'Anti Franking Requirements Apply?',
    handlingLogic: "Identify if the scheme rules mandate compliance with the anti-franking requirements of the Pension Schemes Act 1993."
  },

  // Pension Commencement Lump Sum
  { 
    id: 'pcls6', 
    category: 'PENSION COMMENCEMENT LUMP SUM', 
    question: 'AVC Commutation',
    handlingLogic: "DEFAULT HIERARCHY: Search for 'AVC' or 'Additional Voluntary Contributions' in retirement benefits. Check if the rules permit the 'entirety' of the AVC pot to be used toward the tax-free lump sum before commuting the main pension. If the text says the pot can be used to provide the cash sum first, return '100%'.",
    predefinedOptions: ["100%", "25%", "No Commutation"]
  },
  { 
    id: 'pcls8', 
    category: 'PENSION COMMENCEMENT LUMP SUM', 
    question: 'Commutation Rule',
    handlingLogic: "INFERENCE ALLOWED: Search for how the tax-free lump sum reduction is applied. Look for terms like 'proportionate', 'pro-rata', 'evenly reduced', 'across all tranches' → these indicate Pro-Rata. Look for 'sequential', 'order', 'prioritize', 'newer rights first', 'by tranche' → these indicate Order of Commutation. INDUSTRY DEFAULT: If no explicit method is stated, private sector DB schemes typically use Pro-Rata commutation. If using default, label as 'Pro-Rata (Industry Default)'.",
    predefinedOptions: ["Pro-Rata", "Order of Commutation"]
  }
];

export const EXTRACTION_FIELDS: ExtractionField[] = [
  {
    id: 'f1',
    category: 'SCHEME INFORMATION',
    fieldName: 'Date Accrual Ceased',
    question: 'Date Accrual Ceased',
    description: 'The date on which pensionable service accrual under the Scheme ceased',
    validValues: 'Date',
    handlingLogic: 'Locate definitions related to the cessation of benefit accrual or the freezing of the Final Salary section. Extract the specific calendar date associated with the \'Freezing Date\' or similar term.'
  },
  {
    id: 'f2',
    category: 'DEFINITIONS',
    fieldName: 'Normal Retirement Age',
    question: 'Normal Retirement Age',
    description: 'The age specified in the rules at which a member normally retires.',
    validValues: 'Integer',
    handlingLogic: 'Identify the standard age defined for retirement in the \'Definitions\' or \'Appendix\'. Distinguish between the target age (e.g., 65) and specific dates (e.g., the last day of the month).'
  }
];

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
  },
  {
    id: 'l3',
    projectId: '2',
    timestamp: '2024-05-21 09:15:33',
    user: 'Senior Analyst',
    actionType: 'AI Extraction',
    questionAsked: 'Minimum Retirement Age',
    aiAnswer: '55',
    confidence: 'High',
    humanEdit: null,
    sourceCited: 'BBS Rules, p.8'
  },
  {
    id: 'l4',
    projectId: '1',
    timestamp: '2024-05-22 11:05:12',
    user: 'Sarah Mitchell',
    actionType: 'Validation',
    questionAsked: 'Commutation Rule',
    aiAnswer: 'Pro-Rata',
    confidence: 'Low',
    humanEdit: 'Order of Commutation',
    sourceCited: 'Scheme Rules, p.24'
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
    id: 's2',
    timestamp: '2024-05-22 10:05:15',
    service: 'Knowledge Base',
    eventType: 'Vector Indexing',
    status: 'Completed',
    projectId: '1',
    latency: '1.8s'
  },
  {
    id: 's3',
    timestamp: '2024-05-22 10:10:45',
    service: 'GenAI Inference',
    eventType: 'Schema Extraction',
    status: 'Success',
    projectId: '1',
    latency: '8.5s'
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
  },
  {
    id: 's5',
    timestamp: '2024-05-22 12:00:00',
    service: 'System Core',
    eventType: 'Project Build',
    status: 'Processing',
    projectId: '3',
    latency: 'N/A'
  }
];
