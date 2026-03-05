export interface ComplianceQuestion {
  id: string;
  category: string;
  question: string;
  handlingLogic?: string;
}

export interface ExtractionField {
  id: string;
  category: string;
  fieldName: string;
  description: string;
  validValues: string;
  handlingLogic: string;
}

export const COMPLIANCE_QUESTIONS: ComplianceQuestion[] = [
  { id: '1', category: 'Scheme Type', question: 'Is the scheme a defined benefit (DB) or defined contribution (DC) scheme?' },
  { id: '2', category: 'Definitions', question: 'What is the Normal Retirement Age defined in the document?' },
  { id: '3', category: 'Definitions', question: 'What is the Minimum Retirement Age?' },
  { id: '4', category: 'Revaluation', question: 'Does Franking apply to deferred members?' },
  { id: '5', category: 'Revaluation', question: 'Are Anti-Franking requirements explicitly met?' },
  { id: '6', category: 'Equalisation', question: 'Is Barber equalisation date clearly defined?' },
  { id: '7', category: 'Retirement Benefits', question: 'Are early retirement reduction factors specified?' },
  { id: '8', category: 'Death Benefits', question: 'Is there a lumpsum death benefit for active members?' },
];

export const EXTRACTION_FIELDS: ExtractionField[] = [
  {
    id: 'f1',
    category: 'Definitions',
    fieldName: 'Minimum Retirement Age',
    description: 'The earliest age a member can retire.',
    validValues: 'Any numeric value',
    handlingLogic: 'Search for "Minimum Pension Age" in definitions and extract the age value.',
  },
  {
    id: 'f2',
    category: 'Definitions',
    fieldName: 'Normal Retirement Age',
    description: 'Age defined in scheme rules for retirement.',
    validValues: 'Any numeric value',
    handlingLogic: 'Identify retirement age in definitions section.',
  },
  {
    id: 'f3',
    category: 'Revaluation',
    fieldName: 'Anti Franking Requirements Apply?',
    description: 'Compliance with statutory anti-franking rules.',
    validValues: 'Yes / No',
    handlingLogic: 'Check revaluation provisions and statutory compliance mentions.',
  },
  {
    id: 'f4',
    category: 'Scheme Type',
    fieldName: 'Scheme Classification',
    description: 'Type of pension arrangement.',
    validValues: 'DB, DC, Hybrid',
    handlingLogic: 'Analyze the benefit structure section to determine the scheme type.',
  },
];
