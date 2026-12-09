import { PagesContent } from './pageTypes';

// English pages, written for expats: Dutch terms are explained once and kept in brackets,
// because that's what people see in their bank's offer. Same example numbers as pages.nl.ts.
export const pagesEn: PagesContent = {
  home: {
    title: 'Dutch Mortgage Calculator in English, net after tax | Ask Dasha',
    description:
      'Calculate a Dutch mortgage in English: gross and net monthly costs after the interest deduction, annuity vs linear, and today’s rates. Made for expats.',
    heading: 'Dutch mortgage calculator in English',
    menuLabel: 'Mortgage calculator',
    intro:
      'See what a Dutch mortgage really costs per month: gross, and net after the mortgage interest deduction. ' +
      'Compare annuity and linear, see what extra repayments save and what you keep when you sell. Every ' +
      'Dutch term is explained below.',
    sections: [
      {
        heading: 'Dutch mortgage words, explained',
        paragraphs: [
          'Hypotheekrenteaftrek (mortgage interest deduction): you can deduct the interest on the loan for your ' +
            'own home from your taxable income, for at most 30 years. In 2026 the deduction rate is at most 37.56%.',
          'Eigenwoningforfait (notional rental value): an amount added to your income for living in your own ' +
            'home, 0.35% of the WOZ value for most homes in 2026. It lowers your refund a little.',
          'WOZ-waarde: the value your municipality gives your home every year, used for local taxes and the ' +
            'eigenwoningforfait. It is not the sale price.',
          'Annuïteit and lineair (annuity and linear): the two ways to repay. Annuity is the same payment every ' +
            'month; linear repays the same amount every month, so the payment starts higher and goes down.',
          'Kosten koper (buyer’s costs): transfer tax (2% for a home you live in yourself, 0% for some first-time ' +
            'buyers), plus notary, valuation and advice.',
          'NHG (Nationale Hypotheek Garantie): a guarantee that gives a lower interest rate on loans up to a ' +
            'yearly limit. Rentevaste periode: how long your interest rate is fixed.',
        ],
      },
      {
        heading: 'What isn’t included',
        paragraphs: [
          'Insurance, ground lease (erfpacht), maintenance and advisor fees are not in the monthly cost. The ' +
            'result is an estimate, not financial advice.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can expats get the Dutch mortgage interest deduction?',
        answer:
          'If the home is your main residence and you pay Dutch income tax on it, the same rules apply as for ' +
          'anyone else. Check your own situation with a tax advisor if you also have income or a home abroad.',
      },
      {
        question: 'What is the difference between gross and net monthly cost?',
        answer:
          'Gross is what you pay the bank. Net is that minus the tax you get back. For €420,000 at 4.1% ' +
          '(annuity) it is €2,029 gross and about €1,540 net in month 1.',
      },
      {
        question: 'Where do the interest rates come from?',
        answer:
          'Rates from dozens of Dutch lenders are loaded daily from De Hypotheker. One click uses a rate in the calculator.',
      },
    ],
  },

  annuityVsLinear: {
    title: 'Annuity vs linear mortgage in the Netherlands | Ask Dasha',
    description:
      'Annuity or linear Dutch mortgage? Compare monthly payments, total interest and net cost, and see if saving the difference works out the same.',
    heading: 'Annuity or linear mortgage?',
    menuLabel: 'Annuity or linear',
    intro:
      'For €420,000 at 4.1% over 30 years, an annuity costs €2,029 gross every month (€1,540 net in month 1). ' +
      'Linear starts at €2,602 gross (€2,112 net) and goes down to €1,171 in the last month. In total, linear ' +
      'costs €32,539 less in net interest.',
    sections: [
      {
        heading: 'The difference in short',
        paragraphs: [
          'Annuity (annuïteit): the same payment every month. At first you mostly pay interest, so the debt ' +
            'goes down slowly and you get more tax back.',
          'Linear (lineair): the same repayment every month. The debt goes down faster, so you pay less ' +
            'interest, but the first years cost more.',
        ],
      },
      {
        heading: 'Can you save the difference instead?',
        paragraphs: [
          'Take an annuity and put aside what linear would cost extra each month: after 14 years you have about ' +
            '€48,000. From then on linear is cheaper, and the savings pay the difference.',
          'Keep that money at home (0% interest) and after 30 years you are €32,539 behind linear. Your savings ' +
            'need to earn about the mortgage rate after the tax refund to break even: here around 2.6% a year.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is a linear mortgage always cheaper?',
        answer:
          'In total you pay less interest, because the debt goes down faster. Whether it suits you depends on ' +
          'your budget in the first years and what you would do with the difference.',
      },
      {
        question: 'Do you get more tax back with an annuity?',
        answer:
          'Yes, because you pay more interest: €99,366 versus €80,327 with linear in this example. Net, the ' +
          'annuity is still more expensive.',
      },
      {
        question: 'Can I combine annuity and linear?',
        answer:
          'Yes, a Dutch mortgage can have several parts. Calculate each part separately and add the monthly costs.',
      },
    ],
  },

  netMonthly: {
    title: 'Net monthly mortgage cost in the Netherlands | Ask Dasha',
    description:
      'Calculate your net Dutch mortgage payment after the interest deduction (hypotheekrenteaftrek). See principal, interest and tax refund per year.',
    heading: 'Net monthly mortgage cost',
    menuLabel: 'Net monthly cost',
    intro:
      'Your net monthly cost is what you pay the bank, minus the tax you get back. For €420,000 at 4.1% ' +
      '(annuity, 30 years) and a WOZ value of €450,000 that is €2,029 gross and about €1,540 net in the first month.',
    sections: [
      {
        heading: 'How it is calculated',
        paragraphs: [
          'Refund per month = (interest − eigenwoningforfait ÷ 12) × deduction rate. In 2026 the deduction rate ' +
            'is at most 37.56% and the eigenwoningforfait is 0.35% of the WOZ value.',
          'Example: interest in month 1 = €420,000 × 4.1% ÷ 12 = €1,435. Forfait = €450,000 × 0.35% ÷ 12 = €131. ' +
            'Refund = (€1,435 − €131) × 37.56% ≈ €490. Net = €2,029 − €490 = €1,540.',
        ],
      },
      {
        heading: 'Why the net cost goes up over time',
        paragraphs: [
          'With an annuity the interest part shrinks every year, and so does your refund. In this example the ' +
            'net cost goes from €1,540 to €2,029 in the last month, while the gross payment stays the same.',
        ],
      },
      {
        heading: 'Do you get the refund every month?',
        paragraphs: [
          'If you ask the Belastingdienst for a provisional assessment (voorlopige aanslag), you get the refund ' +
            'monthly. Otherwise you get it in one go after your tax return.',
        ],
      },
    ],
    faq: [
      {
        question: 'What is the eigenwoningforfait?',
        answer:
          'An amount added to your income because you live in your own home: 0.35% of the WOZ value for most ' +
          'homes in 2026. It lowers your mortgage interest deduction.',
      },
      {
        question: 'Which deduction rate applies to me?',
        answer:
          'At most 37.56% in 2026, even if you are in a higher tax bracket. With a lower income it can be lower; ' +
          'enter your own rate in the calculator.',
      },
    ],
  },

  wozHistory: {
    title: 'WOZ value history for any Dutch address | Ask Dasha',
    description:
      'Look up the WOZ value of a Dutch home per year, with living area, build year, WOZ per m² and yearly growth. Free, based on open data.',
    heading: 'WOZ value history',
    menuLabel: 'WOZ value history',
    intro:
      'Enter a postcode and house number to see the WOZ value of that home per year, with its living area, ' +
      'build year, WOZ per m² and how fast the value grew.',
    sections: [
      {
        heading: 'What is the WOZ value?',
        paragraphs: [
          'Every year the municipality values every home (under the WOZ act). The municipality uses that value ' +
            'for its property tax, and the Belastingdienst for the eigenwoningforfait.',
        ],
      },
      {
        heading: 'Why the WOZ value lags behind',
        paragraphs: [
          'Each WOZ value is the value on 1 January of the previous year: the value on your 2026 tax letter is ' +
            'the value on 1 January 2025. In a rising market the sale price is often higher.',
        ],
      },
      {
        heading: 'Where the data comes from',
        paragraphs: [
          'Living area and build year come from the BAG (the Dutch register of addresses and buildings) via ' +
            'PDOK. The WOZ values are the same public data as on the Kadaster’s WOZ-waardeloket.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is the WOZ value the same as the sale price?',
        answer:
          'No. The WOZ value is an estimate for taxes and is a year behind. The sale price depends on the market ' +
          'when you sell.',
      },
      {
        question: 'Can I object to my WOZ value?',
        answer:
          'Yes, within 6 weeks of the date on your WOZ decision (WOZ-beschikking), at your municipality.',
      },
    ],
  },

  extraOrSave: {
    title: 'Extra mortgage repayment or saving? | Ask Dasha',
    description:
      'What does an extra repayment on a Dutch mortgage save, and when is saving better? See the interest saved, the shorter term and the break-even rate.',
    heading: 'Extra repayment or saving?',
    menuLabel: 'Extra repayment or saving',
    intro:
      'Paying €300 a month extra on €420,000 at 4.1% (annuity) saves €76,883 in gross interest, and the mortgage ' +
      'is paid off 6 years and 7 months sooner. With less interest you also get less tax back.',
    sections: [
      {
        heading: 'The break-even point',
        paragraphs: [
          'An extra repayment earns you the mortgage rate after the tax refund. At 4.1% with a 37.56% deduction ' +
            'that is about 2.6% a year. If your savings earn more after tax, saving wins; if less, repaying wins.',
        ],
      },
      {
        heading: 'Keep a buffer',
        paragraphs: [
          'Money in your home is hard to get back quickly. Keep enough savings for surprises before you repay extra.',
          'Most Dutch lenders let you repay 10% (sometimes 20%) of the original loan each year without a penalty. ' +
            'Check your own conditions.',
        ],
      },
    ],
    faq: [
      {
        question: 'Will my monthly payment go down if I repay extra?',
        answer:
          'That depends on your lender: either the payment goes down, or it stays the same and you finish ' +
          'sooner. This calculator uses the second.',
      },
    ],
  },

  saleProfit: {
    title: 'Profit when selling a house in the Netherlands | Ask Dasha',
    description:
      'What do you keep when you sell your Dutch home after 5, 10 or 15 years? See the real profit after buying costs, selling costs and monthly payments.',
    heading: 'Profit when selling your home',
    menuLabel: 'Profit when selling',
    intro:
      'Buy for €450,000 with a €420,000 mortgage, and with 3% value growth a year you are still €8,470 down ' +
      'after 5 years, €24,657 up after 10 years and €77,694 up after 15 years. That is after buying costs, ' +
      'selling costs and all your net monthly payments.',
    sections: [
      {
        heading: 'Home equity isn’t profit yet',
        paragraphs: [
          'Equity (overwaarde) is the sale price minus the remaining loan. But you also put in your own money at ' +
            'purchase, and paid interest every month. Profit = cash from the sale − own money at purchase − all ' +
            'net monthly payments.',
        ],
      },
      {
        heading: 'Rent is not included',
        paragraphs: [
          'Without buying you would have paid rent. That rent isn’t in this calculation, so a small loss can ' +
            'still beat renting.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do I pay tax on the profit from selling my home?',
        answer:
          'No, there is no income tax on the profit from your own home in the Netherlands. If you buy a new ' +
          'home, mind the bijleenregeling: if you don’t put the equity into it, part of the new mortgage is not deductible.',
      },
    ],
  },

  dasha: {
    title: 'Ask Dasha: Dutch mortgage questions in plain English | Ask Dasha',
    description:
      'Dasha explains your Dutch mortgage numbers in plain English: annuity or linear, net monthly cost, extra repayments or selling. Free, not financial advice.',
    heading: 'Ask Dasha',
    menuLabel: 'Ask Dasha',
  },

  privacy: {
    title: 'Privacy | Ask Dasha',
    description:
      'How Ask Dasha handles your data: no cookies, no tracking, no account, no personal data stored.',
    heading: 'Privacy statement',
    menuLabel: 'Privacy',
    sections: [
      {
        heading: 'In short',
        paragraphs: [
          'No cookies, no analytics or tracking, no ads and no account. Fonts and scripts come from this ' +
            'site itself, not from Google or anyone else.',
          'Your browser keeps only the last calculated results and mortgage rates (in localStorage), so you ' +
            'still see them when our server briefly doesn’t answer. Those numbers stay on your own device ' +
            'and go nowhere. Addresses and chats are not kept. You can clear them in your browser’s ' +
            'settings (site data).',
        ],
      },
      {
        heading: 'The calculator',
        paragraphs: [
          'The numbers you enter go to our server to be calculated. We don’t store them.',
        ],
      },
      {
        heading: 'WOZ value history',
        paragraphs: [
          'Our server looks up the postcode and house number you enter at PDOK and the WOZ-waardeloket ' +
            '(Kadaster). Your IP address is not sent to them. We keep the result in the server’s memory for at ' +
            'most 24 hours, so the same lookup isn’t repeated. It is not linked to you.',
        ],
      },
      {
        heading: 'Ask Dasha',
        paragraphs: [
          'Your questions and the numbers on the page go to Anthropic (Claude) to write an answer. We don’t ' +
            'store conversations; Anthropic processes them under its own terms (anthropic.com/legal/privacy). ' +
            'Don’t share names, addresses or other personal details in the chat.',
        ],
      },
      {
        heading: 'Protection against abuse',
        paragraphs: [
          'To limit abuse we count how many requests come in per visitor. For that we use a one-way ' +
            'scrambled (hashed) version of your IP address. It only lives in the server’s memory and is gone ' +
            'after a day. We keep no log files with IP addresses ourselves.',
        ],
      },
      {
        heading: 'Hosting',
        paragraphs: [
          'The site runs on Vercel (Vercel Inc.); the calculation server is in Frankfurt. Like any ' +
            'host, Vercel briefly keeps technical request data such as your IP address to run and ' +
            'secure the service (vercel.com/legal/privacy-policy).',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Questions about privacy? Email ro.project2020@gmail.com. You can also file a complaint with the Dutch ' +
            'data protection authority (Autoriteit Persoonsgegevens).',
          'Last updated: December 2026.',
        ],
      },
    ],
  },
};
