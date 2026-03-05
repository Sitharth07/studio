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
  // Scheme Information
  { id: 'q1', category: 'Scheme Information', question: 'Is the scheme a defined benefit (DB) or defined contribution (DC) scheme?' },
  { id: 'q2', category: 'Scheme Information', question: 'Scheme Status' },
  { id: 'q3', category: 'Scheme Information', question: 'If PUP with Salary Link, how do we determine the group of members where the Salary Link still applies' },
  { id: 'q4', category: 'Scheme Information', question: 'Contracted Out?' },
  { id: 'q5', category: 'Scheme Information', question: 'Date Accrual Ceased' },

  // Definitions
  { id: 'q6', category: 'Definitions', question: 'Normal Retirement Age' },
  { id: 'q7', category: 'Definitions', question: 'Normal Retirement Age Before Equalisation (Males)' },
  { id: 'q8', category: 'Definitions', question: 'Normal Retirement Age Before Equalisation (Females)' },
  { id: 'q9', category: 'Definitions', question: 'Minimum Retirement Age' },
  { id: 'q10', category: 'Definitions', question: 'Normal Pension Age' },
  { id: 'q11', category: 'Definitions', question: 'Protected Pension Age' },
  { id: 'q12', category: 'Definitions', question: 'Pensionable Service' },
  { id: 'q13', category: 'Definitions', question: 'Scheme/Company Service' },
  { id: 'q14', category: 'Definitions', question: 'Pensionable Salary' },
  { id: 'q15', category: 'Definitions', question: 'Final Pensionable Salary' },

  // Equalisation
  { id: 'q16', category: 'Equalisation', question: 'Have Benefits been Equalised?' },
  { id: 'q17', category: 'Equalisation', question: 'Equalisation Date' },
  { id: 'q18', category: 'Equalisation', question: 'How are equalised benefits treated?' },
  { id: 'q19', category: 'Equalisation', question: 'Pre Barber NRA (Male)' },
  { id: 'q20', category: 'Equalisation', question: 'Pre Barber NRA (Female)' },
  { id: 'q21', category: 'Equalisation', question: 'Barber NRA (Male)' },
  { id: 'q22', category: 'Equalisation', question: 'Barber NRA (Female)' },
  { id: 'q23', category: 'Equalisation', question: 'Post Barber NRA (Male)' },
  { id: 'q24', category: 'Equalisation', question: 'Post Barber NRA (Female)' },

  // Contracting Out
  { id: 'q25', category: 'Contracting Out', question: 'Date Scheme contracted in' },
  { id: 'q26', category: 'Contracting Out', question: 'Method of contracting in at 06/04/2016' },

  // GMP Inequality
  { id: 'q27', category: 'GMP Inequality', question: 'Has the Scheme chosen to convert GMP benefits at retirement?' },

  // Revaluation
  { id: 'q28', category: 'Revaluation', question: 'Does Franking apply?' },
  { id: 'q29', category: 'Revaluation', question: 'Anti Franking Requirements Apply?' },
  { id: 'q30', category: 'Revaluation', question: 'Does a revaluation underpin apply?' },
  { id: 'q31', category: 'Revaluation', question: 'If Yes, please state the underpin basis' },
  { id: 'q32', category: 'Revaluation', question: 'Future Revaluation Assumption – Excess Pension' },
  { id: 'q33', category: 'Revaluation', question: 'Future Revaluation Assumption – GMP (S148)' },

  // PCLS
  { id: 'q34', category: 'Pension Commencement Lump Sum', question: 'Is the PCLS calculation basis defined?' },
  { id: 'q35', category: 'Pension Commencement Lump Sum', question: 'Maximum PCLS allowed under scheme rules?' },

  // Retirement Benefits
  { id: 'q36', category: 'Retirement Benefits', question: 'Normal Retirement logic specified?' },
  { id: 'q37', category: 'Retirement Benefits', question: 'Early Retirement reduction factors specified?' },
  { id: 'q38', category: 'Retirement Benefits', question: 'Late Retirement uplift logic specified?' },
  { id: 'q39', category: 'Retirement Benefits – Ill Health', question: 'Are Early Retirement Factors waived?' },

  // Death in Deferment
  { id: 'q40', category: 'Death in Deferment (Before NRD)', question: 'Spouse pension rules' },
  { id: 'q41', category: 'Death in Deferment (Before NRD)', question: 'Contribution return rules' },
  { id: 'q42', category: 'Death in Deferment (Before NRD)', question: 'Children pension logic' },
  { id: 'q43', category: 'Death in Deferment (After NRD)', question: 'Full calculation rules and benefits structure' },

  // Death After Retirement
  { id: 'q44', category: 'Death After Retirement', question: 'Guarantee period' },
  { id: 'q45', category: 'Death After Retirement', question: 'Spouse pension logic' },
  { id: 'q46', category: 'Death After Retirement', question: 'GMP handling' },
  { id: 'q47', category: 'Death After Retirement', question: 'Children pensions' },

  // AVC / Money Purchase
  { id: 'q48', category: 'AVC / Money Purchase Benefits', question: 'Can members convert DC benefits to a Scheme Pension under the DB Scheme?' },
  { id: 'q49', category: 'AVC / Money Purchase Benefits', question: 'If yes, conversion rates' },
  { id: 'q50', category: 'AVC / Money Purchase Benefits', question: 'Guaranteed Annuity Rates (GARs)' },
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
