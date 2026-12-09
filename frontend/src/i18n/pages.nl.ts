import { PagesContent } from './pageTypes';

// Example numbers come from this calculator with its default inputs: €420.000 loan, 4,1% rate,
// 30 years, WOZ €450.000, 37,56% deduction rate. Update them when the defaults or tax rules change.
export const pagesNl: PagesContent = {
  home: {
    title: 'Hypotheekcalculator: netto maandlast berekenen | Vraag Dasha',
    description:
      'Bereken gratis je bruto en netto maandlast, annuïteit of lineair, extra aflossen en winst bij verkoop. Met de hypotheekrentes van vandaag.',
    heading: 'Nederlandse hypotheekcalculator',
    menuLabel: 'Hypotheekcalculator',
  },

  annuityVsLinear: {
    title: 'Annuïteit of lineair: wat is goedkoper? | Vraag Dasha',
    description:
      'Annuïtaire of lineaire hypotheek? Zie het verschil in maandlast, totale rente en netto kosten, en of het verschil sparen hetzelfde oplevert.',
    heading: 'Annuïteit of lineair?',
    menuLabel: 'Annuïteit of lineair',
    intro:
      'Bij €420.000 tegen 4,1% over 30 jaar betaal je met annuïteit elke maand €2.029 bruto (€1.540 netto in ' +
      'maand 1). Lineair begint op €2.602 bruto (€2.112 netto) en daalt naar €1.171 in de laatste maand. In ' +
      'totaal betaal je met lineair €32.539 minder netto rente.',
    sections: [
      {
        heading: 'Het verschil in het kort',
        paragraphs: [
          'Annuïteit: elke maand hetzelfde bedrag. In het begin betaal je vooral rente, dus je schuld daalt ' +
            'langzaam en je krijgt meer belasting terug.',
          'Lineair: elke maand dezelfde aflossing. Je schuld daalt sneller, dus je betaalt minder rente, maar ' +
            'de eerste jaren is je maandlast hoger.',
        ],
      },
      {
        heading: 'Kun je het verschil ook sparen?',
        paragraphs: [
          'Kies je annuïteit en zet je elke maand het verschil met lineair opzij, dan heb je na 14 jaar zo’n ' +
            '€48.000 gespaard. Daarna is lineair goedkoper en betaal je het verschil uit die spaarpot.',
          'Bewaar je het geld thuis (0% rente), dan sta je na 30 jaar €32.539 achter op lineair. Je spaargeld ' +
            'moet ongeveer de hypotheekrente na belastingteruggave opleveren om quitte te spelen: hier zo’n 2,6% ' +
            'per jaar. De calculator rekent het voor je uit.',
        ],
      },
      {
        heading: 'Wanneer kies je wat?',
        paragraphs: [
          'Annuïteit past als je de eerste jaren meer ruimte in je budget wilt. Lineair past als je de hogere ' +
            'start kunt dragen en in totaal minder rente wilt betalen.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is lineair altijd goedkoper dan annuïteit?',
        answer:
          'In totaal betaal je met lineair minder rente, omdat je schuld sneller daalt. Of het voor jou beter is, ' +
          'hangt af van je budget in de eerste jaren en wat je met het verschil zou doen.',
      },
      {
        question: 'Krijg je bij annuïteit meer belasting terug?',
        answer:
          'Ja, omdat je meer rente betaalt: in het voorbeeld €99.366 tegen €80.327 bij lineair. Netto blijft ' +
          'annuïteit toch duurder.',
      },
      {
        question: 'Kun je annuïteit en lineair combineren?',
        answer:
          'Ja, een hypotheek kan uit delen bestaan. Reken elk deel apart door met de calculator en tel de maandlasten op.',
      },
    ],
  },

  netMonthly: {
    title: 'Netto maandlast hypotheek berekenen | Vraag Dasha',
    description:
      'Bereken je netto maandlast na hypotheekrenteaftrek en eigenwoningforfait. Zie per jaar je aflossing, rente en belastingteruggave.',
    heading: 'Netto maandlast berekenen',
    menuLabel: 'Netto maandlast',
    intro:
      'Je netto maandlast is wat je aan de bank betaalt, min de belasting die je terugkrijgt. Bij €420.000 ' +
      'tegen 4,1% (annuïteit, 30 jaar) en een WOZ-waarde van €450.000 is dat €2.029 bruto en ongeveer €1.540 ' +
      'netto in de eerste maand.',
    sections: [
      {
        heading: 'Waarom stijgt je netto maandlast?',
        paragraphs: [
          'Bij annuïteit daalt het rentedeel elk jaar, en daarmee ook je teruggave. Je netto maandlast gaat in ' +
            'dit voorbeeld van €1.540 naar €2.029 in de laatste maand, terwijl je bruto hetzelfde betaalt.',
        ],
      },
      {
        heading: 'Krijg je de teruggave elke maand?',
        paragraphs: [
          'Als je een voorlopige aanslag aanvraagt bij de Belastingdienst, krijg je de teruggave elke maand. ' +
            'Anders krijg je het in één keer na je aangifte.',
        ],
      },
    ],
    faq: [
      {
        question: 'Wat is het eigenwoningforfait?',
        answer:
          'Een bedrag dat bij je inkomen wordt opgeteld omdat je in je eigen huis woont: in 2026 0,35% van de ' +
          'WOZ-waarde voor de meeste woningen. Het verlaagt je hypotheekrenteaftrek.',
      },
      {
        question: 'Welk aftrektarief geldt voor mij?',
        answer:
          'In 2026 maximaal 37,56%, ook als je in een hogere belastingschijf zit. Verdien je minder, dan kan je ' +
          'tarief lager zijn; vul het zelf in de calculator in.',
      },
      {
        question: 'Telt de WOZ-waarde mee in mijn maandlast?',
        answer:
          'Ja, via het eigenwoningforfait: een hogere WOZ-waarde geeft iets minder teruggave.',
      },
    ],
  },

  wozHistory: {
    title: 'WOZ-waarde historie opvragen per adres | Vraag Dasha',
    description:
      'Zoek de WOZ-waarde van een woning per jaar op, met woonoppervlakte, bouwjaar, WOZ per m² en de stijging per jaar. Gratis, op basis van open data.',
    heading: 'WOZ-waarde historie opvragen',
    menuLabel: 'WOZ-waarde historie',
    intro:
      'Vul een postcode en huisnummer in en zie de WOZ-waarde van die woning per jaar, met woonoppervlakte, ' +
      'bouwjaar, WOZ per m² en hoe hard de waarde steeg.',
    sections: [
      {
        heading: 'Wat is de WOZ-waarde?',
        paragraphs: [
          'De gemeente schat elk jaar de waarde van elke woning (Wet waardering onroerende zaken). Die waarde ' +
            'gebruikt de gemeente voor de onroerendezaakbelasting, en de Belastingdienst voor het eigenwoningforfait.',
        ],
      },
      {
        heading: 'Waarom loopt de WOZ-waarde achter?',
        paragraphs: [
          'Elke WOZ-waarde hoort bij 1 januari van het jaar ervoor. De waarde op je aanslag van 2026 is dus de ' +
            'waarde op 1 januari 2025. In een stijgende markt ligt de verkoopprijs daardoor vaak hoger.',
        ],
      },
      {
        heading: 'Waar komen de gegevens vandaan?',
        paragraphs: [
          'Woonoppervlakte en bouwjaar komen uit de BAG (Basisregistratie Adressen en Gebouwen) via PDOK. De ' +
            'WOZ-waarden zijn dezelfde openbare gegevens als op het WOZ-waardeloket van het Kadaster.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is de WOZ-waarde hetzelfde als de verkoopprijs?',
        answer:
          'Nee. De WOZ-waarde is een schatting voor de belasting en loopt een jaar achter. De verkoopprijs hangt ' +
          'af van de markt op het moment van verkoop.',
      },
      {
        question: 'Kan ik bezwaar maken tegen mijn WOZ-waarde?',
        answer: 'Ja, binnen 6 weken na de datum op je WOZ-beschikking, bij je gemeente.',
      },
      {
        question: 'Waarom zie ik geen WOZ-waarde?',
        answer:
          'Bij nieuwbouw of een net gesplitst adres is er soms nog geen waarde. Controleer ook de toevoeging bij het huisnummer.',
      },
    ],
  },

  extraOrSave: {
    title: 'Extra aflossen of sparen? Reken het uit | Vraag Dasha',
    description:
      'Wat levert extra aflossen op je hypotheek op, en wanneer is sparen beter? Bereken rentebesparing, kortere looptijd en het omslagpunt.',
    heading: 'Extra aflossen of sparen?',
    menuLabel: 'Extra aflossen of sparen',
    intro:
      '€300 per maand extra aflossen op €420.000 tegen 4,1% (annuïteit) bespaart €76.883 bruto rente, en je ' +
      'hypotheek is 6 jaar en 7 maanden eerder afgelost. Door minder rente krijg je wel minder belasting terug.',
    sections: [
      {
        heading: 'Het omslagpunt',
        paragraphs: [
          'Extra aflossen levert je de hypotheekrente na belastingteruggave op. Bij 4,1% en 37,56% aftrek is dat ' +
            'ongeveer 2,6% per jaar. Levert je spaargeld na belasting meer op, dan is sparen gunstiger; minder, ' +
            'dan is aflossen gunstiger.',
        ],
      },
      {
        heading: 'Houd een buffer aan',
        paragraphs: [
          'Geld dat in je huis zit, krijg je niet snel terug. Houd genoeg spaargeld voor onverwachte kosten ' +
            'voordat je extra aflost.',
          'Bij de meeste geldverstrekkers kun je elk jaar 10% (soms 20%) van de oorspronkelijke hypotheek ' +
            'boetevrij aflossen. Kijk in je voorwaarden.',
        ],
      },
    ],
    faq: [
      {
        question: 'Wordt mijn maandlast lager als ik extra aflos?',
        answer:
          'Dat hangt af van je geldverstrekker: of je maandlast daalt, of je betaalt hetzelfde en bent eerder klaar. ' +
          'Deze calculator rekent met het tweede.',
      },
      {
        question: 'Wat doet extra aflossen met mijn hypotheekrenteaftrek?',
        answer:
          'Je betaalt minder rente, dus je trekt ook minder af. Netto houd je per saldo wel meer over, zolang je ' +
          'spaargeld minder oplevert dan je hypotheekrente na aftrek.',
      },
    ],
  },

  saleProfit: {
    title: 'Winst bij verkoop huis berekenen | Vraag Dasha',
    description:
      'Wat houd je over als je je huis na 5, 10 of 15 jaar verkoopt? Bereken overwaarde en echte winst na kosten koper, verkoopkosten en maandlasten.',
    heading: 'Winst bij verkoop van je huis berekenen',
    menuLabel: 'Winst bij verkoop',
    intro:
      'Koop je voor €450.000 met €420.000 hypotheek en stijgt de waarde 3% per jaar, dan sta je na 5 jaar nog ' +
      '€8.470 op verlies, na 10 jaar €24.657 in de plus en na 15 jaar €77.694. Dat is na kosten koper, ' +
      'verkoopkosten en al je netto maandlasten.',
    sections: [
      {
        heading: 'Overwaarde is nog geen winst',
        paragraphs: [
          'Overwaarde is de verkoopprijs min je restschuld. Maar je hebt ook eigen geld ingelegd bij de aankoop, ' +
            'en elke maand rente betaald. Winst = opbrengst uit de verkoop − eigen geld bij aankoop − alle netto maandlasten.',
        ],
      },
      {
        heading: 'Huur telt niet mee',
        paragraphs: [
          'Had je niet gekocht, dan had je huur betaald. Die huur zit niet in deze berekening, dus een klein ' +
            'verlies kan nog steeds beter zijn dan huren.',
        ],
      },
    ],
    faq: [
      {
        question: 'Wat zijn kosten koper?',
        answer:
          'Overdrachtsbelasting (2% voor een woning waar je zelf gaat wonen, 0% voor starters onder voorwaarden), ' +
          'plus notaris, taxatie en advies. In de calculator staat 4% van de koopprijs, dat kun je aanpassen.',
      },
      {
        question: 'Betaal ik belasting over de winst op mijn huis?',
        answer:
          'Nee, over winst op je eigen woning betaal je geen inkomstenbelasting. Koop je een nieuw huis, let dan ' +
          'op de bijleenregeling: gebruik je de overwaarde niet, dan is een deel van je nieuwe hypotheek niet aftrekbaar.',
      },
    ],
  },

  mortgageTerms: {
    title: 'Hypotheekbegrippen uitgelegd in gewone taal | Vraag Dasha',
    description:
      'Wat is hypotheekrenteaftrek, eigenwoningforfait, NHG of de bijleenregeling? Alle hypotheekbegrippen kort en duidelijk uitgelegd.',
    heading: 'Hypotheekbegrippen uitgelegd',
    menuLabel: 'Hypotheekbegrippen',
    intro:
      'Een huis kopen komt met een eigen woordenlijst. Hier staan de belangrijkste hypotheekbegrippen in ' +
      'gewone taal, in de volgorde waarin je ze meestal tegenkomt.',
    sections: [
      {
        heading: 'Hypotheekrenteaftrek',
        paragraphs: [
          'Je mag de rente over de lening voor je eigen huis aftrekken van je belastbaar inkomen, maximaal 30 ' +
            'jaar. In 2026 is het aftrektarief maximaal 37,56%, ook als je in een hogere schijf zit. Daardoor ' +
            'is je netto maandlast lager dan wat je aan de bank betaalt.',
        ],
      },
      {
        heading: 'Eigenwoningforfait',
        paragraphs: [
          'Een bedrag dat bij je inkomen wordt opgeteld omdat je in je eigen huis woont: in 2026 0,35% van de ' +
            'WOZ-waarde voor de meeste woningen. Het verlaagt je hypotheekrenteaftrek een beetje.',
        ],
      },
      {
        heading: 'WOZ-waarde',
        paragraphs: [
          'De waarde die je gemeente elk jaar aan je huis geeft, voor de gemeentelijke belastingen en het ' +
            'eigenwoningforfait. Het is de waarde op 1 januari van het jaar ervoor, dus loopt achter op de ' +
            'markt, en het is geen verkoopprijs.',
        ],
      },
      {
        heading: 'Annuïteit en lineair',
        paragraphs: [
          'De twee gebruikelijke manieren van aflossen. Annuïteit: elke maand hetzelfde bedrag, in het begin ' +
            'vooral rente. Lineair: elke maand dezelfde aflossing, dus de maandlast begint hoger en daalt, en ' +
            'je betaalt in totaal minder rente.',
        ],
      },
      {
        heading: 'Aflossen en extra aflossen',
        paragraphs: [
          'Aflossen is de lening zelf terugbetalen. Bij de meeste geldverstrekkers mag je elk jaar 10% (soms ' +
            '20%) van de oorspronkelijke hypotheek extra aflossen zonder boete; kijk in je voorwaarden.',
        ],
      },
      {
        heading: 'Rentevaste periode',
        paragraphs: [
          'Hoe lang je rente vaststaat, bijvoorbeeld 10 of 20 jaar. Daarna doet de geldverstrekker een nieuw ' +
            'rentevoorstel voor de rest van de looptijd.',
        ],
      },
      {
        heading: 'NHG (Nationale Hypotheek Garantie)',
        paragraphs: [
          'Een garantie voor hypotheken tot een jaarlijkse grens. Met NHG krijg je meestal een lagere rente, ' +
            'en het beschermt je als je door bijvoorbeeld een scheiding of werkloosheid niet meer kunt betalen.',
        ],
      },
      {
        heading: 'Kosten koper en overdrachtsbelasting',
        paragraphs: [
          'Kosten koper betaal je bovenop de koopprijs: overdrachtsbelasting (2% voor een huis waar je zelf ' +
            'gaat wonen, 0% voor starters onder voorwaarden), plus notaris, taxatie en advies. "K.k." in een ' +
            'advertentie betekent dat deze kosten erbovenop komen; bij "v.o.n." (vrij op naam, vaak bij ' +
            'nieuwbouw) betaalt de verkoper ze.',
        ],
      },
      {
        heading: 'Overwaarde en restschuld',
        paragraphs: [
          'Overwaarde is wat je huis meer waard is dan de lening die nog openstaat. Restschuld is de lening die ' +
            'nog over is; verkoop je voor minder dan je schuldig bent, dan is het de schuld die na de verkoop overblijft.',
        ],
      },
      {
        heading: 'Bijleenregeling',
        paragraphs: [
          'Verkoop je je huis en koop je een nieuw, dan moet de overwaarde in het nieuwe huis. Gebruik je die ' +
            'niet, dan is het deel van je nieuwe hypotheek dat je ermee had kunnen betalen niet aftrekbaar.',
        ],
      },
      {
        heading: 'Voorlopige aanslag',
        paragraphs: [
          'Vraag je die aan bij de Belastingdienst, dan krijg je je hypotheekrenteaftrek elke maand terug in ' +
            'plaats van in één keer na je aangifte.',
        ],
      },
      {
        heading: 'Een hypotheekadviseur vinden',
        paragraphs: [
          'Echte, onafhankelijke beoordelingen van adviseurs vind je op Advieskeuze.nl. Kijk vooral naar ' +
            'recente reviews van mensen in een situatie zoals de jouwe.',
          'Controleer of de adviseur een vergunning heeft in het register van de AFM (afm.nl) en is ' +
            'aangesloten bij het Kifid, het klachteninstituut voor financiële diensten.',
          'Vraag vooraf: werk je onafhankelijk of met een paar vaste geldverstrekkers? Betaal ik een vast ' +
            'bedrag of een provisie? Is het advies, of alleen bemiddeling (je kiest zelf, de adviseur regelt ' +
            'de aanvraag)? En voor expats: kan het gesprek in het Engels?',
        ],
      },
    ],
    faq: [
      {
        question: 'Wat betekent k.k. in een huizenadvertentie?',
        answer:
          'Kosten koper: de koper betaalt de kosten bovenop de prijs, vooral 2% overdrachtsbelasting (0% voor ' +
          'starters onder voorwaarden) plus notaris, taxatie en advies.',
      },
      {
        question: 'Wat is het verschil tussen k.k. en v.o.n.?',
        answer:
          'Bij k.k. betaal je als koper de kosten zelf; bij v.o.n. (vrij op naam) zitten ze al in de prijs en ' +
          'betaalt de verkoper ze. V.o.n. zie je vooral bij nieuwbouw.',
      },
    ],
  },

  blog: {
    title: 'Blog: hypotheek en wonen in gewone taal | Vraag Dasha',
    description:
      'Achtergrond bij je hypotheek: kosten koper, rentevaste periode, hypotheekrenteaftrek en meer. Algemene informatie in gewone taal, geen financieel advies.',
    heading: 'Blog',
    menuLabel: 'Blog',
    intro:
      'Achtergrond bij je hypotheek en wonen, in gewone taal. Algemene informatie, geen financieel advies: ' +
      'voor je eigen situatie is een erkend hypotheekadviseur de juiste persoon.',
  },

  postBuyingCosts: {
    title: 'Wat kost een huis kopen naast de koopprijs? | Vraag Dasha',
    description:
      'Overdrachtsbelasting, notaris, taxatie en advies: welke kosten komen er bij een huis kopen bovenop de koopprijs, en wat betekent k.k. of v.o.n.?',
    heading: 'Wat kost een huis kopen naast de koopprijs?',
    menuLabel: 'Kosten bij het kopen van een huis',
    intro:
      'Bij een bestaande woning betaal je naast de koopprijs de kosten koper. Die zijn eenmalig, maar je ' +
      'kunt ze niet meefinancieren: een hypotheek mag in de regel maximaal 100% van de woningwaarde zijn, ' +
      'dus deze kosten betaal je uit eigen geld.',
    sections: [
      {
        heading: 'Overdrachtsbelasting',
        paragraphs: [
          'Meestal de grootste post: 2% van de koopprijs voor een huis waar je zelf gaat wonen. Ben je tussen ' +
            'de 18 en 35 jaar en koop je voor het eerst een woning onder een prijsgrens, dan kun je één keer de ' +
            'startersvrijstelling krijgen en betaal je 0%. De prijsgrens verandert elk jaar. Voor beleggers ' +
            'geldt een hoger tarief.',
        ],
      },
      {
        heading: 'Notaris',
        paragraphs: [
          'De notaris maakt de leveringsakte (het huis wordt van jou) en de hypotheekakte, en laat beide ' +
            'inschrijven bij het Kadaster. Notarissen rekenen verschillende tarieven, dus offertes vergelijken loont.',
        ],
      },
      {
        heading: 'Taxatie, advies en garanties',
        paragraphs: [
          'Je geldverstrekker wil meestal een taxatierapport. Daarnaast betaal je voor hypotheekadvies of ' +
            'bemiddeling; die kosten verschillen veel per adviseur.',
          'Bij het tekenen van het koopcontract vraagt de verkoper vaak een waarborgsom van 10% van de prijs. ' +
            'Heb je dat geld niet vrij, dan kan een bankgarantie: die kost een klein percentage van het bedrag.',
          'Kies je voor NHG, dan betaal je eenmalig een borgtochtprovisie over het leenbedrag.',
        ],
      },
      {
        heading: 'K.k. of v.o.n. in de advertentie',
        paragraphs: [
          'K.k. (kosten koper): de kosten hierboven komen bovenop de vraagprijs. V.o.n. (vrij op naam): de ' +
            'verkoper betaalt ze en ze zitten al in de prijs. V.o.n. zie je vooral bij nieuwbouw.',
        ],
      },
    ],
    faq: [
      {
        question: 'Kan ik de kosten koper meefinancieren?',
        answer:
          'In de regel niet: de hypotheek mag maximaal 100% van de woningwaarde zijn. Alleen voor ' +
          'energiebesparende maatregelen mag je tot 106% lenen.',
      },
      {
        question: 'Zijn kosten koper aftrekbaar?',
        answer:
          'Een deel wel: de kosten om de hypotheek af te sluiten, zoals advies, taxatie, de hypotheekakte en de ' +
          'NHG-provisie, zijn in het jaar van aankoop aftrekbaar. De overdrachtsbelasting en de leveringsakte niet.',
      },
    ],
  },

  postFixedRate: {
    title: 'Rentevaste periode kiezen: waar let je op? | Vraag Dasha',
    description:
      'Korte of lange rentevaste periode? Wat het verschil is, wat rentebedenktijd betekent en wat er gebeurt aan het einde van je rentevaste periode.',
    heading: 'Rentevaste periode kiezen: waar let je op?',
    menuLabel: 'Rentevaste periode kiezen',
    intro:
      'De rentevaste periode is hoe lang je hypotheekrente vaststaat, bijvoorbeeld 10 of 20 jaar. Zolang die ' +
      'loopt, verandert je maandlast niet door de rente, wat er in de markt ook gebeurt.',
    sections: [
      {
        heading: 'Kort of lang vast',
        paragraphs: [
          'Een kortere periode heeft vaak een lagere rente, maar na afloop krijg je de rente van dat moment, ' +
            'en die kan hoger of lager zijn. Een langere periode kost vaak iets meer rente, maar je weet langer ' +
            'precies waar je aan toe bent. Wat beter past, hangt af van hoeveel zekerheid je wilt en hoeveel ' +
            'ruimte je budget heeft als de rente stijgt.',
          'Op de hoofdpagina zie je per geldverstrekker de rente voor elke rentevaste periode van vandaag.',
        ],
      },
      {
        heading: 'Rentebedenktijd',
        paragraphs: [
          'Veel geldverstrekkers geven rentebedenktijd: daalt de rente tussen je offerte en het passeren bij de ' +
            'notaris, dan krijg je de lagere rente. Stijgt de rente, dan houd je je aanbod. De voorwaarden ' +
            'verschillen per geldverstrekker.',
        ],
      },
      {
        heading: 'Aan het einde van de periode',
        paragraphs: [
          'Je geldverstrekker doet een nieuw rentevoorstel. Je kunt dan kiezen voor een nieuwe periode, of ' +
            'zonder boete overstappen naar een andere geldverstrekker.',
          'Wil je tijdens de periode overstappen of meer aflossen dan boetevrij mag, dan kan de geldverstrekker ' +
            'boeterente rekenen. Dat gebeurt vooral als de rente sinds je afsluiten gedaald is.',
        ],
      },
    ],
    faq: [
      {
        question: 'Wat is boeterente?',
        answer:
          'Een vergoeding die je geldverstrekker kan vragen als je tijdens de rentevaste periode meer aflost dan ' +
          'boetevrij mag, bijvoorbeeld om over te sluiten. Meestal mag je elk jaar 10% (soms 20%) boetevrij aflossen.',
      },
      {
        question: 'Mag ik aan het einde van mijn rentevaste periode overstappen?',
        answer:
          'Ja, aan het einde van de rentevaste periode kun je zonder boeterente naar een andere geldverstrekker.',
      },
    ],
  },

  postTaxRefund: {
    title: 'Hypotheekrenteaftrek: hoe en wanneer krijg je het terug? | Vraag Dasha',
    description:
      'Wanneer heb je recht op hypotheekrenteaftrek, hoeveel krijg je terug en krijg je het maandelijks of na je aangifte? Uitleg in gewone taal.',
    heading: 'Hypotheekrenteaftrek: hoe en wanneer krijg je het terug?',
    menuLabel: 'Hypotheekrenteaftrek terugkrijgen',
    intro:
      'Met hypotheekrenteaftrek trek je de rente over de lening voor je eigen huis af van je inkomen. Daardoor ' +
      'betaal je minder belasting, en is je netto maandlast lager dan wat je aan de bank betaalt.',
    sections: [
      {
        heading: 'Wanneer heb je er recht op?',
        paragraphs: [
          'Het huis is je hoofdverblijf, en de lening is voor het kopen, verbouwen of onderhouden ervan. Voor ' +
            'leningen vanaf 2013 moet je minimaal annuïtair of lineair aflossen, zodat de lening in 30 jaar is ' +
            'afgelost. De aftrek geldt maximaal 30 jaar.',
        ],
      },
      {
        heading: 'Hoeveel krijg je terug?',
        paragraphs: [
          'In 2026 is het aftrektarief maximaal 37,56%, ook als je in een hogere belastingschijf zit. Daarvan ' +
            'gaat het eigenwoningforfait af: een bedrag van 0,35% van de WOZ-waarde voor de meeste woningen. ' +
            'Hoe meer rente je betaalt, hoe meer je terugkrijgt, dus bij een annuïteit is de teruggave in het ' +
            'begin het hoogst.',
        ],
      },
      {
        heading: 'Elke maand of één keer per jaar',
        paragraphs: [
          'Vraag je een voorlopige aanslag aan bij de Belastingdienst, dan krijg je de teruggave elke maand. ' +
            'Doe je dat niet, dan krijg je het in één keer na je aangifte inkomstenbelasting.',
        ],
      },
    ],
    faq: [
      {
        question: 'Moet ik zelf iets doen voor de maandelijkse teruggave?',
        answer:
          'Ja, je vraagt een voorlopige aanslag aan via Mijn Belastingdienst. Pas die aan als je rente of ' +
          'inkomen verandert.',
      },
      {
        question: 'Krijg ik aftrek bij een aflossingsvrije hypotheek?',
        answer:
          'Voor leningen afgesloten vanaf 2013 niet. Voor oudere leningen geldt overgangsrecht; check je eigen situatie.',
      },
    ],
  },

  dasha: {
    title: 'Vraag het Dasha: hypotheekvragen in gewone taal | Vraag Dasha',
    description:
      'Dasha legt je hypotheekberekening uit in gewone taal: annuïteit of lineair, netto maandlast, extra aflossen of verkopen. Gratis, geen financieel advies.',
    heading: 'Vraag het Dasha',
    menuLabel: 'Vraag het Dasha',
  },

  privacy: {
    title: 'Privacy | Vraag Dasha',
    description:
      'Hoe Vraag Dasha met je gegevens omgaat: geen cookies, geen tracking, geen account, geen persoonsgegevens opgeslagen.',
    heading: 'Privacyverklaring',
    menuLabel: 'Privacy',
    sections: [
      {
        heading: 'In het kort',
        paragraphs: [
          'Geen cookies, geen statistieken of tracking, geen advertenties en geen account. Lettertypen en ' +
            'scripts komen van deze site zelf, niet van Google of andere partijen.',
          'Je browser bewaart alleen de laatst berekende uitkomsten en hypotheekrentes (in localStorage), ' +
            'zodat je ze nog ziet als onze server even niet reageert. Die cijfers blijven op je eigen ' +
            'apparaat en gaan nergens heen. Adressen en chats worden niet bewaard. Wissen kan via de ' +
            'instellingen van je browser (sitegegevens).',
        ],
      },
      {
        heading: 'De calculator',
        paragraphs: [
          'De getallen die je invult gaan naar onze server om te rekenen. We slaan ze niet op.',
        ],
      },
      {
        heading: 'WOZ-historie',
        paragraphs: [
          'De postcode en het huisnummer die je invult, vraagt onze server op bij PDOK en het WOZ-waardeloket ' +
            '(Kadaster). Jouw IP-adres gaat niet naar hen. Het resultaat bewaren we maximaal 24 uur in het ' +
            'geheugen van de server, zodat dezelfde vraag niet steeds opnieuw wordt gesteld. Het is niet aan jou gekoppeld.',
        ],
      },
      {
        heading: 'Vraag het Dasha',
        paragraphs: [
          'Je vragen en de cijfers op de pagina gaan naar Anthropic (Claude) om een antwoord te maken. Wij slaan ' +
            'gesprekken niet op; Anthropic verwerkt ze volgens zijn eigen voorwaarden (anthropic.com/legal/privacy). ' +
            'Deel geen namen, adressen of andere persoonsgegevens in de chat.',
        ],
      },
      {
        heading: 'Bescherming tegen misbruik',
        paragraphs: [
          'Om misbruik te beperken tellen we hoeveel vragen per bezoeker binnenkomen. Daarvoor gebruiken we een ' +
            'onomkeerbaar versleutelde (gehashte) versie van je IP-adres. Die staat alleen in het geheugen van de ' +
            'server en is na een dag weg. Zelf houden we geen logbestanden met IP-adressen bij.',
        ],
      },
      {
        heading: 'Hosting',
        paragraphs: [
          'De site draait bij Vercel (Vercel Inc.); de rekenserver staat in Frankfurt. Zoals elke ' +
            'hostingpartij houdt Vercel kort technische gegevens van verzoeken bij, zoals je IP-adres, ' +
            'om de dienst te laten werken en te beveiligen (vercel.com/legal/privacy-policy).',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Vragen over privacy? Mail naar ro.project2020@gmail.com. Je kunt ook een klacht indienen bij de ' +
            'Autoriteit Persoonsgegevens.',
          'Laatst bijgewerkt: december 2026.',
        ],
      },
    ],
  },
};
