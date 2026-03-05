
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
  { id: 'si1', category: 'Scheme Information', question: 'Scheme Type', predefinedOptions: ['DB', 'DC', 'Hybrid'] },
  { id: 'si2', category: 'Scheme Information', question: 'Scheme Status', predefinedOptions: ['Open', 'Closed', 'PUP'] },
  { id: 'si3', category: 'Scheme Information', question: 'If PUP with Salary Link, how do we determine the group of members where the Salary Link still applies' },
  { id: 'si4', category: 'Scheme Information', question: 'Contracted Out?', predefinedOptions: ['Yes', 'No'] },
  { id: 'si5', category: 'Scheme Information', question: 'Date Accrual Ceased' },

  // Definitions
  { id: 'def1', category: 'Definitions', question: 'Normal Retirement Age', predefinedOptions: ['60', '65', 'State Pension Age'] },
  { id: 'def2', category: 'Definitions', question: 'Normal Retirement Age Before Equalisation: Males', predefinedOptions: ['60', '65'] },
  { id: 'def3', category: 'Definitions', question: 'Normal Retirement Age Before Equalisation: Females', predefinedOptions: ['60', '65'] },
  { id: 'def4', category: 'Definitions', question: 'Minimum Retirement Age', predefinedOptions: ['50', '55', '57'] },
  { id: 'def5', category: 'Definitions', question: 'Normal Pension Age' },
  { id: 'def6', category: 'Definitions', question: 'Protected Pension Age' },
  { id: 'def7', category: 'Definitions', question: 'Pensionable Service' },
  { id: 'def8', category: 'Definitions', question: 'Scheme/Company Service' },
  { id: 'def9', category: 'Definitions', question: 'Pensionable Salary' },
  { id: 'def10', category: 'Definitions', question: 'Final Pensionable Salary' },

  // Equalisation
  { id: 'eq1', category: 'Equalisation', question: 'Have Benefits been Equalised?', predefinedOptions: ['Yes', 'No', 'Partial'] },
  { id: 'eq2', category: 'Equalisation', question: 'Equalisation Date' },
  { id: 'eq3', category: 'Equalisation', question: 'How are equalised benefits treated?' },
  { id: 'eq4', category: 'Equalisation', question: 'Pre Barber NRA (Male)' },
  { id: 'eq5', category: 'Equalisation', question: 'Pre Barber NRA (Female)' },
  { id: 'eq6', category: 'Equalisation', question: 'Barber NRA (Male)' },
  { id: 'eq7', category: 'Equalisation', question: 'Barber NRA (Female)' },
  { id: 'eq8', category: 'Equalisation', question: 'Post Barber NRA (Male)' },
  { id: 'eq9', category: 'Equalisation', question: 'Post Barber NRA (Female)' },

  // Contracting Out
  { id: 'co1', category: 'Contracting Out', question: 'Date Scheme contracted in' },
  { id: 'co2', category: 'Contracting Out', question: 'Method of contracting in at 06/04/2016' },
  { id: 'co3', category: 'Contracting Out', question: 'GMP Inequality' },
  { id: 'co4', category: 'Contracting Out', question: 'Has the Scheme chosen to convert GMP benefits at retirement?', predefinedOptions: ['Yes', 'No'] },

  // Revaluation
  { id: 'rev1', category: 'Revaluation', question: 'Does Franking apply?', predefinedOptions: ['Yes', 'No'] },
  { id: 'rev2', category: 'Revaluation', question: 'Anti Franking Requirements Apply?', predefinedOptions: ['Yes', 'No'] },
  { id: 'rev3', category: 'Revaluation', question: 'Does a revaluation underpin apply?', predefinedOptions: ['Yes', 'No'] },
  { id: 'rev4', category: 'Revaluation', question: 'If Yes, please state the underpin basis' },
  { id: 'rev5', category: 'Revaluation', question: 'Future Revaluation Assumption - Excess Pension' },
  { id: 'rev6', category: 'Revaluation', question: 'Future Revaluation Assumption - GMP (S148)' },

  // Pension Commencement Lump Sum
  { id: 'pcls1', category: 'Pension Commencement Lump Sum', question: 'Does Scheme Specific Lump Sum Protection (SSLSP) apply?', predefinedOptions: ['Yes', 'No'] },
  { id: 'pcls2', category: 'Pension Commencement Lump Sum', question: 'Current PCLS Basis' },
  { id: 'pcls3', category: 'Pension Commencement Lump Sum', question: 'If 3n80ths, please state whether based on company or scheme service' },
  { id: 'pcls4', category: 'Pension Commencement Lump Sum', question: 'Old PCLS Basis' },
  { id: 'pcls5', category: 'Pension Commencement Lump Sum', question: 'Are any attaching DC benefits included in the cash calculation?', predefinedOptions: ['Yes', 'No'] },
  { id: 'pcls6', category: 'Pension Commencement Lump Sum', question: 'AVC Commutation' },
  { id: 'pcls7', category: 'Pension Commencement Lump Sum', question: 'Cash in Addition' },
  { id: 'pcls8', category: 'Pension Commencement Lump Sum', question: 'Commutation Rule' },
  { id: 'pcls9', category: 'Pension Commencement Lump Sum', question: 'Please State if specific order' },
  { id: 'pcls10', category: 'Pension Commencement Lump Sum', question: 'Triviality Threshold' },
  { id: 'pcls11', category: 'Pension Commencement Lump Sum', question: 'Triviality Small Pots Threshold' },

  // Retirement Benefits - Normal, Early, Late
  { id: 'ret1', category: 'Retirement Benefits', question: 'Pension at Date of Retirement does not cover GMP at GMP Age' },
  { id: 'ret2', category: 'Retirement Benefits', question: 'GMP at GMP Age measured against?' },
  { id: 'ret3', category: 'Retirement Benefits', question: 'Is the GMP check against the Scheme benefits to be compared against a discounted GMP or the statutory GMP at GMPA?' },
  { id: 'ret4', category: 'Retirement Benefits', question: 'GMP discount rate to apply' },
  { id: 'ret5', category: 'Retirement Benefits', question: 'Is there a minimum amount that the member\'s residual pension can be?' },
  { id: 'ret6', category: 'Retirement Benefits', question: 'Does the scheme allow for any DC benefits to be exchanged for a pension from the scheme.', predefinedOptions: ['Yes', 'No'] },
  { id: 'ret7', category: 'Retirement Benefits', question: 'How is GMP treated past GMPD?' },
  { id: 'ret8', category: 'Retirement Benefits', question: 'Are ERF\'s applied to the pension revalued to ERD or NRD?' },
  { id: 'ret9', category: 'Retirement Benefits', question: 'If ERF\'s applied to pension revalued to NRD future unknown revaluation to apply' },
  { id: 'ret10', category: 'Retirement Benefits', question: 'How are part year ERFs calculated?' },
  { id: 'ret11', category: 'Retirement Benefits', question: 'Attained age or months early?' },
  { id: 'ret12', category: 'Retirement Benefits', question: 'Rounding of age or term to retirement for ERFs' },
  { id: 'ret13', category: 'Retirement Benefits', question: 'Rounding rule for interpolated ERFs' },
  { id: 'ret14', category: 'Retirement Benefits', question: 'How are part year LRFs calculated?' },
  { id: 'ret15', category: 'Retirement Benefits', question: 'Attained age or months late?' },
  { id: 'ret16', category: 'Retirement Benefits', question: 'Rounding of age or term past NRD for LRFs' },
  { id: 'ret17', category: 'Retirement Benefits', question: 'Rounding rule for interpolated LRFs' },
  { id: 'ret18', category: 'Retirement Benefits', question: 'How are part year CCFs calculated?' },
  { id: 'ret19', category: 'Retirement Benefits', question: 'Rounding of age for CCFs' },
  { id: 'ret20', category: 'Retirement Benefits', question: 'Rounding rule for interpolated CCFs' },
  { id: 'ret21', category: 'Retirement Benefits', question: 'When the member is past GMP age but retiring before Normal Pension Age, do the ERFs still get applied to the GMP?' },
  { id: 'ret22', category: 'Retirement Benefits', question: 'When the member leaves pensionable service after Normal Pension Age for any source at which date do LRFs start applying?' },
  { id: 'ret23', category: 'Retirement Benefits', question: 'Do old IR Max Scheme limits apply', predefinedOptions: ['Yes', 'No'] },
  { id: 'ret24', category: 'Retirement Benefits', question: 'Do Bridging/Supplementary Pensions apply?', predefinedOptions: ['Yes', 'No'] },
  { id: 'ret25', category: 'Retirement Benefits', question: 'Is the option of Pension Increases Exchange (PIE) offered to members on retirement?', predefinedOptions: ['Yes', 'No'] },

  // Retirement Benefits - Ill Health
  { id: 'ih1', category: 'Retirement Benefits - Ill Health', question: 'Are Early Retirement Factors waived?', predefinedOptions: ['Yes', 'No'] },

  // Death in Deferment (before NRD)
  { id: 'didb1', category: 'Death in Deferment (before NRD)', question: 'Spouse/Civil Partner DID Basis' },
  { id: 'didb2', category: 'Death in Deferment (before NRD)', question: 'If the DID percentage for GMP benefits is greater than DID, how is the difference treated?' },
  { id: 'didb3', category: 'Death in Deferment (before NRD)', question: 'Is a return of the members contributions (ROC) payable on death?', predefinedOptions: ['Yes', 'No'] },
  { id: 'didb4', category: 'Death in Deferment (before NRD)', question: 'If yes, is there any interest payable in addition to the ROC?', predefinedOptions: ['Yes', 'No'] },
  { id: 'didb5', category: 'Death in Deferment (before NRD)', question: 'If interest is payable, please state the level of interest to apply' },
  { id: 'didb6', category: 'Death in Deferment (before NRD)', question: 'Are any other lump sum death benefits payable?', predefinedOptions: ['Yes', 'No'] },
  { id: 'didb7', category: 'Death in Deferment (before NRD)', question: 'If yes, please state the basis' },
  { id: 'didb8', category: 'Death in Deferment (before NRD)', question: 'Does a young spouse reduction apply?', predefinedOptions: ['Yes', 'No'] },
  { id: 'didb9', category: 'Death in Deferment (before NRD)', question: 'If yes, how many years younger before the reduction applies?' },
  { id: 'didb10', category: 'Death in Deferment (before NRD)', question: 'Please state the reduction that applies' },
  { id: 'didb11', category: 'Death in Deferment (before NRD)', question: 'If other please state' },
  { id: 'didb12', category: 'Death in Deferment (before NRD)', question: 'Does the scheme cater for children\'s pensions on the death of a member?', predefinedOptions: ['Yes', 'No'] },
  { id: 'didb13', category: 'Death in Deferment (before NRD)', question: 'Are childrens pensions payable in addition to a dependant pension or is it only payable if there is no eligible dependant?' },
  { id: 'didb14', category: 'Death in Deferment (before NRD)', question: 'If yes, what is the basis for calculating the children\'s pension' },

  // Death in Deferment (after NRD)
  { id: 'dida1', category: 'Death in Deferment (after NRD)', question: 'Spouse/Civil Partner DID Basis' },
  { id: 'dida2', category: 'Death in Deferment (after NRD)', question: 'If the DID percentage for GMP benefits is greater than DID, how is the difference treated?' },
  { id: 'dida3', category: 'Death in Deferment (after NRD)', question: 'Is the basis for calculating the benefits based on the member retiring at or 1 day before date of death?' },
  { id: 'dida4', category: 'Death in Deferment (after NRD)', question: 'Is a return of the members contributions (ROC) payable on death?', predefinedOptions: ['Yes', 'No'] },
  { id: 'dida5', category: 'Death in Deferment (after NRD)', question: 'If yes, is there any interest payable in addition to the ROC?', predefinedOptions: ['Yes', 'No'] },
  { id: 'dida6', category: 'Death in Deferment (after NRD)', question: 'If interest is payable, please state the level of interest to apply' },
  { id: 'dida7', category: 'Death in Deferment (after NRD)', question: 'Are any other lump sum death benefits payable?', predefinedOptions: ['Yes', 'No'] },
  { id: 'dida8', category: 'Death in Deferment (after NRD)', question: 'If yes, please state the basis' },
  { id: 'dida9', category: 'Death in Deferment (after NRD)', question: 'Does a young spouse reduction apply?', predefinedOptions: ['Yes', 'No'] },
  { id: 'dida10', category: 'Death in Deferment (after NRD)', question: 'If yes, how many years younger before the reduction applies?' },
  { id: 'dida11', category: 'Death in Deferment (after NRD)', question: 'Please state the reduction that applies' },
  { id: 'dida12', category: 'Death in Deferment (after NRD)', question: 'If other please state' },
  { id: 'dida13', category: 'Death in Deferment (after NRD)', question: 'Does the scheme cater for children\'s pensions on the death of a member?', predefinedOptions: ['Yes', 'No'] },
  { id: 'dida14', category: 'Death in Deferment (after NRD)', question: 'If yes, what is the basis for calculating the children\'s pension' },

  // Death after Retirement
  { id: 'dar1', category: 'Death after Retirement', question: 'How many years is the members full pension guaranteed for?' },
  { id: 'dar2', category: 'Death after Retirement', question: 'Spouse/Civil Partner DAR Basis' },
  { id: 'dar3', category: 'Death after Retirement', question: 'Is the Spouse/Civil Partner DAR Pension based on the members pre or post commuted pension?' },
  { id: 'dar4', category: 'Death after Retirement', question: 'If the DAR percentage for GMP benefits is greater than DAR, how is the difference treated?' },
  { id: 'dar5', category: 'Death after Retirement', question: 'Does the scheme cater for children\'s pensions on the death of a member?', predefinedOptions: ['Yes', 'No'] },
  { id: 'dar6', category: 'Death after Retirement', question: 'If yes, what is the basis for calculating the children\'s pension' },

  // AVCs/Money Purchase Benefits
  { id: 'avc1', category: 'AVCs/Money Purchase Benefits', question: 'Can members convert DC benefits to a Scheme Pension under the DB Scheme?', predefinedOptions: ['Yes', 'No'] },
  { id: 'avc2', category: 'AVCs/Money Purchase Benefits', question: 'If yes to the above, are there specific conversion rates that apply?' },
  { id: 'avc3', category: 'AVCs/Money Purchase Benefits', question: 'Do any Guaranteed Annuity Rates (GARs) apply?', predefinedOptions: ['Yes', 'No'] },
];

export const EXTRACTION_FIELDS: ExtractionField[] = COMPLIANCE_QUESTIONS.map(q => ({
  ...q,
  fieldName: q.question,
  description: `Automated extraction for ${q.question}`,
  validValues: q.predefinedOptions?.join(', ') || 'Any value'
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
