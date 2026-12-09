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

  mortgageTerms: {
    title: 'Dutch mortgage terms explained in English | Ask Dasha',
    description:
      'Hypotheekrenteaftrek, eigenwoningforfait, WOZ, NHG, kosten koper and more: every Dutch mortgage word explained in plain English, for expats buying a home.',
    heading: 'Dutch mortgage terms, explained',
    menuLabel: 'Dutch mortgage terms',
    intro:
      'Buying a home in the Netherlands comes with its own words. Here they are in plain English, in the ' +
      'order you usually meet them, with the Dutch term first because that is what your bank, notary and ' +
      'house listings use.',
    sections: [
      {
        heading: 'Hypotheekrenteaftrek (mortgage interest deduction)',
        paragraphs: [
          'You can deduct the interest on the loan for your own home from your taxable income, for at most 30 ' +
            'years. In 2026 the deduction rate is at most 37.56%, even if you pay a higher tax rate. This is ' +
            'why your net monthly cost is lower than what you pay the bank.',
        ],
      },
      {
        heading: 'Eigenwoningforfait (notional rental value)',
        paragraphs: [
          'An amount added to your income because you live in your own home: 0.35% of the WOZ value for most ' +
            'homes in 2026. It lowers your mortgage interest deduction a little.',
        ],
      },
      {
        heading: 'WOZ-waarde (municipal property value)',
        paragraphs: [
          'The value your municipality gives your home every year, for local taxes and the ' +
            'eigenwoningforfait. It is the value on 1 January of the previous year, so it lags behind the ' +
            'market, and it is not the sale price.',
        ],
      },
      {
        heading: 'Annuïteit and lineair (annuity and linear)',
        paragraphs: [
          'The two usual ways to repay. Annuity: the same payment every month, mostly interest at first. ' +
            'Linear: the same repayment every month, so the payment starts higher and goes down, and you pay ' +
            'less interest in total.',
        ],
      },
      {
        heading: 'Aflossen and extra aflossen (repaying and extra repayment)',
        paragraphs: [
          'Aflossen is paying off the loan itself. Most lenders let you repay 10% (sometimes 20%) of the ' +
            'original loan extra each year without a penalty; check your own conditions.',
        ],
      },
      {
        heading: 'Rentevaste periode (fixed-rate period)',
        paragraphs: [
          'How long your interest rate stays fixed, for example 10 or 20 years. After it ends, the lender ' +
            'offers a new rate for the rest of the loan.',
        ],
      },
      {
        heading: 'NHG (Nationale Hypotheek Garantie)',
        paragraphs: [
          'A national guarantee for mortgages up to a yearly limit. With NHG lenders usually offer a lower ' +
            'interest rate, and it protects you if you can’t pay after, for example, a divorce or job loss.',
        ],
      },
      {
        heading: 'Kosten koper and overdrachtsbelasting (buyer’s costs and transfer tax)',
        paragraphs: [
          'Kosten koper are the costs you pay on top of the price: transfer tax (overdrachtsbelasting, 2% for ' +
            'a home you live in yourself, 0% for some first-time buyers under conditions), plus notary, ' +
            'valuation and advice. In a listing, "k.k." means these costs come on top of the price; "v.o.n." ' +
            '(vrij op naam, common for new builds) means the seller pays them.',
        ],
      },
      {
        heading: 'Overwaarde and restschuld (equity and remaining debt)',
        paragraphs: [
          'Overwaarde is what your home is worth above the remaining loan. Restschuld is the loan still left; ' +
            'when you sell for less than you owe, it is the debt that remains after the sale.',
        ],
      },
      {
        heading: 'Bijleenregeling (additional borrowing rule)',
        paragraphs: [
          'When you sell and buy again, the equity from the old home is expected to go into the new one. If ' +
            'you don’t use it, the part of the new mortgage that you could have paid with it is not deductible.',
        ],
      },
      {
        heading: 'Voorlopige aanslag (provisional assessment)',
        paragraphs: [
          'Ask the Belastingdienst for one and you get your mortgage interest refund every month, instead of ' +
            'in one go after your tax return.',
        ],
      },
      {
        heading: 'Finding a mortgage advisor',
        paragraphs: [
          'Real, independent reviews of Dutch mortgage advisors are on Advieskeuze.nl. Look for recent ' +
            'reviews from people in a situation like yours, for example other expats.',
          'Check that the advisor is licensed in the AFM register (afm.nl) and is a member of Kifid, the Dutch ' +
            'complaints institute for financial services.',
          'Ask before you start: are you independent, or do you work with a few fixed lenders? Do I pay a fixed ' +
            'fee or commission? Is it advice (advies), or only arranging the mortgage you chose ' +
            '(bemiddeling)? Can we do everything in English?',
        ],
      },
    ],
    faq: [
      {
        question: 'What does k.k. mean in a Dutch house listing?',
        answer:
          'Kosten koper: the buyer pays the costs on top of the price, mainly 2% transfer tax (0% for some ' +
          'first-time buyers) plus notary, valuation and advice.',
      },
      {
        question: 'Do expats get the Dutch mortgage interest deduction?',
        answer:
          'If the home is your main residence and you pay Dutch income tax on it, the same rules apply as for ' +
          'anyone else. With income or a home abroad, check your situation with a tax advisor.',
      },
    ],
  },

  blog: {
    title: 'Blog: Dutch mortgages and housing in plain English | Ask Dasha',
    description:
      'Background on Dutch mortgages: buyer’s costs, fixed-rate periods, the mortgage interest deduction and more. General information in plain English, not financial advice.',
    heading: 'Blog',
    menuLabel: 'Blog',
    intro:
      'Background on Dutch mortgages and housing, in plain English. General information, not financial ' +
      'advice: for your own situation, a licensed mortgage advisor is the right person.',
  },

  postBuyingCosts: {
    title: 'What does buying a home cost on top of the price? | Ask Dasha',
    description:
      'Transfer tax, notary, valuation and advice: which costs come on top of the price when buying a home in the Netherlands, and what k.k. and v.o.n. mean.',
    heading: 'What does buying a home cost on top of the price?',
    menuLabel: 'Costs of buying a home',
    intro:
      'For an existing home you pay buyer’s costs (kosten koper) on top of the price. They are one-off, but ' +
      'you can’t include them in the mortgage: a Dutch mortgage is normally at most 100% of the home’s value, ' +
      'so these costs come from your own money.',
    sections: [
      {
        heading: 'Transfer tax (overdrachtsbelasting)',
        paragraphs: [
          'Usually the biggest item: 2% of the price for a home you live in yourself. If you are 18 to 35 and ' +
            'buy your first home below a price limit, you can get the starter’s exemption once and pay 0%. The ' +
            'price limit changes every year. Investors pay a higher rate.',
        ],
      },
      {
        heading: 'Notary (notaris)',
        paragraphs: [
          'The notary draws up the transfer deed (the home becomes yours) and the mortgage deed, and registers ' +
            'both with the Kadaster. Fees differ between notaries, so comparing quotes pays off.',
        ],
      },
      {
        heading: 'Valuation, advice and guarantees',
        paragraphs: [
          'Your lender usually wants a valuation report (taxatierapport). You also pay for mortgage advice or ' +
            'brokerage; fees differ a lot between advisors.',
          'When you sign the purchase contract, the seller often asks for a 10% deposit (waarborgsom). Without ' +
            'that money free, a bank guarantee (bankgarantie) works instead, for a small percentage of the amount.',
          'With NHG you pay a one-off guarantee fee over the loan amount.',
        ],
      },
      {
        heading: 'k.k. or v.o.n. in a listing',
        paragraphs: [
          'k.k. (kosten koper): the costs above come on top of the asking price. v.o.n. (vrij op naam): the ' +
            'seller pays them and they are included in the price, common for new builds.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I include the buyer’s costs in my mortgage?',
        answer:
          'Normally not: the mortgage can be at most 100% of the home’s value. Only for energy-saving ' +
          'improvements can you borrow up to 106%.',
      },
      {
        question: 'Are buyer’s costs tax deductible?',
        answer:
          'Partly: the costs of getting the mortgage, such as advice, valuation, the mortgage deed and the NHG ' +
          'fee, are deductible in the year you buy. Transfer tax and the transfer deed are not.',
      },
    ],
  },

  postFixedRate: {
    title: 'Choosing a fixed-rate period for a Dutch mortgage | Ask Dasha',
    description:
      'Short or long fixed-rate period? The difference, what a rate reflection period means, and what happens when your fixed-rate period ends.',
    heading: 'Choosing a fixed-rate period',
    menuLabel: 'Choosing a fixed-rate period',
    intro:
      'The fixed-rate period (rentevaste periode) is how long your mortgage rate stays fixed, for example 10 ' +
      'or 20 years. While it runs, your monthly cost doesn’t change because of interest rates, whatever the market does.',
    sections: [
      {
        heading: 'Short or long',
        paragraphs: [
          'A shorter period often has a lower rate, but afterwards you get the rate of that moment, which can be ' +
            'higher or lower. A longer period often costs a bit more, but you know exactly where you stand for ' +
            'longer. Which fits depends on how much certainty you want and how much room your budget has if rates rise.',
          'The main page shows today’s rate for each fixed-rate period, per lender.',
        ],
      },
      {
        heading: 'Rate reflection period (rentebedenktijd)',
        paragraphs: [
          'Many lenders offer one: if rates drop between your offer and signing at the notary, you get the lower ' +
            'rate; if they rise, you keep your offer. Conditions differ per lender.',
        ],
      },
      {
        heading: 'When the period ends',
        paragraphs: [
          'Your lender makes a new rate offer. You can choose a new period, or move to another lender without a penalty.',
          'Moving during the period, or repaying more than the penalty-free amount, can cost a prepayment ' +
            'penalty (boeterente), mainly when rates have fallen since you took the loan.',
        ],
      },
    ],
    faq: [
      {
        question: 'What is boeterente?',
        answer:
          'A fee your lender can charge if you repay more than allowed without penalty during the fixed-rate ' +
          'period, for example to refinance. Usually 10% (sometimes 20%) a year can be repaid penalty-free.',
      },
      {
        question: 'Can I switch lenders when my fixed-rate period ends?',
        answer:
          'Yes, at the end of the fixed-rate period you can move to another lender without a penalty.',
      },
    ],
  },

  postTaxRefund: {
    title: 'Dutch mortgage interest deduction: getting your refund | Ask Dasha',
    description:
      'When you qualify for the Dutch mortgage interest deduction, how much you get back, and whether you get it monthly or after your tax return.',
    heading: 'The mortgage interest deduction: how and when you get it back',
    menuLabel: 'Getting your interest refund',
    intro:
      'With the mortgage interest deduction (hypotheekrenteaftrek) you deduct the interest on the loan for ' +
      'your own home from your income. You pay less tax, so your net monthly cost is lower than what you pay the bank.',
    sections: [
      {
        heading: 'When do you qualify?',
        paragraphs: [
          'The home is your main residence, and the loan is for buying, renovating or maintaining it. For loans ' +
            'from 2013 onwards you must repay at least on an annuity or linear basis, so the loan is paid off in ' +
            '30 years. The deduction lasts at most 30 years.',
        ],
      },
      {
        heading: 'How much do you get back?',
        paragraphs: [
          'In 2026 the deduction rate is at most 37.56%, even in a higher tax bracket. The eigenwoningforfait ' +
            '(notional rental value, 0.35% of the WOZ value for most homes) is subtracted. The more interest you ' +
            'pay, the more you get back, so with an annuity the refund is highest at the start.',
        ],
      },
      {
        heading: 'Monthly or once a year',
        paragraphs: [
          'Ask the Belastingdienst for a provisional assessment (voorlopige aanslag) and you get the refund every ' +
            'month. Otherwise you get it in one go after your income tax return.',
        ],
      },
    ],
    faq: [
      {
        question: 'Do I need to do anything to get the refund monthly?',
        answer:
          'Yes: request a provisional assessment in Mijn Belastingdienst, and update it when your interest or income changes.',
      },
      {
        question: 'Is an interest-only mortgage deductible?',
        answer:
          'Not for loans taken out from 2013 onwards. Older loans have transitional rules; check your own situation.',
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
