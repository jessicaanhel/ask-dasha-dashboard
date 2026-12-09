import { pagesEn } from './pages.en';

// All texts shown on the site, in English. nl.ts must have exactly the same keys.
// Texts with numbers in them are functions, so each language can put the number where it fits.
export const en = {
  // "30 yr", "2 yr 3 mo", "5 mo"
  duration: {
    years: (years: number) => `${years} yr`,
    months: (months: number) => `${months} mo`,
  },

  layout: {
    tagline: 'your mortgage, clearly explained',
    collapse: '« Collapse',
    languageLabel: 'Language',
    guidesTitle: 'Questions',
    footerDisclaimer:
      'Ask Dasha explains and calculates; it is not financial advice. All amounts are estimates. ' +
      'Check big decisions with a licensed mortgage advisor.',
    privacy: 'Privacy',
    otherLanguage: 'Nederlands',
    faqTitle: 'Frequently asked questions',
    relatedTitle: 'More questions',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page doesn’t exist (anymore).',
    backHome: 'Go to the mortgage calculator',
    blogNotice: 'General information, not financial advice.',
    // "date" is already formatted, e.g. "9 December 2026"
    publishedOn: (date: string) => `Published ${date}`,
    moreArticles: 'More articles',
    readMore: 'Read more',
    toolLink: (tool: string) => `Work it out yourself: ${tool}`,
  },

  // When our server doesn't answer
  offline: {
    // "date" is already formatted, e.g. "9 Dec 2026, 14:05"
    cachedNotice: (date: string) =>
      `The server isn’t answering right now. These are the last numbers loaded on ${date}.`,
    serverDown: 'The server isn’t answering right now. Try again in a moment.',
  },

  mortgage: {
    monthlyPayment: 'Monthly payment',
    adviceNote: 'Estimate, not financial advice',
    firstMonthlyPayment: 'First monthly payment',
    extraPill: (amount: string) => `+${amount} extra`,
    netAfterRefundBefore: 'Net after tax refund',
    netAfterRefundAfter: 'in month 1',
    goesDownTo: (amount: string) => `Goes down to ${amount} in the last month`,
    totalInterest: 'Total interest',
    saves: (amount: string) => `saves ${amount}`,
    taxRefund: 'Tax refund',
    totalPayments: 'Total payments',
    payoffTime: 'Payoff time',
    sooner: (duration: string) => `${duration} sooner`,

    paidPerYear: 'Paid per year',
    paidPerMonth: 'Paid per month (average per year)',
    chartAmounts: 'Chart amounts',
    perYear: 'Per year',
    perMonth: 'Per month',
    legendPrincipal: 'Principal (loan)',
    legendInterest: 'Interest you pay (net)',
    legendRefund: 'Interest returned as tax refund',
    outOfRange: 'Some values are out of range — showing the last valid result.',

    loanTypeLabel: 'Loan type',
    loanTypes: {
      annuity: { label: 'Annuity', hint: 'Same payment every month' },
      linear: { label: 'Linear', hint: 'Same principal every month, payment goes down' },
    },
    fields: {
      loanAmount: 'Loan amount',
      interestPercent: 'Annual interest rate',
      years: 'Loan term',
      extraPayment: 'Extra repayment per month (aflossen)',
      wozValue: 'WOZ value',
      taxPercent: 'Tax deduction rate',
      purchasePrice: 'Purchase price',
      priceGrowthPercent: 'House price growth / year',
      buyingCostsPercent: 'Buying costs (kosten koper)',
      sellingCostsPercent: 'Selling costs (agent, notary)',
    },
    suffixYears: 'yrs',
    suffixPerMonth: '€/mo',

    loanVsInterestTitle: 'Loan vs interest over time',
    loanVsInterestIntro:
      'How much of what you paid went to the loan itself, and how much to the bank as interest.',
    openSellingCalculator: 'Open selling calculator',
    profitNote:
      'Profit = cash from the sale − own money at purchase (price + buying costs − loan) − ' +
      'all net monthly payments. Rent you would otherwise pay is not included, so a small ' +
      'loss can still beat renting.',

    comparisonTitle: 'Annuity vs linear: is saving the difference the same?',
    comparisonIntro:
      'Take annuity and put aside what linear would cost extra each month, then use that money ' +
      'when linear gets cheaper. Does it end the same as linear?',

    footerNote:
      'All amounts in euro. Estimate only: the tax refund (hypotheekrenteaftrek minus ' +
      'eigenwoningforfait) is settled yearly, so monthly net amounts are approximate.',
    showSchedule: 'Show yearly schedule',
    hideSchedule: 'Hide yearly schedule',
    schedule: {
      year: 'Year',
      principal: 'Principal',
      interest: 'Interest',
      taxRefund: 'Tax refund',
      netPaid: 'Net paid',
      netPerMonth: 'Net / month',
      remaining: 'Remaining',
    },
  },

  // The two smaller tools on the question pages
  netMonthlyTool: {
    firstYearNet: 'Net per month in year 1',
    firstYearRefund: 'Tax refund per month in year 1',
    lastYearNet: 'Net per month in the last year',
    totalRefund: 'Total tax refund',
    tableTitle: 'What you really pay per month, year by year',
    year: 'Year',
    gross: 'Gross / mo',
    refund: 'Refund / mo',
    net: 'Net / mo',
    note: 'Gross is what you pay the bank; net is that minus the mortgage interest deduction. The refund shrinks as you pay less interest, so the net amount rises over the years.',
  },
  extraOrSaveTool: {
    savingsRate: 'Interest on your savings, after tax',
    sooner: 'Mortgage-free sooner by',
    grossSaved: 'Interest saved (gross)',
    netSaved: 'Saved after the smaller tax refund',
    netReturn: 'What repaying earns you, net',
    perYear: (pct: string) => `${pct}% a year`,
    netReturnHint: 'The mortgage rate after the tax refund',
    noExtra: 'Set an extra repayment per month to see the effect.',
    repayingWins: (net: string, savings: string) =>
      `With these numbers, extra repayment earns more (about ${net}% a year, net) than saving at ${savings}%.`,
    savingWins: (net: string, savings: string) =>
      `With these numbers, saving at ${savings}% earns more than extra repayment (about ${net}% a year, net).`,
    note: 'A comparison of numbers, not advice. Keep enough savings as a buffer: money in your home is hard to get back quickly. Tax on savings (box 3) is not included.',
  },

  chart: {
    yearShort: (year: number) => `Yr ${year}`,
    year: (year: number) => `Year ${year}`,
    perMonthSuffix: ' · per month',
    shortYear: (months: number) => ` (${months} mo)`,
    principal: 'Principal',
    interest: 'Interest',
    taxRefund: 'Tax refund',
    netPerMonth: 'Net / month',
    left: 'Left',
  },

  milestones: {
    after: 'After',
    loanRepaid: 'Loan repaid',
    interestPaid: 'Interest paid',
    taxRefund: 'Tax refund',
    netInterest: 'Net interest',
    totalPaid: 'Total paid',
    stillOwed: 'Still owed',
    salePrice: 'Sale price',
    cashFromSale: 'Cash from sale',
    cashFromSaleHint: 'Sale price − selling costs − still owed',
    profit: 'Profit',
    profitHint: 'Cash from sale − own money − net payments',
    putIn: (amount: string) => `put in ${amount}`,
    loanShare: (loanPct: string, interestPct: string) =>
      `${loanPct}% went to the loan, ${interestPct}% to interest`,
  },

  comparison: {
    linearCostsMore: 'Linear costs more at the start',
    perMonth: (amount: string) => `${amount} / month`,
    linearCostsMoreHint: 'Net, after the tax refund. This goes into the pot.',
    linearCheaperFrom: 'Linear becomes cheaper from',
    linearCheaperHint: 'From here the pot pays the difference',
    never: 'never',
    biggestPot: 'Biggest pot',
    inMonth: (when: string) => `in ${when}`,
    potRunsOut: 'Pot runs out',
    potRunsOutHint: 'After this you pay the difference from your own pocket',
    potLastsHint: 'The pot covers the difference until the end',
    atTheEnd: 'At the end, annuity + saving is',
    ahead: (amount: string) => `${amount} ahead`,
    behind: (amount: string) => `${amount} behind`,
    extraInterest: (amount: string) => `Annuity pays ${amount} more net interest`,
    breakEven: 'Savings interest to break even',
    breakEvenHint: 'About the loan rate after the tax refund',
    savingsSlider: 'Interest on the saved money (0% = kept at home)',
    // "year 14 (month 165)"
    month: (year: number, month: number) => `year ${year} (month ${month})`,
    table: {
      after: 'After',
      annuityNet: 'Annuity net / mo',
      linearNet: 'Linear net / mo',
      difference: 'Difference / mo',
      pot: 'Savings pot',
      extraDebt: 'Annuity owes more',
      position: 'Annuity + saving vs linear',
    },
    years: (years: number) => `${years} yr`,
    note:
      'Each month the difference in net payment (linear − annuity) goes into a savings pot; ' +
      'when linear gets cheaper, the pot pays the difference. "vs linear" = pot − the extra debt ' +
      "the annuity still has, so it's also what you'd be ahead or behind if you sold at that " +
      'moment. Without extra repayments. Tax on savings (box 3) is not included.',
  },

  woz: {
    title: 'Check WOZ history',
    intro: 'Enter an address to see the WOZ value of that one home per year',
    postcode: 'Postcode',
    houseNumber: 'House number',
    numberPlaceholder: 'Nr',
    addition: 'Addition',
    additionPlaceholder: 'Add.',
    lookUp: 'Look up',
    loading: 'Loading address data…',
    notFound: 'This address was not found',
    badInput: 'Enter a postcode like 1062 KT and a house number',
    loadFailed: 'Could not load this address',
    tooMany: 'Too many lookups in a short time. Try again in an hour',
    didYouMean: 'Did you mean:',
    livingArea: 'Living area',
    built: 'Built',
    wozValue: 'WOZ value',
    wozValueYear: (year: number) => `WOZ value ${year}`,
    wozPerM2: 'WOZ per m²',
    perYearTitle: 'WOZ value of this home per year',
    noValues: 'The WOZ desk has no values for this address.',
    useAsWoz: (amount: string) => `Use ${amount} as WOZ value`,
    growthTitle: (from: number, to: number) => `Growth of this home, ${from}–${to}`,
    perYear: 'per year',
    lastYear: (year: number) => `last year (${year})`,
    use: 'Use',
    note:
      'Each WOZ value is the value on 1 January of the year shown; it appears on the tax letter ' +
      'of the next year. WOZ is a tax valuation, not a sale price. Sources: BAG via PDOK (open ' +
      'data) and WOZ-waardeloket (Kadaster).',
  },

  banks: {
    title: 'Bank rates today',
    subtitle: (loanType: 'annuity' | 'linear', updated: string) =>
      `${loanType === 'linear' ? 'Linear' : 'Annuity'} mortgage, existing home · ` +
      `source De Hypotheker${updated ? ` · updated ${updated}` : ''}`,
    rateBasis: 'Rate basis',
    autoBasis: (tier: number) => `Auto: loan ≤${tier}% of value`,
    withNhg: 'With NHG guarantee',
    tier: (tier: number) => `Loan ≤${tier}% of value`,
    variable: 'Variable',
    period: (years: number) => `${years} yr`,
    variableShort: 'Var',
    periodShort: (years: number) => `${years}y`,
    loadFailed: 'Could not load bank rates right now. Try again later.',
    bank: 'Bank',
    rate: 'Rate',
    perMonth: 'Per month',
    perPeriod: 'rate per fixed-rate period',
    bestInMarket: 'best in market',
    useRate: (rate: string) => `Use ${rate}% in calculator`,
  },

  dasha: {
    name: 'Dasha',
    pageIntro:
      'Your mortgage helper. She knows every page of this site and sees the numbers on the page you came ' +
      'from, so you can ask things like "why is linear cheaper?" or "what if I sell in 10 ' +
      'years?". The same chat is in the corner of every page.',
    pageFooter: 'Runs on Claude. Not financial or tax advice.',
    greeting: "Hi, I'm Dasha! I can see the numbers on the page you're on, so ask me about them.",
    suggestions: {
      mortgage: [
        'Annuity or linear: which is cheaper for me?',
        'Explain my net monthly payment',
        'Is paying €300 extra per month worth it?',
        'When would selling make a profit?',
      ],
      other: ['What can you help me with?', 'Explain this page'],
    },
    placeholder: 'Ask Dasha…',
    messageLabel: 'Message to Dasha',
    send: 'Send',
    newChat: 'New',
    newChatHint: 'Start a new conversation',
    typing: 'typing…',
    subtitle: 'Your mortgage helper',
    closeChat: 'Close chat',
    open: 'Ask Dasha',
    close: 'Close Dasha',
    chatLabel: 'Chat with Dasha',
    errors: {
      offline: 'Dasha is offline right now: the server has no API key.',
      busy: 'Dasha is busy. Try again in a minute.',
      generic: 'Dasha could not answer right now.',
      limit: 'You have reached the number of questions for now. Try again later.',
    },
    privacyNote: 'Your questions go to Anthropic (Claude). Don’t share personal details.',
  },

  // Titles, descriptions and texts of each page
  pages: pagesEn,
};

// The shape every language has to fill in
export type Texts = typeof en;
