
export interface ComplianceQuestion {
  id: string;
  category: string;
  question: string;
  handlingLogic?: string;
  predefinedOptions?: string[];
}

export interface ExtractionField extends ComplianceQuestion {
  description: string;
  validValues: string;
}

export const COMPLIANCE_QUESTIONS: ComplianceQuestion[] = [
  { 
    id: 'q1', 
    category: 'Scheme Information', 
    question: 'Is the scheme a defined benefit (DB) or defined contribution (DC) scheme?',
    predefinedOptions: ['DB', 'DC', 'Hybrid'],
    handlingLogic: 'Search for "Nature of Benefits" and classify based on the benefit structure definition.'
  },
  { id: 'q2', category: 'Scheme Information', question: 'Scheme Status', predefinedOptions: ['Open', 'Closed', 'PUP'] },
  { id: 'q5', category: 'Scheme Information', question: 'Date Accrual Ceased', predefinedOptions: ['Date', 'N/A'] },
  { id: 'q6', category: 'Definitions', question: 'Normal Retirement Age', predefinedOptions: ['60', '65', 'State Pension Age'] },
  { id: 'q9', category: 'Definitions', question: 'Minimum Retirement Age', predefinedOptions: ['50', '55', '57'] },
  { id: 'q16', category: 'Equalisation', question: 'Have Benefits been Equalised?', predefinedOptions: ['Yes', 'No', 'Partial'] },
  { id: 'q28', category: 'Revaluation', question: 'Does Franking apply?', predefinedOptions: ['Yes', 'No'] },
];

export const EXTRACTION_FIELDS: ExtractionField[] = COMPLIANCE_QUESTIONS.map(q => ({
  ...q,
  description: `Automated extraction for ${q.question}`,
  validValues: q.predefinedOptions?.join(', ') || 'Free text'
}));

export const AUDIT_LOGS = [
  {
    id: 'l1',
    timestamp: '2024-05-20 14:22:10',
    user: 'Sarah M.',
    actionType: 'Answer Edit',
    questionAsked: 'Normal Retirement Age',
    aiAnswer: '60 (inferred)',
    humanEdit: '65',
    sourceCited: 'Trust Deed 2023, p.12'
  },
  {
    id: 'l2',
    timestamp: '2024-05-20 14:25:05',
    user: 'Sarah M.',
    actionType: 'Extraction',
    questionAsked: 'Scheme Type',
    aiAnswer: 'DB',
    humanEdit: null,
    sourceCited: 'Trust Deed 2023, p.4'
  }
];
