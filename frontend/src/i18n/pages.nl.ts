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
    intro:
      'Bereken wat je hypotheek je echt per maand kost: bruto, en netto na de hypotheekrenteaftrek. ' +
      'Vergelijk annuïteit en lineair, zie wat extra aflossen oplevert en wat je overhoudt als je verkoopt.',
    sections: [
      {
        heading: 'Hoe rekent deze calculator?',
        paragraphs: [
          'De bruto maandlast is rente plus aflossing. Bij annuïteit is dat elke maand hetzelfde bedrag, ' +
            'bij lineair los je elke maand hetzelfde bedrag af en daalt de maandlast.',
          'Netto trek je de belastingteruggave eraf: (rente − eigenwoningforfait) × aftrektarief. In 2026 is ' +
            'het aftrektarief maximaal 37,56% en het eigenwoningforfait 0,35% van de WOZ-waarde. Hypotheekrente ' +
            'is maximaal 30 jaar aftrekbaar.',
        ],
      },
      {
        heading: 'Wat zit er niet in?',
        paragraphs: [
          'Verzekeringen, erfpacht, onderhoud en de kosten van je adviseur zitten niet in de maandlast. De ' +
            'uitkomst is een schatting en geen financieel advies.',
        ],
      },
    ],
    faq: [
      {
        question: 'Wat is het verschil tussen bruto en netto maandlast?',
        answer:
          'Bruto is wat je aan de bank betaalt. Netto is dat bedrag min de belasting die je terugkrijgt via de ' +
          'hypotheekrenteaftrek. Bij €420.000 tegen 4,1% (annuïteit) is dat €2.029 bruto en ongeveer €1.540 netto in maand 1.',
      },
      {
        question: 'Hoe lang heb je recht op hypotheekrenteaftrek?',
        answer: 'Maximaal 30 jaar (360 maanden) voor dezelfde eigenwoningschuld.',
      },
      {
        question: 'Waar komen de hypotheekrentes vandaan?',
        answer:
          'De rentes van tientallen geldverstrekkers komen dagelijks van De Hypotheker. Met één klik gebruik je ' +
          'een rente in de calculator.',
      },
    ],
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
        heading: 'Zo reken je het uit',
        paragraphs: [
          'Teruggave per maand = (rente − eigenwoningforfait ÷ 12) × aftrektarief. In 2026 is het aftrektarief ' +
            'maximaal 37,56% en het eigenwoningforfait 0,35% van de WOZ-waarde.',
          'Voorbeeld: rente in maand 1 = €420.000 × 4,1% ÷ 12 = €1.435. Forfait = €450.000 × 0,35% ÷ 12 = €131. ' +
            'Teruggave = (€1.435 − €131) × 37,56% ≈ €490. Netto = €2.029 − €490 = €1.540.',
        ],
      },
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
