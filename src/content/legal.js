const U = '2026-12-21';

export const legalPages = [
  {
    path: '/vilkar/', crumb: 'Vilkår', updated: U,
    title: 'Vilkår og bestilling hos IPTV Norge 4K',
    meta: 'Vilkår for IPTV Norge 4K: hva abonnementet er, hvordan prøven og bestillingen fungerer, hva du kan bruke tilgangen til og hvordan vi svarer. Les før kjøp.',
    h1: 'Vilkår for IPTV Norge 4K',
    lead: 'Disse vilkårene forklarer hva du får når du bestiller et abonnement hos IPTV Norge 4K, og hva vi forventer av deg. Spør oss på WhatsApp hvis noe er uklart.',
    blocks: [
      ['h2', 'Tjenesten'],
      ['p', 'IPTV Norge 4K selger tilgang til en kanalliste med kanaler, filmer og serier, som du bruker i en app på dine egne enheter. Antall samtidige skjermer og perioden står i bestillingen din. Prisene står på [prissiden](/pricing/).'],
      ['h2', 'Prøve og bestilling'],
      ['p', 'Du ber om en gratis prøve på WhatsApp. Bestilling skjer i en samtale på WhatsApp, der vi avtaler periode, antall skjermer og betaling.'],
      ['h2', 'Bruk'],
      ['ul', [
        'Tilgangen er til din husstand og ditt antall skjermer.',
        'Du deler ikke innloggingen med andre utenfor husstanden.',
        'Du bruker tilgangen i tråd med norsk rett.',
      ]],
      ['h2', 'Hjelp og refusjon'],
      ['p', 'Vi hjelper deg på WhatsApp hele døgnet. Refusjon ved tekniske problemer som ikke blir løst, står under [refusjon](/refusjon/).'],
      ['h2', 'Endringer'],
      ['p', 'Kanallisten og innholdet kan endre seg over tid. Vi lover ikke at en bestemt sending ligger i listen på en bestemt dato, og kanalene eies av andre. Test det du bryr deg om i den gratis prøven.'],
    ],
  },
  {
    path: '/personvern/', crumb: 'Personvern', updated: U,
    title: 'Personvern og data hos IPTV Norge 4K',
    meta: 'Personvern hos IPTV Norge 4K: hva vi lagrer når du skriver til oss på WhatsApp, hva nettsiden ikke bruker, og hvordan du ber oss slette opplysningene dine.',
    h1: 'Personvern hos IPTV Norge 4K',
    lead: 'Her står hva vi gjør med opplysningene dine. Kort sagt: nettsiden samler ikke inn data om deg, og det vi vet om deg, er det du selv skriver til oss.',
    blocks: [
      ['h2', 'Nettsiden'],
      ['p', 'Nettsiden bruker ingen analyse- eller sporingsverktøy og setter ingen sporingsinformasjonskapsler. Knappene til WhatsApp åpner en ferdig skrevet melding, og ingenting sendes før du selv trykker send.'],
      ['h2', 'Det du skriver til oss'],
      ['p', 'Når du skriver på WhatsApp, ser vi telefonnummeret ditt og meldingene dine. Vi bruker dem til å svare deg, sette opp prøven og levere abonnementet. WhatsApp er en tjeneste fra Meta, og deres vilkår gjelder for selve meldingstjenesten.'],
      ['h2', 'Innsyn og sletting'],
      ['p', 'Du kan be oss om å slette samtalen og opplysningene dine. Skriv til oss på [WhatsApp](wa:general), så gjør vi det.'],
    ],
  },
  {
    path: '/refusjon/', crumb: 'Refusjon', updated: U,
    title: 'Refusjon: 5 dager hos IPTV Norge 4K',
    meta: 'Refusjon hos IPTV Norge 4K: du kan be om pengene tilbake innen 5 dager hvis et teknisk problem ikke blir løst. Se hva som dekkes og hvordan du ber om det.',
    h1: 'Refusjon: 5 dager når et teknisk problem ikke blir løst',
    lead: 'Får vi ikke løst et teknisk problem med abonnementet ditt, kan du be om pengene tilbake innen 5 dager. Her står hva det betyr i praksis.',
    blocks: [
      ['h2', 'Hva refusjonen dekker'],
      ['p', 'Refusjonen gjelder tekniske problemer vi ikke får løst etter at du har meldt fra, for eksempel at en kanal du kjøpte for ikke fungerer på enheten din, selv etter at vi har hjulpet deg med oppsettet.'],
      ['h2', 'Hva den ikke dekker'],
      ['ul', [
        'At du har ombestemt deg uten at det er et teknisk problem. Bruk den gratis prøven for å avgjøre det før du betaler.',
        'Problemer som skyldes hjemmenettet ditt og som vi har bedt deg undersøke, hvis det ikke lar seg løse hos deg.',
        'Sendinger som ikke står i en sportsoversikt hos oss. Vi lover ikke sendinger vi ikke har omtalt.',
      ]],
      ['h2', 'Slik ber du om refusjon'],
      ['steps', [
        ['Meld fra på WhatsApp', 'Skriv hva som ikke fungerer og hvilken enhet du bruker, innen 5 dager etter at du fikk tilgangen.'],
        ['La oss prøve å løse det', 'Vi går gjennom oppsettet sammen med deg.'],
        ['Får vi det ikke til', 'Da avtaler vi refusjonen i samme samtale.'],
      ]],
      ['p', 'Les også [vilkårene](/vilkar/) og [spørsmål og svar](/faq/).'],
    ],
  },
];
