import { Texts } from './en';
import { pagesNl } from './pages.nl';

// Dutch texts, the default language. Same keys as en.ts; TypeScript fails the build if one is missing.
export const nl: Texts = {
  // "30 jr", "2 jr 3 mnd", "5 mnd"
  duration: {
    years: (years: number) => `${years} jr`,
    months: (months: number) => `${months} mnd`,
  },

  layout: {
    tagline: 'je hypotheek, helder uitgelegd',
    collapse: '« Inklappen',
    languageLabel: 'Taal',
    guidesTitle: 'Vragen',
    footerDisclaimer:
      'Vraag Dasha legt uit en rekent, maar geeft geen financieel advies. Alle bedragen zijn een ' +
      'schatting. Laat grote beslissingen checken door een erkend hypotheekadviseur.',
    privacy: 'Privacy',
    otherLanguage: 'English',
    faqTitle: 'Veelgestelde vragen',
    relatedTitle: 'Meer vragen',
    notFoundTitle: 'Pagina niet gevonden',
    notFoundText: 'Deze pagina bestaat niet (meer).',
    backHome: 'Naar de hypotheekcalculator',
    blogNotice: 'Algemene informatie, geen financieel advies.',
    publishedOn: (date: string) => `Gepubliceerd op ${date}`,
    moreArticles: 'Meer artikelen',
    readMore: 'Lees verder',
    toolLink: (tool: string) => `Reken het zelf uit: ${tool}`,
  },

  offline: {
    cachedNotice: (date: string) =>
      `De server reageert nu niet. Dit zijn de laatst geladen cijfers van ${date}.`,
    serverDown: 'De server reageert nu niet. Probeer het zo opnieuw.',
  },

  mortgage: {
    monthlyPayment: 'Maandlast',
    adviceNote: 'Indicatie, geen financieel advies',
    firstMonthlyPayment: 'Eerste maandlast',
    extraPill: (amount: string) => `+${amount} extra`,
    netAfterRefundBefore: 'Netto na belastingteruggave',
    netAfterRefundAfter: 'in maand 1',
    goesDownTo: (amount: string) => `Daalt naar ${amount} in de laatste maand`,
    totalInterest: 'Totale rente',
    saves: (amount: string) => `bespaart ${amount}`,
    taxRefund: 'Belastingteruggave',
    totalPayments: 'Totaal betaald',
    payoffTime: 'Aflossingsduur',
    sooner: (duration: string) => `${duration} eerder`,

    paidPerYear: 'Betaald per jaar',
    paidPerMonth: 'Betaald per maand (gemiddeld per jaar)',
    chartAmounts: 'Bedragen in de grafiek',
    perYear: 'Per jaar',
    perMonth: 'Per maand',
    legendPrincipal: 'Aflossing (lening)',
    legendInterest: 'Rente die je zelf betaalt (netto)',
    legendRefund: 'Rente terug via belastingteruggave',
    outOfRange:
      'Sommige waarden liggen buiten het bereik — het laatste geldige resultaat staat er nog.',

    loanTypeLabel: 'Hypotheekvorm',
    loanTypes: {
      annuity: { label: 'Annuïteit', hint: 'Elke maand hetzelfde bedrag' },
      linear: { label: 'Lineair', hint: 'Elke maand dezelfde aflossing, de maandlast daalt' },
    },
    fields: {
      loanAmount: 'Leenbedrag',
      interestPercent: 'Rente per jaar',
      years: 'Looptijd',
      extraPayment: 'Extra aflossing per maand',
      wozValue: 'WOZ-waarde',
      taxPercent: 'Aftrektarief',
      purchasePrice: 'Aankoopprijs',
      priceGrowthPercent: 'Waardestijging woning / jaar',
      buyingCostsPercent: 'Kosten koper',
      sellingCostsPercent: 'Verkoopkosten (makelaar, notaris)',
    },
    suffixYears: 'jr',
    suffixPerMonth: '€/mnd',

    loanVsInterestTitle: 'Aflossing vs rente door de jaren',
    loanVsInterestIntro:
      'Hoeveel van wat je betaalde naar de lening zelf ging, en hoeveel als rente naar de bank.',
    openSellingCalculator: 'Verkoopcalculator openen',
    profitNote:
      'Winst = opbrengst uit de verkoop − eigen geld bij aankoop (prijs + kosten koper − lening) − ' +
      'alle netto maandlasten. Huur die je anders zou betalen telt niet mee, dus een klein ' +
      'verlies kan nog steeds beter zijn dan huren.',

    comparisonTitle: 'Annuïteit vs lineair: is het verschil sparen hetzelfde?',
    comparisonIntro:
      'Kies annuïteit en zet elke maand opzij wat lineair meer zou kosten. Gebruik dat geld ' +
      'zodra lineair goedkoper wordt. Kom je dan op hetzelfde uit als met lineair?',

    footerNote:
      'Alle bedragen in euro. Alleen een schatting: de belastingteruggave (hypotheekrenteaftrek ' +
      'min eigenwoningforfait) wordt per jaar verrekend, dus de netto maandbedragen zijn bij benadering.',
    showSchedule: 'Jaaroverzicht tonen',
    hideSchedule: 'Jaaroverzicht verbergen',
    schedule: {
      year: 'Jaar',
      principal: 'Aflossing',
      interest: 'Rente',
      taxRefund: 'Belastingteruggave',
      netPaid: 'Netto betaald',
      netPerMonth: 'Netto / maand',
      remaining: 'Restschuld',
    },
  },

  netMonthlyTool: {
    firstYearNet: 'Netto per maand in jaar 1',
    firstYearRefund: 'Teruggave per maand in jaar 1',
    lastYearNet: 'Netto per maand in het laatste jaar',
    totalRefund: 'Totale belastingteruggave',
    tableTitle: 'Wat je echt per maand betaalt, jaar voor jaar',
    year: 'Jaar',
    gross: 'Bruto / mnd',
    refund: 'Teruggave / mnd',
    net: 'Netto / mnd',
    note: 'Bruto is wat je aan de bank betaalt; netto is dat min de hypotheekrenteaftrek. De teruggave daalt naarmate je minder rente betaalt, dus netto stijgt door de jaren heen.',
  },
  extraOrSaveTool: {
    savingsRate: 'Rente op je spaargeld, na belasting',
    sooner: 'Eerder hypotheekvrij',
    grossSaved: 'Bespaarde rente (bruto)',
    netSaved: 'Bespaard na minder teruggave',
    netReturn: 'Wat aflossen je netto oplevert',
    perYear: (pct: string) => `${pct}% per jaar`,
    netReturnHint: 'De hypotheekrente na belastingteruggave',
    noExtra: 'Vul een extra aflossing per maand in om het effect te zien.',
    repayingWins: (net: string, savings: string) =>
      `Bij deze getallen levert extra aflossen meer op (netto ongeveer ${net}% per jaar) dan sparen tegen ${savings}%.`,
    savingWins: (net: string, savings: string) =>
      `Bij deze getallen levert sparen tegen ${savings}% meer op dan extra aflossen (netto ongeveer ${net}% per jaar).`,
    note: 'Een vergelijking van getallen, geen advies. Houd genoeg spaargeld als buffer: geld in je huis krijg je niet snel terug. Belasting op spaargeld (box 3) is niet meegerekend.',
  },

  chart: {
    yearShort: (year: number) => `Jr ${year}`,
    year: (year: number) => `Jaar ${year}`,
    perMonthSuffix: ' · per maand',
    shortYear: (months: number) => ` (${months} mnd)`,
    principal: 'Aflossing',
    interest: 'Rente',
    taxRefund: 'Belastingteruggave',
    netPerMonth: 'Netto / maand',
    left: 'Restschuld',
  },

  milestones: {
    after: 'Na',
    loanRepaid: 'Afgelost',
    interestPaid: 'Rente betaald',
    taxRefund: 'Belastingteruggave',
    netInterest: 'Netto rente',
    totalPaid: 'Totaal betaald',
    stillOwed: 'Restschuld',
    salePrice: 'Verkoopprijs',
    cashFromSale: 'Opbrengst verkoop',
    cashFromSaleHint: 'Verkoopprijs − verkoopkosten − restschuld',
    profit: 'Winst',
    profitHint: 'Opbrengst verkoop − eigen geld − netto maandlasten',
    putIn: (amount: string) => `ingelegd ${amount}`,
    loanShare: (loanPct: string, interestPct: string) =>
      `${loanPct}% ging naar de lening, ${interestPct}% naar rente`,
  },

  comparison: {
    linearCostsMore: 'Lineair is in het begin duurder',
    perMonth: (amount: string) => `${amount} / maand`,
    linearCostsMoreHint: 'Netto, na belastingteruggave. Dit gaat in de spaarpot.',
    linearCheaperFrom: 'Lineair wordt goedkoper vanaf',
    linearCheaperHint: 'Vanaf hier betaalt de spaarpot het verschil',
    never: 'nooit',
    biggestPot: 'Grootste spaarpot',
    inMonth: (when: string) => `in ${when}`,
    potRunsOut: 'Spaarpot is op',
    potRunsOutHint: 'Daarna betaal je het verschil uit eigen zak',
    potLastsHint: 'De spaarpot dekt het verschil tot het einde',
    atTheEnd: 'Aan het einde staat annuïteit + sparen',
    ahead: (amount: string) => `${amount} voor`,
    behind: (amount: string) => `${amount} achter`,
    extraInterest: (amount: string) => `Annuïteit betaalt ${amount} meer netto rente`,
    breakEven: 'Spaarrente om quitte te spelen',
    breakEvenHint: 'Ongeveer de hypotheekrente na belastingteruggave',
    savingsSlider: 'Rente op het gespaarde geld (0% = thuis bewaard)',
    // "jaar 14 (maand 165)"
    month: (year: number, month: number) => `jaar ${year} (maand ${month})`,
    table: {
      after: 'Na',
      annuityNet: 'Annuïteit netto / mnd',
      linearNet: 'Lineair netto / mnd',
      difference: 'Verschil / mnd',
      pot: 'Spaarpot',
      extraDebt: 'Annuïteit schuld hoger',
      position: 'Annuïteit + sparen vs lineair',
    },
    years: (years: number) => `${years} jr`,
    note:
      'Elke maand gaat het verschil in netto maandlast (lineair − annuïteit) in een spaarpot; ' +
      'zodra lineair goedkoper wordt, betaalt de spaarpot het verschil. "vs lineair" = spaarpot − ' +
      'de hogere schuld die de annuïteit nog heeft, dus ook wat je voor of achter staat als je ' +
      'op dat moment verkoopt. Zonder extra aflossingen. Belasting op spaargeld (box 3) is niet meegerekend.',
  },

  woz: {
    title: 'WOZ-historie bekijken',
    intro: 'Vul een adres in om de WOZ-waarde van die ene woning per jaar te zien',
    postcode: 'Postcode',
    houseNumber: 'Huisnummer',
    numberPlaceholder: 'Nr',
    addition: 'Toevoeging',
    additionPlaceholder: 'Toev.',
    lookUp: 'Zoeken',
    loading: 'Adresgegevens laden…',
    notFound: 'Dit adres is niet gevonden',
    badInput: 'Vul een postcode in zoals 1062 KT en een huisnummer',
    loadFailed: 'Dit adres kon niet worden geladen',
    tooMany: 'Te veel opzoekingen in korte tijd. Probeer het over een uur opnieuw',
    didYouMean: 'Bedoelde je:',
    livingArea: 'Woonoppervlakte',
    built: 'Bouwjaar',
    wozValue: 'WOZ-waarde',
    wozValueYear: (year: number) => `WOZ-waarde ${year}`,
    wozPerM2: 'WOZ per m²',
    perYearTitle: 'WOZ-waarde van deze woning per jaar',
    noValues: 'Het WOZ-waardeloket heeft geen waarden voor dit adres.',
    useAsWoz: (amount: string) => `Gebruik ${amount} als WOZ-waarde`,
    growthTitle: (from: number, to: number) => `Waardestijging van deze woning, ${from}–${to}`,
    perYear: 'per jaar',
    lastYear: (year: number) => `vorig jaar (${year})`,
    use: 'Gebruik',
    note:
      'Elke WOZ-waarde is de waarde op 1 januari van het getoonde jaar; die staat op de ' +
      'aanslag van het jaar erna. De WOZ is een waardering voor de belasting, geen verkoopprijs. ' +
      'Bronnen: BAG via PDOK (open data) en het WOZ-waardeloket (Kadaster).',
  },

  banks: {
    title: 'Hypotheekrente vandaag',
    subtitle: (loanType: 'annuity' | 'linear', updated: string) =>
      `${loanType === 'linear' ? 'Lineaire hypotheek' : 'Annuïteitenhypotheek'}, bestaande ` +
      `woning · bron De Hypotheker${updated ? ` · bijgewerkt ${updated}` : ''}`,
    rateBasis: 'Rentebasis',
    autoBasis: (tier: number) => `Automatisch: lening ≤${tier}% van de waarde`,
    withNhg: 'Met NHG',
    tier: (tier: number) => `Lening ≤${tier}% van de waarde`,
    variable: 'Variabel',
    period: (years: number) => `${years} jr`,
    variableShort: 'Var',
    periodShort: (years: number) => `${years}j`,
    loadFailed: 'De hypotheekrentes konden nu niet worden geladen. Probeer het later opnieuw.',
    bank: 'Bank',
    rate: 'Rente',
    perMonth: 'Per maand',
    perPeriod: 'rente per rentevaste periode',
    bestInMarket: 'laagste in de markt',
    useRate: (rate: string) => `Gebruik ${rate}% in de calculator`,
  },

  dasha: {
    name: 'Dasha',
    pageIntro:
      'Je hypotheekhulp. Ze kent elke pagina van deze site en ziet de cijfers op de pagina waar je ' +
      'vandaan kwam, dus je kunt dingen vragen als "waarom is lineair goedkoper?" of "wat als ' +
      'ik over 10 jaar verkoop?". Dezelfde chat staat in de hoek van elke pagina.',
    pageFooter: 'Draait op Claude. Geen financieel of belastingadvies.',
    greeting:
      'Hoi, ik ben Dasha! Ik zie de cijfers op de pagina waar je bent, dus vraag me er gerust naar.',
    suggestions: {
      mortgage: [
        'Annuïteit of lineair: wat is voor mij goedkoper?',
        'Leg mijn netto maandlast uit',
        'Is €300 per maand extra aflossen de moeite waard?',
        'Wanneer levert verkopen winst op?',
      ],
      other: ['Waarmee kun je me helpen?', 'Leg deze pagina uit'],
    },
    placeholder: 'Vraag het Dasha…',
    messageLabel: 'Bericht aan Dasha',
    send: 'Verstuur',
    newChat: 'Nieuw',
    newChatHint: 'Begin een nieuw gesprek',
    typing: 'typt…',
    subtitle: 'Je hypotheekhulp',
    closeChat: 'Chat sluiten',
    open: 'Vraag het Dasha',
    close: 'Dasha sluiten',
    chatLabel: 'Chat met Dasha',
    errors: {
      offline: 'Dasha is nu offline: de server heeft geen API-sleutel.',
      busy: 'Dasha is even druk. Probeer het over een minuut opnieuw.',
      generic: 'Dasha kon nu geen antwoord geven.',
      limit: 'Je hebt het maximum aantal vragen voor nu bereikt. Probeer het later opnieuw.',
    },
    privacyNote: 'Je vragen gaan naar Anthropic (Claude). Deel geen persoonsgegevens.',
  },

  // Titels, omschrijvingen en teksten per pagina
  pages: pagesNl,
};
