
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
  { 
    id: 'rev5', 
    category: 'REVALUATION', 
    question: 'Future Revaluation Assumption - Excess Pension',
    handlingLogic: "ACTUARIAL ASSUMPTION FORMAT: Identify the methodology for increasing the pension above the GMP (e.g., LPI 5% or RPI). If the document provides a formula but no numerical future projection, return '0%' or 'Fixed per Rules' to satisfy the proforma's assumption requirement."
  },
  { 
    id: 'rev6', 
    category: 'REVALUATION', 
    question: 'Future Revaluation Assumption - GMP (Limited Rate)',
    handlingLogic: "ACTUARIAL ASSUMPTION FORMAT: Identify the statutory or fixed-rate revaluation method for the GMP component during deferment. If only an index (e.g., RPI) is found but no future numerical projection is provided, you MUST return '0.0%' as the current assumption."
  },

  // Contracting Out
  { 
    id: 'co4', 
    category: 'CONTRACTING OUT', 
    question: 'Has the Scheme chosen to convert GMP benefits at retirement?',
    handlingLogic: "Search for any formal Trustee choice or procedural rules regarding the conversion of GMP into standard scheme benefits at retirement."
  },

  // Pension Commencement Lump Sum
  { 
    id: 'pcls1', 
    category: 'PENSION COMMENCEMENT LUMP SUM', 
    question: 'Does Scheme Specific Lump Sum Protection (SSLSP) apply?',
    handlingLogic: "Identify provisions protecting tax-free cash entitlements that existed prior to April 2006, often referenced via 'Revenue Limits' or historic HMRC practice notes."
  },
  { 
    id: 'pcls2', 
    category: 'PENSION COMMENCEMENT LUMP SUM', 
    question: 'Current PCLS Basis',
    handlingLogic: "MANDATORY JURISDICTIONAL FILTER: Identify the 'Cash Sum Limit' in the Appendix. If it refers to the 'permitted maximum' under 'Schedule 29 of the Finance Act 2004', you MUST return 'Post A-Day Max'. IGNORE the 3n/80ths formula in Schedule 2 (Channel Islands) unless specifically asked."
  },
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
  },
  { 
    id: 'pcls10', 
    category: 'PENSION COMMENCEMENT LUMP SUM', 
    question: 'Triviality Threshold',
    handlingLogic: "Locate the definition of 'Commutation Limit' or 'Trivial Commutation'. Extract the specific monetary amount. STATUTORY DEFAULT: If the scheme document does not specify a limit, the UK statutory trivial commutation limit is £30,000. Label as 'Statutory Default' if using this fallback."
  },
  { 
    id: 'pcls11', 
    category: 'PENSION COMMENCEMENT LUMP SUM', 
    question: 'Triviality Small Pots Threshold',
    handlingLogic: "IMPORTANT: This is DIFFERENT from Triviality Threshold. Small Pots applies to individual DC/money purchase pots. STATUTORY DEFAULT: If the scheme document does not specify, the UK statutory small pots limit is £10,000 per pot. Label as 'Statutory Default' if using this fallback."
  },

  // Retirement Benefits
  { 
    id: 'ret1', 
    category: 'RETIREMENT BENEFITS', 
    question: 'Pension at Date of Retirement does not cover GMP at GMP Age',
    handlingLogic: "Identify the procedural path for early retirement when the standard pension is below the statutory GMP floor. Specifically check for 'Step-up' or 'Discounted GMP' methods in the 'Contracting-out' or 'GMP' schedules.",
    predefinedOptions: ["Retirement not allowed", "GMP roll back check", "Step up pension", "Discounted GMP"]
  },
  { 
    id: 'ret2', 
    category: 'RETIREMENT BENEFITS', 
    question: 'GMP at GMP Age measured against?',
    handlingLogic: "Determine the scope of service used for the statutory minimum comparison. Look specifically for rules limiting the check to 'Pre-1997' service in Schedule 1 or technical appendices.",
    predefinedOptions: ["Pre 97 Service Pension Only", "Whole Pension"]
  },
  { 
    id: 'ret3', 
    category: 'RETIREMENT BENEFITS', 
    question: 'Is the GMP check against the Scheme benefits to be compared against a discounted GMP or the statutory GMP at GMPA?',
    handlingLogic: "Search definitions for 'Revalued GMP' or 'GMP Payment Date'. Identify if the comparison uses the fixed statutory value at age 60/65 or an actuarially discounted value.",
    predefinedOptions: ["Discounted GMP", "Statutory GMP at GMP Age"]
  },
  { 
    id: 'ret4', 
    category: 'RETIREMENT BENEFITS', 
    question: 'GMP discount rate to apply',
    handlingLogic: "Locate the provision delegating the selection of actuarial factors. If a specific rate is not in the text, identify if 'Trustees' or 'Actuary' are empowered to set this assumption."
  },
  { 
    id: 'ret5', 
    category: 'RETIREMENT BENEFITS', 
    question: "Is there a minimum amount that the member's residual pension can be?",
    handlingLogic: "Examine commutation limits in technical schedules. Specifically check if the 'Residual Pension' must cover the 'GMP at GMP Age' or statutory minimums.",
    predefinedOptions: ["Amount", "%", "Spouse's pension", "GMP at GMPA", "GMP at GMPA rolled back"]
  },
  { 
    id: 'ret6', 
    category: 'RETIREMENT BENEFITS', 
    question: 'Does the scheme allow for any DC benefits to be exchanged for a pension from the scheme.',
    handlingLogic: "Search for 'Trustee Powers' in the Trust Deed Clauses regarding AVCs. Specifically look for permission to use AVC funds to purchase 'Internal Scheme Benefits' or 'Added Years'."
  },
  { 
    id: 'ret7', 
    category: 'RETIREMENT BENEFITS', 
    question: 'How is GMP treated past GMPD?',
    handlingLogic: "Analyze late retirement provisions in the GMP Schedule. Determine if the rule mandates a comparison (Maximum) between Scheme-specific 'Late Retirement Factors' (LRF) and the statutory Section 15 increases.",
    predefinedOptions: ["LRF", "Statutory", "Max of LRF or statutory"]
  },
  { 
    id: 'ret8', 
    category: 'RETIREMENT BENEFITS', 
    question: "Are ERF's applied to the pension revalued to ERD or NRD?",
    handlingLogic: "Determine the order of operations for Frozen/Final Salary members. Does the rule say to revalue to 'Normal Retirement Date' first and then cut back, or revalue only to the 'Early Retirement Date'?",
    predefinedOptions: ["ERD", "NRD"]
  },
  { 
    id: 'ret10', 
    category: 'RETIREMENT BENEFITS', 
    question: 'How are part year ERFs calculated?',
    handlingLogic: "Identify the time unit specified for actuarial reductions (e.g., 'complete months'). If unspecified, look for the standard administrative practice.",
    predefinedOptions: ["Months", "Days", "Pro-Rata"]
  },
  { 
    id: 'ret11', 
    category: 'RETIREMENT BENEFITS', 
    question: 'Attained age or months early?',
    handlingLogic: "Identify if the reduction tables or rules are based on the 'Age' the member has reached or the 'Period' (Years/Months) remaining until Normal Retirement Date.",
    predefinedOptions: ["Attained Age", "Years and Months Early"]
  },
  { 
    id: 'ret21', 
    category: 'RETIREMENT BENEFITS', 
    question: 'When the member is past GMP age but retiring before Normal Pension Age, do the ERFs still get applied to the GMP?',
    handlingLogic: "SCHEME-SPECIFIC CALCULATION: Examine the early retirement reduction rules in Rule 13 or Schedule 1. If the rules specify that ERFs are applied to the 'entire pension', return 'Each Source'.",
    predefinedOptions: ["XS Pension Only", "Each Source"]
  },

  // Death Benefits
  { 
    id: 'dar1', 
    category: 'DEATH AFTER RETIREMENT', 
    question: 'How many years is the members full pension guaranteed for?',
    handlingLogic: "Where the Rules state when a pension is guaranteed to be paid for a length of time (e.g. 5 years)."
  },
  { 
    id: 'dar3', 
    category: 'DEATH AFTER RETIREMENT', 
    question: 'Is the Spouse/Civil Partner DAR Pension based on the members pre or post commuted pension?',
    handlingLogic: "Whether the spouse/civil partner pension is calculated on the members pension before or after commutation for cash.",
    predefinedOptions: ["Pre commuted", "Post commuted"]
  },
  { 
    id: 'dar5', 
    category: 'DEATH AFTER RETIREMENT', 
    question: "Does the scheme cater for children's pensions on the death of a member?",
    handlingLogic: "Do the rules allow for childrens pensions to be paid on the death of a member? If yes, what is the basis?"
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
  },
  {
    id: 'f3',
    category: 'DEFINITIONS',
    fieldName: 'Minimum Retirement Age',
    question: 'Minimum Retirement Age',
    description: 'The earliest age in which a member can retire in good health.',
    validValues: 'Integer',
    handlingLogic: 'Search for \'Minimum Pension Age\' in the definitions. Identify the age specified for the main UK scheme, noting any jurisdictional differences for the Channel Islands.'
  },
  {
    id: 'f4',
    category: 'REVALUATION',
    fieldName: 'Does Franking apply?',
    question: 'Does Franking apply?',
    description: 'Offsetting revaluation of deferred GMP against excess benefits.',
    validValues: 'Boolean',
    handlingLogic: 'Examine the revaluation or anti-franking provisions in the technical schedules. Determine if the rules permit or explicitly prohibit the offsetting of GMP increases against other benefits.'
  },
  {
    id: 'f5',
    category: 'REVALUATION',
    fieldName: 'Anti Franking Requirements Apply?',
    question: 'Anti Franking Requirements Apply?',
    description: 'Compliance with statutory anti-franking legislation.',
    validValues: 'Boolean',
    handlingLogic: 'Identify if the scheme rules mandate compliance with the anti-franking requirements of the Pension Schemes Act 1993.'
  },
  {
    id: 'f6',
    category: 'CONTRACTING OUT',
    fieldName: 'Has the Scheme chosen to convert GMP benefits at retirement?',
    question: 'Has the Scheme chosen to convert GMP benefits at retirement?',
    description: 'Formal choice regarding GMP conversion process.',
    validValues: 'String',
    handlingLogic: 'Search for any formal Trustee choice or procedural rules regarding the conversion of GMP into standard scheme benefits at retirement.'
  },
  {
    id: 'f7',
    category: 'REVALUATION',
    fieldName: 'Future Revaluation Assumption - Excess Pension',
    question: 'Future Revaluation Assumption - Excess Pension',
    description: 'Assumption used to revalue pension in excess of GMP to a future date.',
    validValues: 'Rate/Method',
    handlingLogic: 'ACTUARIAL ASSUMPTION FORMAT: Identify the methodology for increasing the pension above the GMP (e.g., LPI 5% or RPI). If the document provides a formula but no numerical future projection, return \'0%\' or \'Fixed per Rules\' to satisfy the proforma\'s assumption requirement.'
  },
  {
    id: 'f8',
    category: 'REVALUATION',
    fieldName: 'Future Revaluation Assumption - GMP (Limited Rate)',
    question: 'Future Revaluation Assumption - GMP (Limited Rate)',
    description: 'Assumption to revalue the GMP to a date in the future.',
    validValues: 'Rate/Method',
    handlingLogic: 'ACTUARIAL ASSUMPTION FORMAT: Identify the statutory or fixed-rate revaluation method for the GMP component during deferment. If only an index (e.g., RPI) is found but no future numerical projection is provided, you MUST return \'0.0%\' as the current assumption.'
  },
  {
    id: 'f9',
    category: 'PENSION COMMENCEMENT LUMP SUM',
    fieldName: 'AVC Commutation',
    question: 'AVC Commutation',
    description: 'PCLS basis for DC benefits (100% or 25%).',
    validValues: '100%, 25%, No Commutation',
    handlingLogic: 'DEFAULT HIERARCHY: Search for \'AVC\' or \'Additional Voluntary Contributions\' in retirement benefits. Check if the rules permit the \'entirety\' of the AVC pot to be used toward the tax-free lump sum before commuting the main pension. If the text says the pot can be used to provide the cash sum first, return \'100%\'.'
  },
  {
    id: 'f10',
    category: 'PENSION COMMENCEMENT LUMP SUM',
    fieldName: 'Commutation Rule',
    question: 'Commutation Rule',
    description: 'Method used to commute pension for cash (Pro Rata or Specific Order).',
    validValues: 'Pro-Rata, Order of Commutation',
    handlingLogic: 'INFERENCE ALLOWED: Search for how the tax-free lump sum reduction is applied. Look for terms like \'proportionate\', \'pro-rata\', \'evenly reduced\', \'across all tranches\' → these indicate Pro-Rata. Look for \'sequential\', \'order\', \'prioritize\', \'newer rights first\', \'by tranche\' → these indicate Order of Commutation. INDUSTRY DEFAULT: If no explicit method is stated, private sector DB schemes typically use Pro-Rata commutation where the member elects a percentage of total pension rights. Public sector schemes (AFPS, LGPS, NHS) more commonly use Specific Order. If using default, label as \'Pro-Rata (Industry Default)\'.'
  },
  {
    id: 'f11',
    category: 'PENSION COMMENCEMENT LUMP SUM',
    fieldName: 'Does Scheme Specific Lump Sum Protection (SSLSP) apply?',
    question: 'Does Scheme Specific Lump Sum Protection (SSLSP) apply?',
    description: 'Protection for pre 06/04/2006 tax free cash entitlements.',
    validValues: 'Boolean',
    handlingLogic: 'Identify provisions protecting tax-free cash entitlements that existed prior to April 2006, often referenced via \'Revenue Limits\' or historic HMRC practice notes.'
  },
  {
    id: 'f12',
    category: 'PENSION COMMENCEMENT LUMP SUM',
    fieldName: 'Current PCLS Basis',
    question: 'Current PCLS Basis',
    description: 'Basis for commuting pension for a tax free lump sum.',
    validValues: 'Post A-Day Max, 3n/80ths',
    handlingLogic: 'MANDATORY JURISDICTIONAL FILTER: Identify the \'Cash Sum Limit\' in the Appendix. If it refers to the \'permitted maximum\' under \'Schedule 29 of the Finance Act 2004\', you MUST return \'Post A-Day Max\'. IGNORE the 3n/80ths formula in Schedule 2 (Channel Islands) unless specifically asked.'
  },
  {
    id: 'f13',
    category: 'PENSION COMMENCEMENT LUMP SUM',
    fieldName: 'Triviality Threshold',
    question: 'Triviality Threshold',
    description: 'Monetary threshold for trivial commutation (aggregate limit for cashing out small DB pensions).',
    validValues: 'Currency',
    handlingLogic: 'Locate the definition of \'Commutation Limit\' or \'Trivial Commutation\'. Extract the specific monetary amount. STATUTORY DEFAULT: If the scheme document does not specify a limit, the UK statutory trivial commutation limit is £30,000 (aggregate across all pension rights). Label as \'Statutory Default\' if using this fallback.'
  },
  {
    id: 'f14',
    category: 'PENSION COMMENCEMENT LUMP SUM',
    fieldName: 'Triviality Small Pots Threshold',
    question: 'Triviality Small Pots Threshold',
    description: 'Monetary threshold for small pots lump sum (per-pot limit for DC/money purchase pensions).',
    validValues: 'Currency',
    handlingLogic: 'IMPORTANT: This is DIFFERENT from Triviality Threshold. Small Pots applies to individual DC/money purchase pots, not aggregate DB pensions. Look for a per-pot limit. STATUTORY DEFAULT: If the scheme document does not specify, the UK statutory small pots limit is £10,000 per pot (unlimited pots for occupational schemes, max 3 for personal pensions). Label as \'Statutory Default\' if using this fallback.'
  },
  {
    id: 'f15',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'When the member is past GMP age but retiring before Normal Pension Age, do the ERFs still get applied to the GMP?',
    question: 'When the member is past GMP age but retiring before Normal Pension Age, do the ERFs still get applied to the GMP?',
    description: 'Application of ERFs to GMP source vs XS only.',
    validValues: 'XS Pension Only, Each Source',
    handlingLogic: 'SCHEME-SPECIFIC CALCULATION: Examine the early retirement reduction rules in Rule 13 or Schedule 1. If the rules specify that Early Retirement Factors are applied to the \'entire pension\' or the \'Retirement Account\' as a whole (even if subject to a statutory GMP floor), return \'ERFs applied to each source\'.'
  },
  {
    id: 'f16',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'Pension at Date of Retirement does not cover GMP at GMP Age',
    question: 'Pension at Date of Retirement does not cover GMP at GMP Age',
    description: 'What process is followed if the total Scheme Pension does not cover the GMP on early retirement.',
    validValues: 'Retirement not allowed, GMP roll back check, Step up pension, Discounted GMP',
    handlingLogic: 'Identify the procedural path for early retirement when the standard pension is below the statutory GMP floor. Specifically check for \'Step-up\' or \'Discounted GMP\' methods in the \'Contracting-out\' or \'GMP\' schedules.'
  },
  {
    id: 'f17',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'GMP at GMP Age measured against?',
    question: 'GMP at GMP Age measured against?',
    description: 'The portion of the pension compared against the GMP to ensure coverage.',
    validValues: 'Pre 97 Service Pension Only, Whole Pension',
    handlingLogic: 'Determine the scope of service used for the statutory minimum comparison. Look specifically for rules limiting the check to \'Pre-1997\' service in Schedule 1 or technical appendices, rather than general pension rules.'
  },
  {
    id: 'f18',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'Is the GMP check against the Scheme benefits to be compared against a discounted GMP or the statutory GMP at GMPA?',
    question: 'Is the GMP check against the Scheme benefits to be compared against a discounted GMP or the statutory GMP at GMPA?',
    description: 'Comparison against a discounted value or fixed statutory value.',
    validValues: 'Discounted GMP, Statutory GMP at GMP Age',
    handlingLogic: 'Search definitions for \'Revalued GMP\' or \'GMP Payment Date\'. Identify if the comparison uses the fixed statutory value at age 60/65 or an actuarially discounted value at the earlier retirement date.'
  },
  {
    id: 'f19',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'GMP discount rate to apply',
    question: 'GMP discount rate to apply',
    description: 'The specific interest or discount rate applied to the GMP.',
    validValues: 'Rate',
    handlingLogic: 'Locate the provision delegating the selection of actuarial factors. If a specific rate (e.g., 2.75%) is not in the text, identify if \'Trustees\' or \'Actuary\' are empowered to set this assumption.'
  },
  {
    id: 'f20',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'Is there a minimum amount that the member\'s residual pension can be?',
    question: 'Is there a minimum amount that the member\'s residual pension can be?',
    description: 'Restrictions on the minimum allowable residual pension after commutation.',
    validValues: 'Amount, %, Spouse\'s pension, GMP at GMPA, GMP at GMPA rolled back',
    handlingLogic: 'Examine commutation limits in technical schedules. Specifically check if the \'Residual Pension\' must cover the \'GMP at GMP Age\' or statutory minimums, overriding standard cash calculations.'
  },
  {
    id: 'f21',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'Does the scheme allow for any DC benefits to be exchanged for a pension from the scheme.',
    question: 'Does the scheme allow for any DC benefits to be exchanged for a pension from the scheme.',
    description: 'Conversion of AVCs/DC accounts into a defined benefit pension.',
    validValues: 'Boolean',
    handlingLogic: 'Search for \'Trustee Powers\' in the Trust Deed Clauses regarding AVCs. Specifically look for permission to use AVC funds to purchase \'Internal Scheme Benefits\' or \'Added Years\', which overrides standard money purchase annuity rules.'
  },
  {
    id: 'f22',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'How is GMP treated past GMPD?',
    question: 'How is GMP treated past GMPD?',
    description: 'Methodology for GMP increases past the statutory payment date.',
    validValues: 'LRF, Statutory, Max of LRF or statutory',
    handlingLogic: 'Analyze late retirement provisions in the GMP Schedule. Determine if the rule mandates a comparison (Maximum) between Scheme-specific \'Late Retirement Factors\' (LRF) and the statutory Section 15 increases.'
  },
  {
    id: 'f23',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'Are ERF\'s applied to the pension revalued to ERD or NRD?',
    question: 'Are ERF\'s applied to the pension revalued to ERD or NRD?',
    description: 'Revaluation point used before applying reductions.',
    validValues: 'ERD, NRD',
    handlingLogic: 'Determine the order of operations for Frozen/Final Salary members. Does the rule say to revalue to \'Normal Retirement Date\' first and then cut back, or revalue only to the \'Early Retirement Date\'?'
  },
  {
    id: 'f24',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'How are part year ERFs calculated?',
    question: 'How are part year ERFs calculated?',
    description: 'Interval used for part-year benefit reductions.',
    validValues: 'Months, Days, Pro-Rata',
    handlingLogic: 'Identify the time unit specified for actuarial reductions (e.g., \'complete months\'). If unspecified, look for the standard administrative practice mentioned in the Trustee power clauses.'
  },
  {
    id: 'f25',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'Attained age or months early?',
    question: 'Attained age or months early?',
    description: 'Basis for determining the early retirement reduction factor.',
    validValues: 'Attained Age, Years and Months Early',
    handlingLogic: 'Identify if the reduction tables or rules are based on the \'Age\' the member has reached or the \'Period\' (Years/Months) remaining until Normal Retirement Date.'
  },
  {
    id: 'f26',
    category: 'RETIREMENT BENEFITS',
    fieldName: 'Can members convert DC benefits to a Scheme Pension under the DB Scheme?',
    question: 'Can members convert DC benefits to a Scheme Pension under the DB Scheme?',
    description: 'Do the Rules allow member to convert their DC pot to a pension under the DB Scheme? If yes, are there specific conversion rates that apply?',
    validValues: 'Boolean',
    handlingLogic: 'Search for \'Trustee Powers\' in the Trust Deed Clauses regarding AVCs. Identify if internal conversion rates or added years are permitted.'
  },
  {
    id: 'f27',
    category: 'DEATH AFTER RETIREMENT',
    fieldName: 'Is the Spouse/Civil Partner DAR Pension based on the members pre or post commuted pension?',
    question: 'Is the Spouse/Civil Partner DAR Pension based on the members pre or post commuted pension?',
    description: 'Whether the spouse/civil partner pension is calculated on the members pension before or after commutation for cash.',
    validValues: 'Pre commuted, Post commuted',
    handlingLogic: 'Examine the death benefits section in the scheme rules. Specifically check if the spouse\'s pension calculation refers to the member\'s pension \'at the date of death\' (post-commutation) or \'immediately before commutation\' (pre-commutation).'
  },
  {
    id: 'f28',
    category: 'DEATH AFTER RETIREMENT',
    fieldName: 'How many years is the members full pension guaranteed for?',
    question: 'How many years is the members full pension guaranteed for?',
    description: 'Where the Rules state when a pension is guaranteed to be paid for a length of time (e.g. 5 years).',
    validValues: 'Integer',
    handlingLogic: 'Locate the \'Guarantee Period\' in the retirement or death benefits section. Extract the numeric number of years.'
  },
  {
    id: 'f29',
    category: 'DEATH AFTER RETIREMENT',
    fieldName: 'Does the scheme cater for children\'s pensions on the death of a member?',
    question: 'Does the scheme cater for children\'s pensions on the death of a member?',
    description: 'Do the rules allow for childrens pensions to be paid on the death of a member? If yes, what is the basis?',
    validValues: 'Boolean',
    handlingLogic: 'Identify rules regarding eligible children or dependents. Check for specific entitlement percentages or age limits.'
  }
];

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
