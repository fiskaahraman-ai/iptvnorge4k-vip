// Sportsdata. Kun fakta fra research-notes/iptvnorge4k-vip.md (kilde og dato der). Ikke bekreftede fakta er utelatt.
export const SRC = {
  tv2winter: { label: 'TV 2: Slik blir vinteren på TV 2 (pressemelding via NTB, 21. oktober 2026)', url: 'https://kommunikasjon.ntb.no/pressemelding/19113452/slik-blir-vinteren-pa-tv-2-tidenes-satsing' },
  tv2falun: { label: 'TV 2 og NRK: Mer VM-fest (pressemelding via NTB, 23. september 2026)', url: 'https://kommunikasjon.ntb.no/pressemelding/19077426/mer-vm-fest-pa-tv-2-og-nrk' },
  viaplayTv2: { label: 'Viaplay sikrer vintersport og håndball, TV 2 med på laget (pressemelding via NTB, 8. januar 2025)', url: 'https://kommunikasjon.ntb.no/pressemelding/18377092/viaplay-sikrer-rettighetene-til-a-vise-vintersport-til-2030-og-handball-til-2031-og-far-tv-2-med-pa-laget' },
  pl: { label: 'Premier League: Broadcast deals for 2025-2028 (13. mai 2025)', url: 'https://www.premierleague.com/en/news/3703577/premier-league-broadcast-deals-for-2025-2028' },
  viaplayNo: { label: 'Viaplay.no, pakker og priser (lest 21. desember 2026)', url: 'https://viaplay.no/' },
  uefa: { label: 'UEFA: Where to watch the Champions League, TV broadcast partners (9. desember 2026)', url: 'https://www.uefa.com/uefachampionsleague/news/0253-0d82037aaedd-f371c464f919-1000--where-to-watch-the-champions-league-tv-broadcast-partners-streams/' },
  tv2play: { label: 'TV 2 Play, sportsoversikt (lest 21. desember 2026)', url: 'https://play.tv2.no/' },
  nff: { label: 'NFF: Enighet om ny medieavtale (20. april 2026)', url: 'https://kommunikasjon.ntb.no/pressemelding/18869358/enighet-om-ny-medieavtale' },
  f1viaplay: { label: 'Viaplay Group: Formel 1-rettigheter i Norden til og med 2029 (30. april 2024)', url: 'https://www.viaplaygroup.com/en/newsroom/press-releases/viaplay-group-secures-formula-1-rights-netherlands-and-all-nordic-countries' },
  f1cal: { label: 'Formula 1: kalenderen for 2027-sesongen', url: 'https://www.formula1.com/en/latest/article/formula-1-reveals-calendar-for-2027-season-with-10-sprint-events.5J8ePLyjRuMyWEIDNUKgY4' },
  handball: { label: 'IHF: håndball-VM for menn 2027 i Tyskland', url: 'https://www.ihf.info/competitions/men/308/30th-ihf-mens-handball-world-championship-/263667/news/282223' },
};

// dates: [dato, hva, kanal/sender]
export const sports = [
  {
    id: 'eliteserien', name: 'Eliteserien', href: '/sport-pa-tv/eliteserien/',
    holder: 'TV 2', where: 'TV 2 Direkte og TV 2 Sport-kanalene, strømmet på TV 2 Play',
    group: 'TV 2 Direkte og TV 2 Sport', groupHref: '/channels/tv-2-sport/',
    dates: [['2027', 'Startdatoen for 2027-sesongen har vi ikke bekreftet, derfor oppgir vi ingen dato.', 'TV 2']],
  },
  {
    id: 'premier-league', name: 'Premier League', href: '/sport-pa-tv/premier-league/',
    holder: 'Viaplay', where: 'V Sport-kanalene og Viaplay-appen (Premium og Premium Pluss)',
    group: 'V Sport', groupHref: '/channels/v-sport-kanaler/',
    dates: [['Til og med 2027/28', 'Viaplay har rettighetene i Norge for sesongene 2025/26 til 2027/28.', 'Viaplay']],
  },
  {
    id: 'champions-league', name: 'Champions League', href: '/sport-pa-tv/champions-league/',
    holder: 'TV 2', where: 'TV 2-kanalene og TV 2 Play (UEFA oppgir TV 2 for 2026/27)',
    group: 'TV 2 Direkte og TV 2 Sport', groupHref: '/channels/tv-2-sport/',
    dates: [['2026/27', 'UEFA oppgir TV 2 som sender i Norge denne sesongen.', 'TV 2']],
  },
  {
    id: 'skiskyting', name: 'Skiskyting', href: '/sport-pa-tv/skiskyting/',
    holder: 'NRK og TV 2', where: 'NRK1 og NRK TV, eller TV 2 Direkte og TV 2 Play, avhengig av uke',
    group: 'NRK og TV 2', groupHref: '/channels/nrk-kanaler/',
    dates: [
      ['28. des. til 3. jan.', 'Verdenscup fra Pokljuka', 'NRK'],
      ['4. til 10. jan.', 'Verdenscup fra Ruhpolding', 'TV 2'],
      ['8. til 14. feb.', 'VM i Otepää, første halvdel', 'NRK'],
      ['15. til 21. feb.', 'VM i Otepää, andre halvdel', 'TV 2'],
      ['15. til 21. mars', 'Verdenscup i Oslo', 'TV 2'],
    ],
  },
  {
    id: 'langrenn', name: 'Langrenn', href: '/sport-pa-tv/langrenn/',
    holder: 'TV 2, NRK og Viaplay', where: 'TV 2 Direkte, NRK1 eller Viaplay, avhengig av uke',
    group: 'TV 2 Direkte og TV 2 Sport', groupHref: '/channels/tv-2-sport/',
    dates: [
      ['28. des. til 3. jan.', 'Tour de Ski', 'Viaplay'],
      ['4. til 10. jan.', 'Tour de Ski, avslutningen', 'TV 2'],
      ['25. til 31. jan.', 'Verdenscup i Toblach', 'TV 2'],
      ['24. feb. til 7. mars', 'Ski-VM i Falun, i sin helhet', 'TV 2'],
      ['15. til 21. mars', 'Verdenscup i Drammen', 'NRK'],
    ],
  },
  {
    id: 'skihopp', name: 'Skihopp', href: '/sport-pa-tv/skihopp/',
    holder: 'TV 2, NRK og Viaplay', where: 'TV 2 Direkte, NRK1 eller Viaplay, avhengig av uke',
    group: 'TV 2 Direkte og TV 2 Sport', groupHref: '/channels/tv-2-sport/',
    dates: [
      ['14. til 21. des.', 'Verdenscup i Engelberg', 'TV 2'],
      ['28. des. til 3. jan.', 'Hoppuka', 'Viaplay'],
      ['4. til 10. jan.', 'Hoppuka, avslutningen', 'TV 2'],
      ['25. til 31. jan.', 'Verdenscup i Willingen', 'TV 2'],
      ['15. til 21. feb.', 'Vikersund (NRK) og Villach (Viaplay)', 'NRK og Viaplay'],
    ],
  },
  {
    id: 'handball', name: 'Håndball-VM', href: '/sport-pa-tv/handball-vm-2027/',
    holder: 'TV 2 og Viaplay', where: 'TV 2 Direkte og TV 2 Play, delt med Viaplay',
    group: 'TV 2 Direkte og TV 2 Sport', groupHref: '/channels/tv-2-sport/',
    dates: [['13. til 31. jan. 2027', 'Håndball-VM for menn i Tyskland, finalen i Köln 31. januar', 'TV 2 og Viaplay']],
  },
  {
    id: 'formel-1', name: 'Formel 1', href: '/sport-pa-tv/formel-1/',
    holder: 'Viaplay', where: 'V Sport-kanalene og Viaplay-appen',
    group: 'V Sport', groupHref: '/channels/v-sport-kanaler/',
    dates: [
      ['12. til 14. mars 2027', 'Sesongåpning i Bahrain', 'Viaplay'],
      ['19. til 21. mars 2027', 'Jeddah', 'Viaplay'],
      ['2. til 4. april 2027', 'Melbourne', 'Viaplay'],
    ],
  },
];
export const sportBy = Object.fromEntries(sports.map((s) => [s.id, s]));
