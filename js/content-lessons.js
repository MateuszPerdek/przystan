/* © 2026 Mateusz Perdek, Terapia Perdek. Wszelkie prawa zastrzeżone. Kopiowanie i rozpowszechnianie bez pisemnej zgody autora zabronione. */
/* Przystań – treści edukacyjne dla osób LGBTQ+ (ścieżka wiedzy w modułach)
   Każda lekcja: id, etap, tytul, min (czas czytania), opis, html, cwiczenia (powiązane ćwiczenia). */

const ETAPY = [
  { id: 1, tytul: "Podstawy", opis: "Terapia afirmatywna, stres mniejszościowy, potrzeby i emocje. Od czego zaczynamy." },
  { id: 2, tytul: "Wstyd i dorastanie", opis: "Skąd bierze się wstyd, jak działa ukrywanie się, wrażliwość na odrzucenie i wewnętrzny Krytyk." },
  { id: 3, tytul: "Samotność", opis: "Czym jest samotność, dlaczego się utrwala, jak wpływa na zdrowie i jak łagodnie wracać do ludzi." },
  { id: 4, tytul: "Seks i bliskość", opis: "Seks jako antidotum na samotność i wstyd, aplikacje, chemsex i seksualność zgodna z wartościami." },
  { id: 5, tytul: "Narzędzia terapii schematów", opis: "Schematy, tryby, Zdrowy Dorosły, dystans do myśli i życzliwość wobec siebie." },
  { id: 6, tytul: "Związki i pary", opis: "Różne modele związków, umowy, zazdrość i praca z cyklem kłótni.", dodatkowy: true },
  { id: 7, tytul: "Słowniczek", opis: "Najważniejsze pojęcia w jednym miejscu.", dodatkowy: true }
];

const SVG = {
  potrzeby: `<svg viewBox="0 0 340 250" role="img" aria-label="Mapa potrzeb emocjonalnych">
    <circle cx="170" cy="125" r="46" class="f-zd"/>
    <text x="170" y="118" class="t-w b" text-anchor="middle">Poczucie</text>
    <text x="170" y="134" class="t-w b" text-anchor="middle">wartości</text>
    <rect x="8" y="10" width="130" height="62" rx="12" class="f-dz"/>
    <text x="73" y="36" class="t-w b" text-anchor="middle">Więź</text>
    <text x="73" y="54" class="t-w s" text-anchor="middle">i bezpieczeństwo</text>
    <rect x="202" y="10" width="130" height="62" rx="12" class="f-em"/>
    <text x="267" y="36" class="t-w b" text-anchor="middle">Samostanowienie</text>
    <text x="267" y="54" class="t-w s" text-anchor="middle">i autonomia</text>
    <rect x="8" y="178" width="130" height="62" rx="12" class="f-rs"/>
    <text x="73" y="204" class="t-w b" text-anchor="middle">Spontaniczność</text>
    <text x="73" y="222" class="t-w s" text-anchor="middle">i zabawa</text>
    <rect x="202" y="178" width="130" height="62" rx="12" class="f-kr"/>
    <text x="267" y="204" class="t-w b" text-anchor="middle">Realne granice</text>
    <text x="267" y="222" class="t-w s" text-anchor="middle">i samokontrola</text>
    <path d="M138 60 L132 95 M202 60 L208 95 M138 190 L132 155 M202 190 L208 155" class="ln"/>
  </svg>`,
  sciezka: `<svg viewBox="0 0 340 300" role="img" aria-label="Od niezaspokojonej potrzeby do schematu">
    <g class="steps">
      <rect x="20" y="6" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="31" text-anchor="middle" class="b">1. Potrzeba dziecka (np. bliskość)</text>
      <rect x="20" y="64" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="89" text-anchor="middle">2. Brak: potrzeba często pozostaje bez odpowiedzi</text>
      <rect x="20" y="122" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="147" text-anchor="middle">3. Ból: smutek, lęk, wstyd, złość</text>
      <rect x="20" y="180" width="300" height="40" rx="10" class="f-soft"/><text x="170" y="205" text-anchor="middle">4. Wniosek: „Nikt nie będzie przy mnie”</text>
      <rect x="20" y="238" width="300" height="52" rx="10" class="f-dz"/><text x="170" y="260" text-anchor="middle" class="t-w b">5. Schemat</text><text x="170" y="278" text-anchor="middle" class="t-w s">uruchamia się dziś w podobnych sytuacjach</text>
    </g>
    <path d="M170 46v16M170 104v16M170 162v16M170 220v16" class="ln arr"/>
  </svg>`,
  tryby: `<svg viewBox="0 0 340 260" role="img" aria-label="Mapa trybów">
    <rect x="95" y="95" width="150" height="70" rx="14" class="f-zd"/>
    <text x="170" y="126" text-anchor="middle" class="t-w b">Zdrowy Dorosły</text>
    <text x="170" y="144" text-anchor="middle" class="t-w s">zauważa, rozumie, wybiera</text>
    <rect x="6" y="8" width="150" height="66" rx="12" class="f-dz"/>
    <text x="81" y="36" text-anchor="middle" class="t-w b">Tryby dziecięce</text>
    <text x="81" y="54" text-anchor="middle" class="t-w s">emocje i potrzeby</text>
    <rect x="184" y="8" width="150" height="66" rx="12" class="f-kr"/>
    <text x="259" y="36" text-anchor="middle" class="t-w b">Krytyk</text>
    <text x="259" y="54" text-anchor="middle" class="t-w s">surowy głos w głowie</text>
    <rect x="6" y="186" width="150" height="66" rx="12" class="f-rs"/>
    <text x="81" y="214" text-anchor="middle" class="t-w b">Tryby radzenia</text>
    <text x="81" y="232" text-anchor="middle" class="t-w s">sobie (ochrona)</text>
    <rect x="184" y="186" width="150" height="66" rx="12" class="f-em"/>
    <text x="259" y="214" text-anchor="middle" class="t-w b">Szczęśliwe Dziecko</text>
    <text x="259" y="232" text-anchor="middle" class="t-w s">radość, ciekawość</text>
    <path d="M120 74 L140 95 M220 74 L200 95 M120 186 L140 165 M220 186 L200 165" class="ln"/>
  </svg>`,
  kolo: `<svg viewBox="0 0 340 330" role="img" aria-label="Błędne koło trybów">
    <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-ink"/></marker></defs>
    <path d="M170 52 A118 118 0 0 1 282 140" class="ln" marker-end="url(#ar)"/>
    <path d="M282 196 A118 118 0 0 1 200 280" class="ln" marker-end="url(#ar)"/>
    <path d="M140 280 A118 118 0 0 1 58 196" class="ln" marker-end="url(#ar)"/>
    <path d="M58 140 A118 118 0 0 1 150 52" class="ln" marker-end="url(#ar)"/>
    <rect x="105" y="10" width="130" height="44" rx="10" class="f-soft"/><text x="170" y="37" text-anchor="middle" class="b">1. Wyzwalacz</text>
    <rect x="232" y="142" width="104" height="52" rx="10" class="f-kr"/><text x="284" y="164" text-anchor="middle" class="t-w b">2. Krytyk</text><text x="284" y="181" text-anchor="middle" class="t-w s">i schemat</text>
    <rect x="110" y="276" width="120" height="48" rx="10" class="f-dz"/><text x="170" y="297" text-anchor="middle" class="t-w b">3. Dziecko</text><text x="170" y="313" text-anchor="middle" class="t-w s">ból, lęk, wstyd</text>
    <rect x="4" y="142" width="108" height="52" rx="10" class="f-rs"/><text x="58" y="164" text-anchor="middle" class="t-w b">4. Ochrona</text><text x="58" y="181" text-anchor="middle" class="t-w s">ulga na chwilę</text>
    <circle cx="170" cy="168" r="48" class="f-zd"/><text x="170" y="162" text-anchor="middle" class="t-w b">Zdrowy</text><text x="170" y="180" text-anchor="middle" class="t-w b">Dorosły</text>
  </svg>`,
  stop: `<svg viewBox="0 0 340 205" role="img" aria-label="Bodziec, przestrzeń wolności, reakcja">
    <rect x="2" y="70" width="78" height="56" rx="10" class="f-soft"/><text x="41" y="96" text-anchor="middle" class="b">Bodziec</text><text x="41" y="113" text-anchor="middle" class="s">co się dzieje</text>
    <rect x="260" y="70" width="78" height="56" rx="10" class="f-soft"/><text x="299" y="96" text-anchor="middle" class="b">Reakcja</text><text x="299" y="113" text-anchor="middle" class="s">wybrana</text>
    <rect x="92" y="14" width="156" height="160" rx="14" class="f-zd"/>
    <text x="170" y="38" text-anchor="middle" class="t-w b">Przestrzeń wolności</text>
    <text x="104" y="66" class="t-w s">S – zatrzymaj się</text>
    <text x="104" y="90" class="t-w s">T – krok w tył</text>
    <text x="104" y="114" class="t-w s">O – obserwuj, tu i teraz:</text>
    <text x="118" y="130" class="t-w s">dotknij, nazwij</text>
    <text x="104" y="156" class="t-w s">P – działaj uważnie</text>
    <path d="M80 98h10M248 98h10" class="ln"/>
    <path d="M41 126 V184 H299 V128" class="ln dash"/>
    <text x="170" y="200" text-anchor="middle" class="s mute">automatyzm: reakcja bez przerwy</text>
  </svg>`,

  okno: `<svg viewBox="0 0 340 220" role="img" aria-label="Okno tolerancji">
    <rect x="10" y="8" width="320" height="58" rx="10" class="f-kr"/>
    <text x="170" y="32" text-anchor="middle" class="t-w b">Za dużo: nadpobudzenie</text>
    <text x="170" y="51" text-anchor="middle" class="t-w s">panika, złość, gonitwa myśli, „zalanie”</text>
    <rect x="10" y="80" width="320" height="58" rx="10" class="f-zd"/>
    <text x="170" y="104" text-anchor="middle" class="t-w b">Okno tolerancji</text>
    <text x="170" y="123" text-anchor="middle" class="t-w s">czuję, myślę i mogę wybierać</text>
    <rect x="10" y="152" width="320" height="58" rx="10" class="f-dz"/>
    <text x="170" y="176" text-anchor="middle" class="t-w b">Za mało: niedopobudzenie</text>
    <text x="170" y="195" text-anchor="middle" class="t-w s">odrętwienie, pustka, „odcięcie”</text>
  </svg>`,
  gora: `<svg viewBox="0 0 340 250" role="img" aria-label="Góra lodowa emocji">
    <rect x="0" y="92" width="340" height="158" class="f-water"/>
    <path d="M130 92 L170 20 L210 92 Z" class="f-ice"/>
    <path d="M130 92 L36 238 L304 238 L210 92 Z" class="f-ice2"/>
    <text x="170" y="80" text-anchor="middle" class="b">Złość</text>
    <text x="8" y="34" class="s">Widać na zewnątrz:</text>
    <text x="8" y="50" class="s">krzyk, sarkazm,</text>
    <text x="8" y="66" class="s">wycofanie</text>
    <text x="170" y="138" text-anchor="middle" class="b">Smutek, lęk, wstyd</text>
    <text x="170" y="166" text-anchor="middle" class="s">Pod powierzchnią:</text>
    <text x="170" y="182" text-anchor="middle" class="s">Wrażliwe Dziecko</text>
    <text x="170" y="216" text-anchor="middle" class="b">Potrzeba: bliskość, szacunek</text>
  </svg>`
};
SVG.stres = `<svg viewBox="0 0 340 290" role="img" aria-label="Model stresu mniejszościowego">
    <rect x="10" y="8" width="320" height="64" rx="12" class="f-kr"/>
    <text x="170" y="32" text-anchor="middle" class="t-w b">Stresory zewnętrzne</text>
    <text x="170" y="50" text-anchor="middle" class="t-w s">odrzucenie, przemoc, żarty,</text>
    <text x="170" y="64" text-anchor="middle" class="t-w s">brak praw, mikroagresje</text>
    <rect x="10" y="98" width="320" height="80" rx="12" class="f-rs"/>
    <text x="170" y="122" text-anchor="middle" class="t-w b">Stresory wewnętrzne</text>
    <text x="170" y="140" text-anchor="middle" class="t-w s">oczekiwanie odrzucenia, czujność,</text>
    <text x="170" y="155" text-anchor="middle" class="t-w s">ukrywanie się, wstyd,</text>
    <text x="170" y="170" text-anchor="middle" class="t-w s">uwewnętrzniona stygmatyzacja</text>
    <rect x="10" y="206" width="152" height="76" rx="12" class="f-em"/>
    <text x="86" y="232" text-anchor="middle" class="t-w b">Koszty</text>
    <text x="86" y="250" text-anchor="middle" class="t-w s">lęk, depresja,</text>
    <text x="86" y="265" text-anchor="middle" class="t-w s">samotność</text>
    <rect x="178" y="206" width="152" height="76" rx="12" class="f-zd"/>
    <text x="254" y="232" text-anchor="middle" class="t-w b">Zasoby</text>
    <text x="254" y="250" text-anchor="middle" class="t-w s">więzi, społeczność,</text>
    <text x="254" y="265" text-anchor="middle" class="t-w s">życzliwość wobec siebie</text>
    <path d="M170 72v24M86 178v26M254 204v-26" class="ln"/>
  </svg>`;
SVG.kolo = `<svg viewBox="0 0 340 330" role="img" aria-label="Błędne koło samotności">
    <rect x="90" y="6" width="160" height="56" rx="12" class="f-dz"/>
    <text x="170" y="29" text-anchor="middle" class="t-w b">Samotność</text>
    <text x="170" y="47" text-anchor="middle" class="t-w s">„brakuje mi ludzi”</text>
    <rect x="186" y="100" width="150" height="70" rx="12" class="f-kr"/>
    <text x="261" y="124" text-anchor="middle" class="t-w b">Czujność</text>
    <text x="261" y="142" text-anchor="middle" class="t-w s">widzę więcej</text>
    <text x="261" y="157" text-anchor="middle" class="t-w s">odrzucenia i krytyki</text>
    <rect x="186" y="214" width="150" height="70" rx="12" class="f-rs"/>
    <text x="261" y="238" text-anchor="middle" class="t-w b">Ochrona</text>
    <text x="261" y="256" text-anchor="middle" class="t-w s">wycofuję się,</text>
    <text x="261" y="271" text-anchor="middle" class="t-w s">jestem ostrożny(-a)</text>
    <rect x="4" y="214" width="150" height="70" rx="12" class="f-em"/>
    <text x="79" y="238" text-anchor="middle" class="t-w b">Reakcja innych</text>
    <text x="79" y="256" text-anchor="middle" class="t-w s">mniej zaproszeń,</text>
    <text x="79" y="271" text-anchor="middle" class="t-w s">krótsze rozmowy</text>
    <rect x="4" y="100" width="150" height="70" rx="12" class="f-ink"/>
    <text x="79" y="124" text-anchor="middle" class="t-w b">„Potwierdzenie”</text>
    <text x="79" y="142" text-anchor="middle" class="t-w s">„wiedziałem(-am),</text>
    <text x="79" y="157" text-anchor="middle" class="t-w s">że nikt mnie nie chce”</text>
    <path d="M250 40 Q290 52 280 98 M261 170v42 M184 249h-28 M79 212v-40 M60 98 Q50 52 88 40" class="ln"/>
    <text x="170" y="318" text-anchor="middle" class="mute s">Koło można przerwać w każdym miejscu.</text>
  </svg>`;
SVG.kregi = `<svg viewBox="0 0 340 250" role="img" aria-label="Kręgi bliskości">
    <circle cx="170" cy="125" r="118" class="f-soft"/>
    <circle cx="170" cy="125" r="82" style="fill:var(--dzbg);stroke:var(--line)"/>
    <circle cx="170" cy="125" r="44" class="f-zd"/>
    <text x="170" y="121" text-anchor="middle" class="t-w b">Bliscy</text>
    <text x="170" y="137" text-anchor="middle" class="t-w s">1–5 osób</text>
    <text x="170" y="64" text-anchor="middle" class="b">Przyjaciele i rodzina z wyboru</text>
    <text x="170" y="80" text-anchor="middle" class="s mute">ok. 10–15 osób</text>
    <text x="170" y="26" text-anchor="middle" class="b">Znajomi, grupy, sąsiedzi</text>
    <text x="170" y="228" text-anchor="middle" class="s mute">Każdy krąg daje coś innego.</text>
  </svg>`;
SVG.etapy = `<svg viewBox="0 0 340 250" role="img" aria-label="Trzy etapy według Alana Downsa">
    <rect x="4" y="10" width="106" height="178" rx="12" class="f-kr"/>
    <text x="57" y="38" text-anchor="middle" class="t-w b">1</text>
    <text x="57" y="62" text-anchor="middle" class="t-w b s">Przytłoczenie</text>
    <text x="57" y="78" text-anchor="middle" class="t-w b s">wstydem</text>
    <text x="57" y="110" text-anchor="middle" class="t-w s">ukrywanie się,</text>
    <text x="57" y="126" text-anchor="middle" class="t-w s">„coś ze mną</text>
    <text x="57" y="142" text-anchor="middle" class="t-w s">nie tak”</text>
    <rect x="117" y="10" width="106" height="178" rx="12" class="f-rs"/>
    <text x="170" y="38" text-anchor="middle" class="t-w b">2</text>
    <text x="170" y="62" text-anchor="middle" class="t-w b s">Rekompen-</text>
    <text x="170" y="78" text-anchor="middle" class="t-w b s">sata wstydu</text>
    <text x="170" y="110" text-anchor="middle" class="t-w s">sukces, wygląd,</text>
    <text x="170" y="126" text-anchor="middle" class="t-w s">podziw, seks,</text>
    <text x="170" y="142" text-anchor="middle" class="t-w s">perfekcja</text>
    <rect x="230" y="10" width="106" height="178" rx="12" class="f-zd"/>
    <text x="283" y="38" text-anchor="middle" class="t-w b">3</text>
    <text x="283" y="62" text-anchor="middle" class="t-w b s">Budowanie</text>
    <text x="283" y="78" text-anchor="middle" class="t-w b s">autentyczności</text>
    <text x="283" y="110" text-anchor="middle" class="t-w s">życie według</text>
    <text x="283" y="126" text-anchor="middle" class="t-w s">własnych</text>
    <text x="283" y="142" text-anchor="middle" class="t-w s">wartości</text>
    <text x="170" y="214" text-anchor="middle" class="s mute">Etapy nie są sztywne: można w nich krążyć</text>
    <text x="170" y="231" text-anchor="middle" class="s mute">i wracać do wcześniejszych w trudnych chwilach.</text>
  </svg>`;
SVG.fala = `<svg viewBox="0 0 340 190" role="img" aria-label="Fala impulsu">
    <path d="M10 160 C60 160 80 40 140 30 C200 20 220 140 330 150" style="fill:none;stroke:var(--dz);stroke-width:3"/>
    <line x1="10" y1="165" x2="330" y2="165" class="ln"/>
    <text x="40" y="185" class="s mute">wyzwalacz</text>
    <text x="125" y="20" class="b">szczyt</text>
    <text x="270" y="185" class="s mute">opada</text>
    <text x="190" y="80" class="s">Impuls rośnie, osiąga szczyt</text>
    <text x="190" y="96" class="s">i opada, jeśli go nie „karmisz”.</text>
  </svg>`;

const LEKCJE = [
/* ───────────── MODUŁ 1 · PODSTAWY ───────────── */
{ id: "a1-1", etap: 1, min: 5, tytul: "Terapia afirmatywna: od czego zaczynamy",
  opis: "Co znaczy, że terapia jest afirmatywna, z czego korzysta i jak używać tej aplikacji.",
  cwiczenia: ["cele", "pauza"],
  html: `
<p>Ta aplikacja powstała dla osób LGBTQ+ w terapii: gejów, lesbijek, osób biseksualnych, transpłciowych, niebinarnych, aseksualnych i wszystkich, którzy szukają dla siebie innego słowa. Pomaga między sesjami: daje wiedzę, ćwiczenia i miejsce na notatki.</p>
<h3>Co znaczy „afirmatywna”?</h3>
<p>Terapia afirmatywna wychodzi z prostego założenia: <b>orientacja seksualna i tożsamość płciowa nie są problemem do leczenia</b>. Są częścią tego, kim jesteś. Trudność leży gdzie indziej: w tym, co zrobiły z Tobą lata odrzucenia, ukrywania się, żartów, ciszy w domu, przemocy albo po prostu braku kogoś, kto powiedziałby „jesteś w porządku”.</p>
<div class="note"><b>W tej terapii nie musisz niczego tłumaczyć ani bronić.</b> Nie musisz udowadniać, że Twoje życie, związek czy seksualność „są normalne”. Możemy od razu zająć się tym, co boli.</div>
<h3>Na czym się opieramy?</h3>
<ul>
<li><b>Model stresu mniejszościowego.</b> Wyjaśnia, dlaczego osoby LGBTQ+ częściej doświadczają lęku, depresji i samotności. Nie dlatego, że coś jest z nimi nie tak, ale dlatego, że żyją pod większym obciążeniem.</li>
<li><b>Terapia schematów.</b> Pomaga zrozumieć, jak dawne doświadczenia zostawiły w nas przekonania o sobie i świecie, i jak je zmieniać.</li>
<li><b>Terapia poznawczo-behawioralna i podejścia kontekstualne (ACT, FAP).</b> Dają konkretne umiejętności: dystans do myśli, działanie zgodne z wartościami, odwagę w bliskości.</li>
<li><b>Badania nad samotnością i więziami społecznymi.</b> Samotność to jeden z najczęstszych powodów, dla których osoby LGBTQ+ przychodzą na terapię, choć rzadko mówią o niej wprost.</li>
</ul>
<h3>Jak korzystać z aplikacji?</h3>
<ul>
<li><b>Wiedza</b> jest ułożona w moduły. Najlepiej czytać po kolei, ale możesz zacząć od tematu, który jest Ci teraz najbliższy.</li>
<li><b>Ćwiczenia</b> wypełniasz między sesjami. Wszystko zapisuje się tylko w Twoim telefonie.</li>
<li>Przed sesją przygotuj <b>raport</b> z ostatnich dni i wyślij go terapeucie, jeśli chcesz.</li>
</ul>
<div class="tip">Aplikacja ma neutralną nazwę i ikonę. Jeśli ktoś może zajrzeć do Twojego telefonu, zablokuj go kodem. Treści są Twoje i tylko Ty decydujesz, komu je pokażesz.</div>`},

{ id: "a1-2", etap: 1, min: 7, tytul: "Stres mniejszościowy",
  opis: "Dlaczego bycie osobą LGBTQ+ wiąże się z dodatkowym obciążeniem i co chroni przed jego skutkami.",
  cwiczenia: ["stres-mn", "pauza"],
  html: `
<p>Amerykański badacz Ilan Meyer zauważył, że osoby z grup mniejszościowych mierzą się z tym samym stresem co wszyscy (praca, pieniądze, choroby, rozstania), a do tego z <b>dodatkowym, stałym stresem</b> związanym z tym, kim są. Nazwał to stresem mniejszościowym. To dziś jeden z najlepiej potwierdzonych modeli w psychologii zdrowia osób LGBTQ+.</p>
<figure>${SVG.stres}<figcaption>Stres mniejszościowy ma część zewnętrzną i wewnętrzną. Obok kosztów są też zasoby, które chronią.</figcaption></figure>
<h3>Stresory zewnętrzne</h3>
<p>To zdarzenia, które naprawdę się wydarzają: wyzwiska, przemoc, odrzucenie przez rodzinę, utrata pracy, żarty przy stole, brak prawnego uznania związku. Także drobne, codzienne sygnały, czyli <b>mikroagresje</b>: pytanie „a kto u was jest kobietą?”, zdziwienie, że masz partnera, a nie partnerkę, przemilczanie Twojego życia w rozmowach rodzinnych.</p>
<h3>Stresory wewnętrzne</h3>
<p>Z czasem zewnętrzne doświadczenia „wchodzą pod skórę” i zaczynają działać od środka, nawet gdy w danej chwili nic złego się nie dzieje:</p>
<ul>
<li><b>Oczekiwanie odrzucenia.</b> Ciągłe sprawdzanie: czy tu jest bezpiecznie, czy mogę powiedzieć „mój chłopak”, czy złapać kogoś za rękę.</li>
<li><b>Ukrywanie się.</b> Pilnowanie zaimków, zmienianie tematów, prowadzenie dwóch wersji życia. To wymaga dużo energii.</li>
<li><b>Uwewnętrzniona stygmatyzacja.</b> Przejęte od otoczenia przekonania, że „takie życie jest gorsze”, „nie zasługuję na rodzinę”, „lepiej się nie wyróżniać”.</li>
</ul>
<div class="note"><b>Czujność kiedyś chroniła.</b> W szkole czy w domu, gdzie było niebezpiecznie, uważne obserwowanie innych miało sens. Problem w tym, że ten system często działa dalej także tam, gdzie zagrożenia już nie ma, i odcina od ludzi, którzy mogliby być blisko.</div>
<h3>Co chroni?</h3>
<p>Ten sam model pokazuje źródła odporności: kontakt z innymi osobami LGBTQ+, rodzinę z wyboru, bliskie relacje, w których można być sobą, poczucie przynależności do społeczności i życzliwość wobec siebie. Badania nad terapią afirmatywną (m.in. program Johna Pachankisa dla młodych gejów i biseksualnych mężczyzn) pokazują, że praca z tymi mechanizmami zmniejsza lęk i depresję.</p>
<h3>Co z tego wynika dla Ciebie?</h3>
<ul>
<li>Twoje zmęczenie, czujność czy smutek mają <b>zrozumiałe przyczyny</b>. To nie słabość charakteru.</li>
<li>Część obciążenia pochodzi z zewnątrz i nie jest Twoją winą. Część działa już w Tobie, i na tę część masz wpływ.</li>
<li>W terapii uczymy się odróżniać realne zagrożenie od dawnego alarmu.</li>
</ul>
<div class="tip">Przez tydzień zapisuj w ćwiczeniu „Dziennik stresu mniejszościowego” sytuacje, w których poczułeś(-aś) czujność albo pilnowałeś(-aś) się. Wiele osób dopiero wtedy widzi, ile energii to kosztuje.</div>`},

{ id: "l1-2", etap: 1, min: 6, tytul: "Twoje potrzeby emocjonalne",
  opis: "Cztery grupy potrzeb i poczucie wartości w ich centrum.",
  cwiczenia: ["pauza", "potrzeby-tydzien"],
  html: `
<p>Potrzeby emocjonalne są tak samo prawdziwe jak głód czy zmęczenie. Nie są kaprysem ani słabością. Kiedy są zaspokojone, czujemy spokój, ciekawość i siłę. Kiedy długo czekają, pojawia się napięcie, smutek, złość albo pustka.</p>
<figure>${SVG.potrzeby}<figcaption>Cztery grupy potrzeb. W środku poczucie własnej wartości, które rośnie, gdy pozostałe są zaspokajane.</figcaption></figure>
<h3>Więź i bezpieczeństwo</h3>
<p>Potrzeba bliskości, stabilnej obecności drugiej osoby, akceptacji, ciepła i zrozumienia. <i>Przykład:</i> chcę, żeby ktoś mnie wysłuchał, kiedy jest mi trudno.</p>
<h3>Samostanowienie i autonomia</h3>
<p>Potrzeba decydowania o sobie, wyrażania własnego zdania, rozwoju i poczucia, że sobie radzę. <i>Przykład:</i> chcę sam(a) wybrać, jak spędzę weekend.</p>
<h3>Spontaniczność i zabawa</h3>
<p>Potrzeba radości, lekkości, odpoczynku bez celu i swobodnego wyrażania emocji. <i>Przykład:</i> chcę się powygłupiać, nie myśląc o tym, czy to „produktywne”.</p>
<h3>Realne granice i samokontrola</h3>
<p>Potrzeba rozsądnych zasad, które dają oparcie, oraz umiejętności odraczania przyjemności i liczenia się z innymi. <i>Przykład:</i> chcę umieć odłożyć telefon, kiedy jestem zmęczony(-a).</p>
<h3>Poczucie wartości</h3>
<p>Przekonanie, że jestem w porządku taki(-a), jaki(-a) jestem, i zasługuję na dobro. Rośnie, gdy pozostałe potrzeby są zaspokajane, i słabnie, gdy długo są pomijane.</p>
<div class="note"><b>Ważne rozróżnienie.</b> Potrzeba to coś ogólnego (np. bliskość). Pragnienie to konkretny sposób jej zaspokojenia (np. „chcę, żeby on teraz zadzwonił”). Jedną potrzebę można zaspokoić na wiele sposobów, i to daje nam wolność.</div>
<h3>Jak rozpoznać, że potrzeba czeka?</h3>
<p>Najczęściej mówią o tym emocje: samotność i smutek wskazują na więź, złość na naruszone granice lub autonomię, nuda i pustka na brak radości, a chaos i rozbicie na brak struktury.</p>`},
{ id: "l1-3", etap: 1, min: 5, tytul: "Emocje jako sygnały",
  opis: "Co mówią nam podstawowe emocje i jak je rozpoznawać w ciele.",
  cwiczenia: ["pauza", "niechce"],
  html: `
<p>Emocje są jak lampki na desce rozdzielczej: informują, że dzieje się coś ważnego dla naszych potrzeb. Nie trzeba się ich pozbywać. Warto je zauważyć, nazwać i zrozumieć.</p>
<table class="tbl">
<tr><th>Emocja</th><th>Co może mówić</th><th>Czego może potrzebować</th></tr>
<tr><td>Lęk</td><td>„Coś mi zagraża”</td><td>bezpieczeństwa, wsparcia, informacji</td></tr>
<tr><td>Smutek</td><td>„Coś straciłem(-am) lub tego mi brak”</td><td>pocieszenia, bliskości, czasu</td></tr>
<tr><td>Złość</td><td>„Przekroczono moją granicę”, „to niesprawiedliwe”</td><td>szacunku, wpływu, ochrony granic</td></tr>
<tr><td>Wstyd</td><td>„Ze mną jest coś nie tak”</td><td>akceptacji, życzliwości</td></tr>
<tr><td>Poczucie winy</td><td>„Zrobiłem(-am) coś wbrew moim wartościom”</td><td>naprawienia, przebaczenia</td></tr>
<tr><td>Samotność</td><td>„Nikt nie jest ze mną”</td><td>więzi, kontaktu</td></tr>
<tr><td>Radość</td><td>„To jest dla mnie dobre”</td><td>więcej tego, dzielenia się</td></tr>
</table>
<h3>Emocje mieszkają w ciele</h3>
<p>Zanim nazwiemy emocję, często czujemy ją w ciele: ściśnięty żołądek, ucisk w gardle, gorąco na twarzy, ciężar w klatce piersiowej, napięte ramiona. Zatrzymanie się przy ciele to najprostsza droga do emocji.</p>
<h3>Siła emocji: skala 0–10</h3>
<p>W ćwiczeniach będziesz oceniać siłę emocji od 0 (brak) do 10 (najsilniejsza, jaką znam). Ta skala pomaga zauważyć, kiedy reakcja jest współmierna do sytuacji, a kiedy „pali się” coś starszego, z przeszłości.</p>
<div class="tip">Kiedy nie wiesz, co czujesz, zacznij od ciała: „Gdzie to czuję? Czy to bardziej ciężar, ucisk czy gorąco?”. Nazwa emocji często przychodzi później.</div>`},
{ id: "l1-5", etap: 1, min: 5, tytul: "Jak pracować z ćwiczeniami między sesjami",
  opis: "Po co są zadania domowe, jak często je robić i co, gdy się nie udaje.",
  cwiczenia: ["pauza", "mysli"],
  html: `
<p>Sesja to około godziny w tygodniu. Reszta życia dzieje się poza gabinetem. Ćwiczenia między sesjami przenoszą to, co odkrywamy razem, do codzienności, a codzienność przynoszą z powrotem na sesję.</p>
<h3>Po co to wszystko?</h3>
<ul>
<li><b>Materiał na sesję.</b> Wpisy z tygodnia pokazują, co naprawdę się dzieje, a nie tylko to, co pamiętamy w gabinecie.</li>
<li><b>Trening.</b> Rozpoznawanie trybów i reagowanie jak Zdrowy Dorosły to umiejętności. Rosną od powtarzania, jak mięśnie.</li>
<li><b>Widoczny postęp.</b> Po kilku tygodniach możesz porównać wpisy i zobaczyć zmianę.</li>
</ul>
<h3>Jak to robić?</h3>
<ul>
<li>Lepiej krótko i regularnie niż długo i rzadko. Trzy krótkie wpisy w tygodniu dają więcej niż jeden długi.</li>
<li>Pisz swoimi słowami, hasłami. Nikt nie ocenia stylu.</li>
<li>Gdy emocje są bardzo silne, najpierw zadbaj o siebie. Wpis możesz zrobić później.</li>
<li>Jeśli czegoś nie wiesz, zostaw puste. Dokończymy razem na sesji.</li>
<li>Przed sesją przygotuj raport z ostatnich 7 dni i wyślij go terapeucie.</li>
</ul>
<div class="note"><b>Krytyk lubi zadania domowe.</b> Może mówić: „Za mało wpisów”, „Robisz to źle”, „Nie ma sensu”. Zauważ go i nazwij. Niezrobione ćwiczenie też jest cenną informacją: porozmawiamy, co przeszkodziło.</div>
<div class="tip">Ustaw sobie stałą porę na ćwiczenia, np. wieczorem po kolacji, i przypomnienie w telefonie.</div>`},

/* ───────────── MODUŁ 2 · WSTYD I DORASTANIE ───────────── */
{ id: "a2-1", etap: 2, min: 6, tytul: "Wstyd, który nie jest Twój",
  opis: "Czym wstyd różni się od poczucia winy i dlaczego tak wiele osób LGBTQ+ nosi go od dzieciństwa.",
  cwiczenia: ["wstyd", "tryby-krytyk"],
  html: `<p>Poczucie winy mówi: „zrobiłem(-am) coś złego”. Wstyd mówi: „<b>jestem</b> zły(-a)”. Wina dotyczy zachowania i można ją naprawić przeprosinami. Wstyd dotyczy całej osoby i podpowiada tylko jedno: schować się.</p>
<h3>Skąd się bierze?</h3>
<p>Wiele osób LGBTQ+ wie, że „coś jest inaczej”, na długo zanim zna na to słowa. Dziecko widzi, z czego śmieją się dorośli, jakie słowa padają na boisku, o czym w domu się nie mówi. Nikt nie musi powiedzieć wprost „jesteś gorszy”. Wystarczy, że dziecko uczy się, że jakaś jego część musi zostać w ukryciu, żeby być kochanym.</p>
<p>Brytyjski dziennikarz Matthew Todd w książce „Straight Jacket” opisuje, jak ten wstyd towarzyszy wielu gejom przez dorosłe życie, nawet gdy są już wyoutowani, mają przyjaciół i żyją w tolerancyjnym mieście. Wstyd nie znika sam z siebie tylko dlatego, że zmieniły się okoliczności.</p>
<h3>Jak wstyd wygląda w dorosłym życiu?</h3>
<ul>
<li>Poczucie, że trzeba „zasłużyć” na miłość: wyglądem, sukcesem, byciem miłym.</li>
<li>Trudność z przyjmowaniem komplementów i czułości.</li>
<li>Silna reakcja na krytykę, nawet drobną.</li>
<li>Ukrywanie potrzeb, żeby nie być „za dużo”.</li>
<li>Szukanie ucieczki w pracy, alkoholu, seksie, zakupach, przewijaniu telefonu.</li>
</ul>
<div class="note"><b>W języku terapii schematów</b> taki wstyd to często schemat <b>Wadliwości/Wstydu</b>, czyli przekonanie „jestem gorszy(-a), wadliwy(-a), niewart(a) miłości, jeśli ktoś mnie naprawdę pozna”. Jego głosem mówi Krytyk.</div>
<h3>Co zmniejsza wstyd?</h3>
<p>Wstyd rośnie w ukryciu i słabnie, gdy zostaje <b>nazwany i przyjęty przez kogoś życzliwego</b>. Dlatego tak ważne jest mówienie o nim na sesji, w zaufanej relacji, w grupie. Pomaga też rozpoznanie, czyj to głos: Twój czy przejęty od innych.</p>
<div class="tip">Gdy poczujesz wstyd, spróbuj powiedzieć sobie: „To wstyd. Nauczyłem(-am) się go, bo kiedyś musiałem(-am) się chronić. Nie muszę mu dziś wierzyć”.</div>`},

{ id: "a2-2", etap: 2, min: 7, tytul: "Trzy etapy: przytłoczenie, rekompensata, autentyczność",
  opis: "Model Alana Downsa z książki „The Velvet Rage” o tym, jak geje radzą sobie ze wstydem.",
  cwiczenia: ["wstyd", "wartosci"],
  html: `<p>Alan Downs, amerykański psycholog pracujący z gejami, opisał w książce „The Velvet Rage” trzy etapy, przez które według jego obserwacji przechodzi wielu mężczyzn. Model powstał w pracy z gejami, ale wiele osób LGBTQ+ odnajduje w nim siebie.</p>
<figure>${SVG.etapy}<figcaption>Trzy etapy radzenia sobie ze wstydem (na podstawie: A. Downs, „The Velvet Rage”).</figcaption></figure>
<h3>Etap 1: przytłoczenie wstydem</h3>
<p>Czas ukrywania się, często jeszcze w szafie. Dominują lęk przed odkryciem, poczucie, że coś jest ze mną nie tak, i strategia „nie wyróżniaj się”. Część osób w tym okresie wycofuje się, część stara się być idealna.</p>
<h3>Etap 2: rekompensata wstydu</h3>
<p>Po coming oucie wstyd nie znika, tylko zmienia formę. Pojawia się próba jego <b>zrekompensowania</b>: być lepszym, ładniejszym, bardziej męskim, bardziej błyskotliwym, odnosić większe sukcesy, mieć piękne mieszkanie, wielu partnerów. Downs nazywa to szukaniem <b>nieautentycznej walidacji</b>: potwierdzenia, które na chwilę syci, ale szybko pozostawia głód. Jest to jak picie słonej wody.</p>
<div class="example"><b>Przykład</b><p>Tomek ma świetną pracę, siłownię pięć razy w tygodniu i setki polubień pod zdjęciami. Gdy wieczorem zostaje sam, czuje pustkę i otwiera aplikację, żeby ktoś napisał, że jest atrakcyjny.</p></div>
<h3>Etap 3: budowanie autentyczności</h3>
<p>Przejście do trzeciego etapu często zaczyna się od kryzysu, gdy dotychczasowe sposoby przestają działać. Wtedy pojawia się pytanie: <b>czego ja naprawdę chcę, a nie co ma mi udowodnić, że jestem wart(a) miłości?</b> Autentyczność to życie według własnych wartości, przyjmowanie siebie razem z ograniczeniami, branie odpowiedzialności za swoje emocje i budowanie relacji, w których można być prawdziwym.</p>
<h3>Jak to się łączy z terapią schematów?</h3>
<ul>
<li>Etap 1 przypomina <b>poddanie się schematowi</b> (Uległy, Odłączony Obrońca).</li>
<li>Etap 2 to <b>nadmierna kompensacja</b> (Samowywyższający się, Perfekcjonista) i <b>Odłączony Samokoiciel</b>.</li>
<li>Etap 3 to coraz silniejszy <b>Zdrowy Dorosły</b>.</li>
</ul>
<div class="tip">Nie oceniaj siebie za to, na którym etapie jesteś. Rekompensata kiedyś pomagała przetrwać. Pytanie brzmi: czy dziś nadal Ci służy?</div>`},

{ id: "a2-3", etap: 2, min: 6, tytul: "Ukrywanie się i coming out",
  opis: "Ile kosztuje ukrywanie się, dlaczego to nie musi być „wszystko albo nic” i jak decydować świadomie.",
  cwiczenia: ["autentycznosc", "stres-mn"],
  html: `<p>Ukrywanie części siebie to jedna z najczęstszych strategii ochronnych osób LGBTQ+. Kiedyś była rozsądna, a czasem nadal bywa konieczna. Ma jednak swoją cenę.</p>
<h3>Koszty ukrywania się</h3>
<ul>
<li><b>Zmęczenie.</b> Pilnowanie słów, zaimków, historii z weekendu to stała praca w tle.</li>
<li><b>Samotność w tłumie.</b> Ludzie znają wersję Ciebie, która nie jest pełna. Nawet gdy Cię lubią, możesz czuć, że lubią kogoś innego.</li>
<li><b>Nastrój.</b> Badania pokazują silny związek między ukrywaniem orientacji (teraz albo w okresie dorastania) a depresją, zwłaszcza u gejów.</li>
<li><b>Relacje.</b> Kto dużo ukrywa, mało mówi o sobie, a bez mówienia o sobie trudno o bliskość.</li>
</ul>
<h3>To nie jest „wszystko albo nic”</h3>
<p>Podejście kontekstualne (m.in. psychoterapia analityczno-funkcjonalna, FAP) nie zakłada, że trzeba być otwartym wobec wszystkich. Celem jest <b>elastyczność</b>: umiejętność oceny, gdzie jest bezpiecznie, i odwaga, żeby tam, gdzie jest, pokazać więcej siebie. Dla niektórych osób, na przykład w nieprzyjaznym miejscu pracy albo w rodzinie, ukrycie w pewnych sytuacjach nadal może być rozsądnym wyborem.</p>
<div class="note"><b>Pytania pomocnicze przed ujawnieniem się:</b> Co mówią mi fakty o tej osobie (a nie tylko mój lęk)? Co najgorszego może się wydarzyć i czy dam sobie z tym radę? Kto mnie wesprze? Czego chcę: bliskości, uczciwości, ulgi? Czy to dobry moment?</div>
<h3>Coming out to proces</h3>
<p>Nie wydarza się raz. Każda nowa praca, nowi sąsiedzi, lekarz czy znajomi to kolejna decyzja. Warto to robić stopniowo, zaczynając od osób, które dają sygnały bezpieczeństwa, i od drobniejszych kroków: opowiedzenia o weekendzie z partnerem, wspomnienia o wydarzeniu, w którym brałeś(-aś) udział.</p>
<div class="tip">Ćwiczenie „Drabina autentyczności” pomaga zaplanować małe kroki: od najłatwiejszych do najtrudniejszych.</div>`},

{ id: "a2-4", etap: 2, min: 6, tytul: "Wrażliwość na odrzucenie",
  opis: "Jak dawne zranienia uczą wypatrywać odrzucenia i jak ten mechanizm utrudnia bliskość.",
  cwiczenia: ["odrzucenie", "interpretacja"],
  html: `<p>Wrażliwość na odrzucenie to skłonność do <b>niespokojnego oczekiwania</b> odrzucenia, szybkiego dostrzegania jego oznak (nawet tam, gdzie ich nie ma) i silnej reakcji na nie. John Pachankis z zespołem pokazał, że u gejów, którzy doświadczyli odrzucenia z powodu orientacji, ten mechanizm jest częstszy i wiąże się z lękiem, depresją i trudnościami w relacjach.</p>
<h3>Jak to wygląda?</h3>
<div class="chain"><span>Ktoś nie odpisuje</span><span>„Pewnie mnie nie chce”</span><span>Lęk, wstyd</span><span>Wycofuję się albo atakuję</span><span>Relacja się oddala</span></div>
<p>Niektórzy w takiej sytuacji się wycofują, stają się zdystansowani i nie mówią o swoich uczuciach. Inni są bardzo mili i dostosowani, ale w środku czują, że nikt ich naprawdę nie zna. Jeszcze inni reagują złością albo kontrolą.</p>
<div class="example"><b>Przykład</b><p>Michał od tygodnia pisze z kimś, kogo poznał. Pewnego dnia odpowiedź przychodzi dopiero wieczorem i jest krótka. Michał myśli „jasne, znudził się”, kasuje rozmowę i blokuje profil. Nigdy się nie dowie, że druga osoba miała tego dnia egzamin.</p></div>
<h3>Co pomaga?</h3>
<ul>
<li><b>Nazwij mechanizm.</b> „To moja wrażliwość na odrzucenie. Alarm jest prawdziwy, ale nie musi mieć racji”.</li>
<li><b>Szukaj innych wyjaśnień</b> (ćwiczenie „Czujnik odrzucenia”).</li>
<li><b>Sprawdzaj zamiast zgadywać.</b> Zapytać „wszystko OK?” to mniejsze ryzyko niż zniknąć.</li>
<li><b>Ucz się sygnałów bezpieczeństwa.</b> Kto reaguje na Twoją otwartość ciepło? Z kim czujesz się swobodnie? Te osoby warto przyciągać bliżej.</li>
</ul>
<div class="note">W terapii relacja z terapeutą jest bezpiecznym miejscem do ćwiczenia. Jeśli na sesji poczujesz się odrzucony(-a) albo niezrozumiany(-a), powiedz o tym. To nie zepsuje terapii, tylko ją pogłębi.</div>`},

{ id: "a2-5", etap: 2, min: 6, tytul: "Krytyk, który mówi głosem otoczenia",
  opis: "Uwewnętrzniona homofobia, bifobia i transfobia jako tryb Krytyka i jak stawiać mu granice.",
  cwiczenia: ["tryby-krytyk", "krytyk", "wstyd"],
  html: `<p>Dorastając, przejmujemy przekonania otoczenia, zanim jesteśmy w stanie je ocenić. Jeśli wokół mówiło się, że osoby LGBTQ+ są „chore”, „zboczone”, „nieszczęśliwe” albo „żyją w grzechu”, część tych zdań mogła zostać w Tobie. Nazywamy to <b>uwewnętrznioną homofobią</b> (bifobią, transfobią) albo uwewnętrznioną stygmatyzacją.</p>
<h3>Jak brzmi?</h3>
<ul>
<li>„Nie przesadzaj z tym gejostwem”.</li>
<li>„Związki takich jak ty i tak się nie udają”.</li>
<li>„Na starość zostaniesz sam(a)”.</li>
<li>„Nie zasługujesz na rodzinę”.</li>
<li>„Jesteś za bardzo / za mało” (męski, kobieca, widoczny, normalny).</li>
<li>Pogarda dla osób, które są „zbyt widoczne”, i ulga, że Ciebie „nie widać”.</li>
</ul>
<div class="note"><b>W terapii schematów</b> ten głos traktujemy jak tryb <b>Krytyka</b>. To nie Twoje prawdziwe przekonanie, tylko przyswojony komunikat z przeszłości. Często ma konkretne źródło: głos ojca, księdza, kolegów z klasy, komentatorów w telewizji.</div>
<h3>Jak z nim pracować?</h3>
<ol>
<li><b>Złap go.</b> Zapisuj zdania Krytyka dosłownie (ćwiczenie „Dziennik trybów: Krytyk”).</li>
<li><b>Nazwij źródło.</b> „Skąd znam ten głos? Kto tak mówił?”.</li>
<li><b>Sprawdź fakty.</b> Co wiesz dziś o osobach LGBTQ+, związkach, rodzinach z wyboru, starzeniu się?</li>
<li><b>Postaw granicę.</b> Zdrowy Dorosły może powiedzieć: „Nie zgadzam się. To nie jest prawda o mnie”.</li>
<li><b>Zadbaj o Dziecko.</b> Pod Krytykiem zwykle jest małe Ty, które potrzebuje usłyszeć: „Jesteś w porządku dokładnie taki(-a), jaki(-a) jesteś”.</li>
</ol>
<div class="tip">Krytyk często przebiera się za „rozsądek” albo „troskę”: „mówię tak dla twojego dobra”. Sprawdź, jak się czujesz po jego słowach. Jeśli czujesz wstyd i chcesz się schować, to Krytyk, nie troska.</div>`},

{ id: "a2-6", etap: 2, min: 6, tytul: "Stres wewnątrz społeczności",
  opis: "Presja ciała, wieku, statusu i atrakcyjności w środowisku LGBTQ+ oraz jak się przed nią chronić.",
  cwiczenia: ["apki", "dowody"],
  html: `<p>Wielu osobom wydaje się, że po coming oucie trafią do społeczności, w której wreszcie nikt nie będzie ich oceniał. Często jest tak w dużej mierze. Ale badacze (m.in. John Pachankis i współpracownicy) opisują też zjawisko <b>stresu wewnątrzmniejszościowego</b>: presję i odrzucenie, które przychodzą z wnętrza samej społeczności.</p>
<h3>Skąd się bierze?</h3>
<ul>
<li><b>Ciało i wygląd.</b> Szczególnie wśród gejów atrakcyjność fizyczna bywa najważniejszą „walutą”. Osoby o innej budowie ciała słyszą komentarze albo czują się niewidzialne.</li>
<li><b>Wiek.</b> Matthew Todd przytacza słowa mężczyzny po czterdziestce, który miał wrażenie, że z roku na rok staje się niewidzialny.</li>
<li><b>Rasizm i fetyszyzacja.</b> Osoby o innym pochodzeniu słyszą „nie dla…” w profilach albo są traktowane tylko jako egzotyczny obiekt.</li>
<li><b>Status HIV</b>, niepełnosprawność, biseksualność („zdecyduj się”), transpłciowość, aseksualność czy niemęskie zachowanie to częste powody wykluczania.</li>
<li><b>Rywalizacja i porównania</b>, zwłaszcza w aplikacjach i mediach społecznościowych.</li>
</ul>
<div class="note"><b>To boli podwójnie.</b> Odrzucenie ze strony „swoich” uderza mocniej, bo miała to być bezpieczna przystań. Wiele osób wycofuje się wtedy całkowicie i zostaje bez kontaktu ze społecznością, która mogła być źródłem wsparcia.</div>
<h3>Co pomaga?</h3>
<ul>
<li>Zauważ, że <b>to wartości jednego środowiska, nie prawda o Tobie</b>. Rynek atrakcyjności to tylko mały wycinek społeczności LGBTQ+.</li>
<li>Szukaj miejsc, w których liczy się coś innego niż wygląd: grupy zainteresowań, sport rekreacyjny, chór, wolontariat, grupy wsparcia, spotkania dyskusyjne.</li>
<li>Ogranicz kontakt ze źródłami, po których czujesz się gorzej (ćwiczenie „Aplikacje: przed i po”).</li>
<li>Zbieraj dowody, że ludzie cenią Cię za to, kim jesteś (ćwiczenie „Dziennik dowodów”).</li>
</ul>`},

/* ───────────── MODUŁ 3 · SAMOTNOŚĆ ───────────── */
{ id: "a3-1", etap: 3, min: 6, tytul: "Czym jest samotność?",
  opis: "Samotność jako sygnał jak głód lub pragnienie, jej rodzaje i czym różni się od bycia samemu.",
  cwiczenia: ["samotnosc", "kontakty"],
  html: `<p>John Cacioppo, neurobiolog, który przez kilkadziesiąt lat badał samotność, opisywał ją jako sygnał podobny do głodu, pragnienia czy bólu. Głód mówi „potrzebujesz jedzenia”. Samotność mówi: <b>„potrzebujesz ludzi”</b>. Przez tysiące lat przetrwanie zależało od grupy, więc ciało nauczyło się alarmować, gdy jesteśmy od niej odcięci.</p>
<h3>Samotność to nie to samo co bycie samemu</h3>
<p>Samotność jest <b>subiektywna</b>: to rozdźwięk między tym, jakich relacji potrzebujesz, a tymi, które masz. Można mieć wielu znajomych i czuć się bardzo samotnie. Można mieszkać samemu, rzadko widywać ludzi i nie odczuwać samotności. Badacze odróżniają więc:</p>
<ul>
<li><b>izolację społeczną</b>, czyli obiektywnie mało kontaktów,</li>
<li><b>samotność</b>, czyli bolesne poczucie braku więzi.</li>
</ul>
<h3>Rodzaje samotności</h3>
<div class="mode c-dz"><h4>Samotność emocjonalna</h4><p>Brak jednej lub kilku naprawdę bliskich osób, przy których mogę być sobą i które są „moje”. Często odczuwana w związku, który się wypalił, albo po rozstaniu.</p></div>
<div class="mode c-zd"><h4>Samotność społeczna</h4><p>Brak przynależności do grupy, kręgu przyjaciół, społeczności. „Nie mam swoich ludzi”.</p></div>
<div class="mode c-rs"><h4>Samotność „w tłumie”</h4><p>Jestem wśród ludzi, ale nikt nie zna prawdziwego mnie. Częsta u osób, które dużo ukrywają.</p></div>
<h3>Samotność a depresja</h3>
<p>Choć często występują razem, to różne stany. Według Cacioppo samotność popycha <b>w stronę ludzi</b>: jest niewygodna, bo ma zmusić do działania. Depresja raczej odbiera energię i zatrzymuje. Wspólny jest dla nich spadek poczucia wpływu, przez który zamiast szukać kontaktu, zaczynamy biernie czekać.</p>
<div class="note"><b>Samotność nie jest wstydliwa.</b> To sygnał, że masz zdrową potrzebę więzi. Problemem jest dopiero to, co z nią robimy: ukrywamy, zagłuszamy, uciekamy od niej albo się poddajemy.</div>
<div class="tip">Przez tydzień zapisuj chwile samotności w „Dzienniku samotności”. Zwróć uwagę, kiedy pojawia się najczęściej: w niedzielę wieczorem, po spotkaniach, po przeglądaniu zdjęć innych?</div>`},

{ id: "a3-2", etap: 3, min: 6, tytul: "Błędne koło samotności",
  opis: "Dlaczego samotność sama się podtrzymuje i w których miejscach można przerwać to koło.",
  cwiczenia: ["samotnosc", "odrzucenie", "ease"],
  html: `<p>Najbardziej zaskakujące odkrycie Cacioppo dotyczyło tego, co samotność robi z naszym umysłem. Gdy czujemy się samotni, mózg przełącza się w tryb <b>samoochrony</b>. Zaczyna uważniej wypatrywać zagrożeń społecznych: odrzucenia, krytyki, obojętności.</p>
<figure>${SVG.kolo}<figcaption>Błędne koło samotności: alarm, czujność, ochrona, reakcja innych i „potwierdzenie”.</figcaption></figure>
<h3>Jak działa koło?</h3>
<ol>
<li><b>Alarm.</b> Czuję się samotny(-a).</li>
<li><b>Czujność.</b> Szybciej zauważam negatywne sygnały, krytyczniej oceniam ludzi, gorzej odczytuję neutralne miny jako niechęć.</li>
<li><b>Ochrona.</b> Wycofuję się, mówię mniej, jestem ostrożny(-a), czasem chłodny(-a) albo zgryźliwy(-a).</li>
<li><b>Reakcja innych.</b> Ludzie odbierają mnie jako zdystansowanego. Rzadziej zapraszają, rozmowy są krótsze.</li>
<li><b>„Potwierdzenie”.</b> „No właśnie, nikt mnie nie chce”. Samotność rośnie.</li>
</ol>
<div class="note"><b>To nie jest wada charakteru.</b> Ten mechanizm powstał w ewolucji, by chronić osobnika odciętego od grupy. Dziś jednak częściej szkodzi, niż pomaga.</div>
<h3>Gdzie przerwać koło?</h3>
<ul>
<li><b>Przy alarmie:</b> nazwij uczucie („to samotność, czyli potrzeba więzi”) zamiast je zagłuszać.</li>
<li><b>Przy czujności:</b> sprawdzaj interpretacje. Czy to fakt, czy moje „okulary samotności”?</li>
<li><b>Przy ochronie:</b> zrób jeden mały krok w stronę ludzi, mimo niepokoju.</li>
<li><b>Przy reakcji innych:</b> pamiętaj, że ludzie mają swoje dni, zmęczenie, kłopoty. Nie wszystko jest o Tobie.</li>
<li><b>Przy „potwierdzeniu”:</b> zbieraj także dowody przeciwne. Kto się ucieszył, kto odpisał, kto zapytał?</li>
</ul>
<div class="tip">Cacioppo uważał, że kluczowa jest praca z oczekiwaniami wobec innych, a nie tylko „więcej okazji do spotkań”. Nowsze przeglądy badań nie wskazują jednej najlepszej metody, ale doświadczenie terapeutów jest podobne: samo wyjście z domu często nie wystarcza, jeśli zabierasz ze sobą okulary samotności.</div>`},

{ id: "a3-3", etap: 3, min: 5, tytul: "Samotność a zdrowie",
  opis: "Co mówią najnowsze badania o wpływie więzi społecznych na zdrowie psychiczne i fizyczne.",
  cwiczenia: ["kontakty", "mapa-wiezi"],
  html: `<p>Julianne Holt-Lunstad, psycholożka, która od lat zbiera dane o więziach społecznych, w przeglądzie opublikowanym w 2024 roku w czasopiśmie „World Psychiatry” podsumowuje: więzi społeczne są <b>jednym z kluczowych czynników zdrowia</b>, porównywalnym z innymi dobrze znanymi czynnikami ryzyka.</p>
<h3>Najważniejsze wnioski</h3>
<ul>
<li>Zarówno <b>izolacja</b> (mało kontaktów), jak i <b>samotność</b> (poczucie braku więzi) wiążą się z wyższym ryzykiem chorób serca, udaru, depresji, lęku, otępienia i przedwczesnej śmierci.</li>
<li>Samotność silniej wpływa na <b>zdrowie psychiczne</b>, a izolacja na <b>zdrowie fizyczne</b>. Oba czynniki działają niezależnie od siebie.</li>
<li>Działa to w obie strony: samotność pogarsza nastrój i sen, a gorszy nastrój i sen utrudniają kontakty.</li>
<li>Wpływ ma nie tylko liczba relacji, ale też ich <b>jakość</b>: relacje pełne napięcia i ambiwalencji mogą obciążać.</li>
<li>Samotność to problem powszechny. W globalnym badaniu Gallupa mniej więcej co czwarta osoba deklarowała, że czuje się bardzo albo dość samotna.</li>
</ul>
<h3>Przez co samotność wpływa na ciało?</h3>
<p>Przewlekłe poczucie zagrożenia społecznego podnosi poziom stresu, zaburza sen (Cacioppo pokazał, że osoby samotne częściej wybudzają się w nocy), osłabia odporność i sprzyja niezdrowym nawykom: mniej ruchu, więcej alkoholu, gorsze jedzenie.</p>
<div class="note"><b>Dlaczego to ważne dla osób LGBTQ+?</b> Badania pokazują, że osoby LGBTQ+ częściej czują się samotne, a wstyd związany z orientacją wiąże się z gorszymi relacjami i większą samotnością. Dbanie o więzi to więc nie luksus, tylko część dbania o zdrowie, jak sen czy ruch.</div>
<div class="tip">Potraktuj kontakty z ludźmi jak inne nawyki zdrowotne: planuj je, mierz (ćwiczenie „Kontakty z ludźmi”) i zauważaj, jak na Ciebie działają.</div>`},

{ id: "a3-4", etap: 3, min: 7, tytul: "Dlaczego samotność częściej dotyka osoby LGBTQ+?",
  opis: "Ukrywanie, odrzucenie przez rodzinę, aplikacje, scena, wiek. Skąd bierze się ten paradoks.",
  cwiczenia: ["samotnosc", "mapa-wiezi", "autentycznosc"],
  html: `<p>Wydawałoby się, że dziś, przy aplikacjach, klubach, grupach i większej akceptacji, osoby LGBTQ+ nie powinny być bardziej samotne niż inni. A jednak w rozmowach, które Matthew Todd przeprowadzał, pisząc „Straight Jacket”, słowo „samotność” wracało ciągle. Także w gabinetach terapeutów.</p>
<h3>Skąd się to bierze?</h3>
<ul>
<li><b>Lata ukrywania się.</b> Kto w dzieciństwie i młodości musiał się chować, nie nauczył się mówić o sobie, prosić o wsparcie, pokazywać uczuć. Bliskość wymaga ujawniania siebie, a to jest dla wielu osób nieznany, ryzykowny teren.</li>
<li><b>Odrzucenie lub dystans w rodzinie.</b> Nawet gdy rodzina „akceptuje”, często nie pyta o partnera, nie zaprasza go na święta, nie interesuje się Twoim życiem.</li>
<li><b>Wstyd.</b> Badacze (Mereish i Poteat) pokazali, że wstyd związany z orientacją pogarsza jakość relacji, a przez to zwiększa samotność i szkodzi zdrowiu.</li>
<li><b>Wrażliwość na odrzucenie.</b> Patrz lekcja w module 2.</li>
<li><b>Mniej „gotowych” ścieżek.</b> Wiele osób heteroseksualnych buduje sieć wokół rodziny, dzieci, szkoły, teściów. Osoby LGBTQ+ częściej muszą tworzyć swoją sieć od zera.</li>
<li><b>Kultura szybkich kontaktów.</b> Aplikacje dają dostęp do wielu osób, ale często tylko na chwilę. Łatwiej o spotkanie na seks niż o przyjaźń.</li>
<li><b>Wiek.</b> Osoby starsze LGBTQ+ częściej mieszkają same, rzadziej mają dzieci i często tracą swoje środowisko.</li>
<li><b>Mniejsze miasta.</b> Mniej osób, mniej miejsc, większa potrzeba ostrożności.</li>
</ul>
<div class="note"><b>Ważne:</b> samotność nie jest „ceną za bycie LGBTQ+”. To słowo bywało używane jako broń: „samotne, smutne życie”. Mówimy o niej nie dlatego, że to przeznaczenie, ale dlatego, że ma konkretne przyczyny, a więc można na nią wpływać.</div>
<h3>Co z tego wynika?</h3>
<p>Praca z samotnością u osób LGBTQ+ zwykle obejmuje trzy obszary: <b>wstyd</b> (żeby było co pokazać innym), <b>umiejętności bliskości</b> (żeby wiedzieć, jak to zrobić) i <b>budowanie sieci</b> (żeby było z kim).</p>`},

{ id: "a3-5", etap: 3, min: 6, tytul: "Rodzina z wyboru i kręgi bliskości",
  opis: "Różne kręgi relacji, czego od nich oczekiwać i jak świadomie budować swoją sieć wsparcia.",
  cwiczenia: ["mapa-wiezi", "pielegnuje"],
  html: `<p>Wiele osób LGBTQ+ tworzy <b>rodzinę z wyboru</b>: grupę przyjaciół, byłych partnerów, mentorów i bliskich, którzy pełnią rolę rodziny. Bywają na świętach, pomagają w chorobie, pamiętają o urodzinach. Dla części osób to uzupełnienie rodziny biologicznej, dla innych jej zastępstwo.</p>
<figure>${SVG.kregi}<figcaption>Kręgi bliskości. Liczby są przybliżone, ważne jest, żeby każdy krąg był w jakiś sposób zasilany.</figcaption></figure>
<h3>Trzy kręgi</h3>
<ul>
<li><b>Wewnętrzny krąg</b> (kilka osób): ci, do których możesz zadzwonić w nocy, przy których możesz płakać i którzy znają prawdziwego Ciebie.</li>
<li><b>Krąg przyjaciół</b>: osoby, z którymi regularnie spędzasz czas, dzielisz się codziennością, śmiejesz się.</li>
<li><b>Krąg znajomych i przynależności</b>: sąsiedzi, ludzie z pracy, z drużyny, z chóru, z grupy. Lekkie kontakty, które dają poczucie, że jesteś częścią czegoś.</li>
</ul>
<div class="note"><b>Częsty błąd:</b> oczekiwanie, że jedna osoba (zwykle partner) zaspokoi wszystkie potrzeby więzi. To duże obciążenie dla związku. Zdrowa sieć ma wiele różnych relacji.</div>
<h3>Jak budować sieć?</h3>
<ul>
<li><b>Regularność ważniejsza niż intensywność.</b> Przyjaźnie rosną z powtarzanych spotkań, nie z jednego wspaniałego wieczoru.</li>
<li><b>Wspólne działanie.</b> Łatwiej zbliżyć się przy czymś: sporcie, zajęciach, wolontariacie, grze, gotowaniu.</li>
<li><b>Inicjatywa.</b> Przyjaźń wymaga, żeby ktoś zaproponował kolejne spotkanie. Niech to czasem będziesz Ty.</li>
<li><b>Stopniowe ujawnianie siebie.</b> Bliskość rośnie, gdy obie strony powoli mówią coraz więcej o sobie.</li>
<li><b>Pielęgnowanie.</b> Krótka wiadomość „myślałem(-am) o Tobie” podtrzymuje więź.</li>
</ul>
<div class="tip">Zrób ćwiczenie „Moja mapa więzi”. Wiele osób odkrywa, że ma więcej ludzi, niż myślało, tylko kontakt z nimi wygasł.</div>`},

{ id: "a3-6", etap: 3, min: 6, tytul: "EASE: jak łagodnie wracać do ludzi",
  opis: "Cztery kroki Johna Cacioppo: małe kroki, plan, świadomy wybór relacji i życzliwe oczekiwania.",
  cwiczenia: ["ease", "pielegnuje", "eksperyment"],
  html: `<p>Na końcu swojej książki o samotności John Cacioppo zaproponował prosty sposób wychodzenia z izolacji. Nazwał go od pierwszych liter angielskich słów: <b>EASE</b>, co znaczy też „łatwość, swoboda”. Chodzi o to, żeby wracać do ludzi łagodnie, bez rzucania się na głęboką wodę.</p>
<div class="mode c-zd"><h4>E – Wyjdź poza siebie (Extend yourself)</h4><p>Zacznij od małych, bezpiecznych gestów: zagadaj w sklepie, podziękuj sąsiadowi, odpisz znajomemu, pomóż komuś. Bez oczekiwań. Jeśli ktoś nie odpowie ciepło, może ma zły dzień. Każdy przyjazny odzew to mała porcja „pokarmu”. Dobrym miejscem na start jest wolontariat, w którym kontakt jest naturalny.</p></div>
<div class="mode c-dz"><h4>A – Plan działania (Action plan)</h4><p>Samotność odbiera poczucie wpływu. Plan je przywraca. Zastanów się: czego potrzebuję (bliskiej osoby, grupy, ruchu wśród ludzi)? Gdzie mogę to znaleźć? Co zrobię w tym tygodniu?</p></div>
<div class="mode c-rs"><h4>S – Wybór (Selection)</h4><p>Nie chodzi o liczbę kontaktów, tylko o ich jakość. Wybieraj ludzi, z którymi masz coś wspólnego i przy których czujesz się dobrze. Lepiej trzy dobre relacje niż trzydzieści powierzchownych.</p></div>
<div class="mode c-em"><h4>E – Oczekuj dobrego (Expect the best)</h4><p>Okulary samotności sprawiają, że spodziewamy się odrzucenia. Spróbuj świadomie zakładać, że ludzie są raczej życzliwi. Takie nastawienie zmienia Twoje zachowanie (więcej uśmiechu, otwartości), a to zmienia reakcje innych.</p></div>
<h3>Jak zacząć?</h3>
<ol>
<li>Wybierz jeden mały krok na ten tydzień.</li>
<li>Zapisz przed: czego się spodziewasz i jak bardzo się boisz.</li>
<li>Zrób to.</li>
<li>Zapisz po: co się naprawdę wydarzyło (ćwiczenie „Mały krok w stronę ludzi”).</li>
</ol>
<div class="tip">Nie szukaj od razu „miłości życia” ani najlepszego przyjaciela. Cacioppo porównuje to do obserwowania ptaków: zauważasz dobry moment, cieszysz się nim i idziesz dalej.</div>`},

/* ───────────── MODUŁ 4 · SEKS I BLISKOŚĆ ───────────── */
{ id: "a4-1", etap: 4, min: 7, tytul: "Seks jako antidotum",
  opis: "Dlaczego seks tak skutecznie gasi samotność, wstyd i napięcie, i dlaczego działa tylko na chwilę.",
  cwiczenia: ["impuls", "samotnosc"],
  html: `<p>Seks może być źródłem radości, przyjemności, bliskości i zabawy. Ta lekcja nie dotyczy seksu w ogóle, tylko jednej konkretnej sytuacji: gdy seks staje się głównym sposobem na <b>zmianę nastroju</b>, czyli lekarstwem na samotność, wstyd, napięcie albo nudę.</p>
<h3>Dlaczego seks tak dobrze „działa”?</h3>
<ul>
<li>Daje <b>natychmiastową ulgę</b>: podniecenie i orgazm silnie zmieniają stan ciała i umysłu.</li>
<li>Daje poczucie bycia <b>chcianym</b>: ktoś mnie wybrał, więc nie jestem bezwartościowy(-a).</li>
<li>Daje namiastkę <b>bliskości</b>: dotyk, ciepło, czyjeś ciało obok.</li>
<li>Samo poszukiwanie (przeglądanie profili, pisanie, czekanie) <b>odwraca uwagę</b> od trudnych uczuć.</li>
</ul>
<p>Alan Downs pisze, że spośród trudnych emocji, które popychają gejów do szukania przygodnego seksu, samotność jest prawdopodobnie na pierwszym miejscu. Matthew Todd przytacza słowa mężczyzny, który zauważył, że łatwiej jest się rozebrać, niż powiedzieć komuś „lubię cię, spróbujmy czegoś więcej”.</p>
<h3>Dlaczego działa tylko na chwilę?</h3>
<p>Bo nie odpowiada na prawdziwą potrzebę. Samotność to potrzeba <b>więzi</b>: bycia znanym, ważnym, obecnym w czyimś życiu także jutro. Przygodny seks może na chwilę dać poczucie bycia kochanym, ale gdy druga osoba wychodzi, samotność często wraca, czasem silniejsza, z dodatkiem wstydu. Podobne relacje opisują kobiety badane przez Cindy Meston i Davida Bussa: seks dla ucieczki od samotności zwykle rozczarowuje.</p>
<div class="chain"><span>Samotność / wstyd</span><span>Napięcie</span><span>Szukanie seksu</span><span>Ulga</span><span>Powrót pustki</span><span>Znów szukanie</span></div>
<h3>Paradoks unikania</h3>
<p>Downs zauważa, że im bardziej unikamy poczucia samotności, tym większą ma nad nami władzę. To jak potwór pod łóżkiem: im dłużej nie zaglądasz, tym bardziej się boisz. Gdy pozwalasz sobie poczuć samotność, okazuje się zwykle, że jest do zniesienia i mija.</p>
<div class="note"><b>Bez moralizowania.</b> Nie chodzi o to, ile masz seksu ani jakiego. Pytanie brzmi: <b>czy to wybór, czy ucieczka?</b> Czy po wszystkim czujesz się lepiej, czy gorzej? Czy to przybliża Cię do życia, jakiego chcesz?</div>
<div class="tip">Gdy następnym razem poczujesz silną chęć otwarcia aplikacji, zatrzymaj się na minutę i zapytaj: co czuję? czego naprawdę potrzebuję? Pomoże w tym ćwiczenie „Fala impulsu”.</div>`},

{ id: "a4-2", etap: 4, min: 6, tytul: "Kiedy seks reguluje emocje: tryb Samokoiciela",
  opis: "Jak terapia schematów rozumie seks jako sposób radzenia sobie i jakie schematy za tym stoją.",
  cwiczenia: ["impuls", "tryby-ochrona", "zyski"],
  html: `<p>W terapii schematów jest tryb, który dokładnie opisuje „seks jako antidotum”: <b>Odłączony Samokoiciel</b>. To część nas, która ucieka od trudnych emocji w intensywne bodźce: jedzenie, alkohol, gry, pracę, zakupy, pornografię, przygodny seks. Ma charakter nawykowy albo kompulsywny: robię to, choć część mnie wie, że nie służy.</p>
<h3>Jakie schematy często za tym stoją?</h3>
<p>W badaniu Allena i współpracowników z 2026 roku z ryzykownymi zachowaniami seksualnymi najsilniej wiązały się schematy:</p>
<ul>
<li><b>Deprywacji emocjonalnej</b>: „nikt nie zaspokoi moich potrzeb emocjonalnych”,</li>
<li><b>Wadliwości/Wstydu</b>: „jestem gorszy(-a), niewart(a) miłości”,</li>
<li><b>Opuszczenia</b>: „ludzie i tak odejdą”,</li>
<li><b>Nieufności</b>: „ludzie mnie wykorzystają”,</li>
<li>oraz schematy z obszaru <b>braku granic</b> (trudność w samokontroli) i <b>nastawienia na innych</b> (szukanie aprobaty).</li>
</ul>
<p>Badacze zauważyli też, że ryzykowne zachowania seksualne wiązały się szczególnie z dwoma stylami radzenia sobie: <b>unikaniem</b> (ucieczką od emocji) i <b>nadmierną kompensacją</b> (udowadnianiem sobie, że jestem atrakcyjny(-a) i chciany(-a)).</p>
<div class="example"><b>Przykład</b><p>Paweł w dzieciństwie rzadko był przytulany i chwalony (Deprywacja emocjonalna). Po trudnym dniu w pracy czuje pustkę (Wrażliwe Dziecko). Krytyk mówi: „nikt cię nie chce”. Odłączony Samokoiciel podsuwa rozwiązanie: aplikacja, spotkanie, godzina ulgi. Rano Krytyk dorzuca wstyd. Koło się zamyka.</p></div>
<h3>Jak z tym pracować?</h3>
<ol>
<li><b>Rozpoznaj tryb.</b> „To mój Samokoiciel. Próbuje mi pomóc, ale w krótkiej perspektywie”.</li>
<li><b>Zajrzyj pod spód.</b> Jakie uczucie i jaka potrzeba stoją za impulsem?</li>
<li><b>Zadbaj o potrzebę inaczej.</b> Telefon do przyjaciela, ciepła kąpiel, spacer, wpis w dzienniku, rozmowa z partnerem.</li>
<li><b>Bez Krytyka.</b> Jeśli tym razem się nie udało, nie dokładaj wstydu. Wstyd napędza koło.</li>
</ol>
<div class="tip">Ćwiczenie „Zyski i koszty trybu” pomaga uczciwie zobaczyć, co daje Ci Samokoiciel, a co zabiera.</div>`},

{ id: "a4-3", etap: 4, min: 6, tytul: "Aplikacje randkowe: między szansą a pułapką",
  opis: "Jak aplikacje wpływają na nastrój i poczucie wartości i jak korzystać z nich świadomie.",
  cwiczenia: ["apki", "impuls"],
  html: `<p>Aplikacje randkowe dla wielu osób LGBTQ+ są głównym miejscem poznawania innych, zwłaszcza w mniejszych miejscowościach i tam, gdzie trudno o bezpieczne przestrzenie. Mogą prowadzić do przyjaźni, związków i dobrego seksu. Mogą też stać się pułapką.</p>
<h3>Dlaczego wciągają?</h3>
<ul>
<li><b>Nieprzewidywalna nagroda.</b> Nie wiadomo, kiedy przyjdzie wiadomość ani od kogo. Ten mechanizm działa jak automat do gier i bardzo silnie podtrzymuje zachowanie.</li>
<li><b>Szybka walidacja.</b> Komplement, „tapnięcie”, zainteresowanie poprawiają nastrój na chwilę. Downs nazwałby to walidacją nieautentyczną: syci na krótko.</li>
<li><b>Łatwa ucieczka.</b> W aplikacji nie trzeba czuć samotności, nudy ani smutku.</li>
</ul>
<h3>Ciemniejsza strona</h3>
<p>W rozmowach opisanych przez Matthew Todda powtarzają się wątki: godziny spędzone na pisaniu bez spotkań, komentarze o ciele, odrzucenie z powodu wieku, pochodzenia czy statusu HIV, uczucie bycia towarem. Jeden z rozmówców mówił, że jego pragnienie bycia pożądanym stało się kompulsywne i potrafił spędzać przed ekranem po kilka godzin.</p>
<h3>Jak korzystać świadomie?</h3>
<ul>
<li><b>Wiedz, po co wchodzisz.</b> Szukam randki, przyjaźni, seksu, rozmowy, czy uciekam od uczucia?</li>
<li><b>Ustal ramy.</b> Konkretna pora i czas, nie zaraz po przebudzeniu ani przed snem.</li>
<li><b>Sprawdzaj nastrój przed i po.</b> Jeśli zwykle po wszystkim czujesz się gorzej, to ważna informacja.</li>
<li><b>Przenoś kontakt do realnego świata</b> albo kończ rozmowy, które nigdzie nie prowadzą.</li>
<li><b>Nie bierz odrzucenia do siebie.</b> W aplikacji ludzie oceniają kilka zdjęć, nie Ciebie.</li>
<li><b>Dbaj o bezpieczeństwo:</b> pierwsze spotkanie w miejscu publicznym, ktoś zaufany wie, gdzie jesteś.</li>
</ul>
<div class="tip">Przez dwa tygodnie wypełniaj ćwiczenie „Aplikacje: przed i po”. Raport pokaże średni nastrój przed i po sesji w aplikacji.</div>`},

{ id: "a4-4", etap: 4, min: 6, tytul: "Chemsex: wiedza bez oceniania",
  opis: "Czym jest chemsex, dlaczego bywa tak pociągający, jakie niesie ryzyko i kiedy szukać pomocy.",
  cwiczenia: ["impuls", "plan"],
  html: `<p><b>Chemsex</b> to używanie substancji psychoaktywnych (najczęściej mefedronu, GHB/GBL i metamfetaminy) w celu ułatwienia, przedłużenia lub wzmocnienia seksu, często podczas spotkań w kilka osób, trwających godzinami lub dniami. Zjawisko dotyczy głównie mężczyzn mających seks z mężczyznami.</p>
<h3>Dlaczego bywa pociągający?</h3>
<p>Osoby, które o tym mówią, opisują nie tylko przyjemność, ale też ulgę: substancje <b>wyłączają wstyd, lęk i samotność</b>. Nagle można być swobodnym, pożądanym, blisko innych. Niektórzy opisują takie spotkania jak miejsce przynależności. Jeden z rozmówców Matthew Todda mówił, że narkotyki i seks natychmiast zdejmowały z niego lęk przed odrzuceniem. To dokładnie pokazuje, czym chemsex często jest: <b>bardzo silnym środkiem na ból, który ma inne źródło</b>.</p>
<h3>Ryzyka</h3>
<ul>
<li>Utrata przytomności i zatrucia, szczególnie przy łączeniu GHB/GBL z alkoholem lub innymi substancjami. To realne zagrożenie życia.</li>
<li>Uzależnienie, zwłaszcza od metamfetaminy, i objawy psychotyczne.</li>
<li>Zakażenia przenoszone drogą płciową, w tym HIV i WZW C.</li>
<li>Przekraczanie własnych granic i trudności z kontrolą zgody.</li>
<li>Długie „zjazdy”: przygnębienie, lęk, wstyd po weekendzie.</li>
<li>Stopniowe zawężanie życia seksualnego do seksu pod wpływem.</li>
</ul>
<div class="note"><b>Gdy ktoś traci przytomność, nie da się go dobudzić, oddycha nieregularnie albo ma drgawki: dzwoń pod 112.</b> Ułóż go w pozycji bocznej i nie zostawiaj samego. Lepiej wezwać pomoc niepotrzebnie, niż się spóźnić.</div>
<h3>Kiedy warto porozmawiać o tym w terapii?</h3>
<ul>
<li>Gdy trudno Ci wyobrazić sobie seks bez substancji.</li>
<li>Gdy weekendy „zjadają” poniedziałki i wtorki.</li>
<li>Gdy robisz rzeczy niezgodne z tym, czego chcesz na trzeźwo.</li>
<li>Gdy planujesz przestać i się nie udaje.</li>
<li>Gdy po wszystkim dominują wstyd i pustka.</li>
</ul>
<p>Terapia nie polega tu na ocenianiu. Na sesji możemy spokojnie przyjrzeć się, co chemsex Ci daje, czego Cię kosztuje i jakie potrzeby za nim stoją. W razie potrzeby terapeuta pomoże znaleźć specjalistyczne wsparcie, na przykład w poradni leczenia uzależnień albo punkcie konsultacyjnym dla MSM.</p>
<div class="tip">Szczegółowych informacji o bezpieczniejszym używaniu konkretnych substancji szukaj w rzetelnych serwisach redukcji szkód albo u lekarza. Ta aplikacja ich nie podaje.</div>`},

{ id: "a4-5", etap: 4, min: 6, tytul: "Kompulsywne zachowania seksualne: gdzie jest granica?",
  opis: "Kiedy seks przestaje być wyborem, jak to rozpoznać bez moralizowania i co pomaga.",
  cwiczenia: ["impuls", "zyski", "seks-wartosci"],
  html: `<p>Pojęcie „uzależnienia od seksu” budzi kontrowersje. Część osób słusznie się obawia, że bywa używane do zawstydzania ludzi, którzy mają po prostu dużo seksu albo nie żyją w monogamii. Dlatego ważne jest rozróżnienie: <b>to nie częstotliwość ani rodzaj seksu decydują o problemie</b>.</p>
<p>Międzynarodowa klasyfikacja chorób WHO (ICD-11) opisuje <b>zaburzenie kompulsywnych zachowań seksualnych</b>. Chodzi w nim o długotrwały wzorzec, w którym ktoś nie potrafi kontrolować intensywnych impulsów seksualnych, mimo że prowadzi to do poważnych problemów, a próby ograniczenia się nie udają. Sam konflikt z normami moralnymi czy religijnymi nie wystarcza do takiego rozpoznania.</p>
<h3>Sygnały, że seks przestaje być wyborem</h3>
<ul>
<li>Seks stał się głównym sposobem radzenia sobie ze stresem, smutkiem, samotnością.</li>
<li>Coraz więcej czasu zajmuje szukanie, planowanie, przeglądanie.</li>
<li>Robię rzeczy, na które nie zgadzam się na spokojnie, i potem tego żałuję.</li>
<li>Ponoszę koszty: zdrowie, związek, praca, pieniądze, bezpieczeństwo.</li>
<li>Postanawiam przestać i wracam.</li>
<li>Pojawia się „trans”: działam jak na autopilocie, dopóki napięcie nie opadnie.</li>
</ul>
<h3>Jak można o tym myśleć?</h3>
<p>Psycholog Patrick Carnes opisał cykl, w którym kluczową rolę grają <b>przekonania</b> (np. „jestem zły(-a)”, „nikt mnie nie pokocha, gdyby wiedział”), <b>rytuał</b> poszukiwania (bywa równie ekscytujący jak sam seks), samo zachowanie i <b>wstyd</b> po nim, który znowu nakręca potrzebę ucieczki. To bardzo podobne do błędnego koła trybów w terapii schematów.</p>
<div class="note"><b>Cel pracy nie polega na rezygnacji z seksu.</b> Chodzi o to, żeby mieć taki seks, jakiego naprawdę chcesz, a dla trudnych emocji znaleźć inne sposoby radzenia sobie.</div>
<div class="tip">Jeśli rozpoznajesz u siebie kilka z tych sygnałów, powiedz o tym na sesji. To częsty temat i nie ma w nim nic, czego trzeba się wstydzić.</div>`},

{ id: "a4-6", etap: 4, min: 5, tytul: "Seks, którego chcę",
  opis: "Seksualność zgodna z wartościami: przyjemność, zgoda, bezpieczeństwo i bliskość.",
  cwiczenia: ["seks-wartosci", "wartosci"],
  html: `<p>Wiele osób LGBTQ+ uczyło się o seksie z ukrycia, z pornografii, od przypadkowych partnerów albo wcale. Rzadko ktoś zachęcał je, żeby zapytały siebie: <b>jakiego seksu ja właściwie chcę?</b></p>
<h3>Pytania do refleksji</h3>
<ul>
<li>Kiedy seks daje mi radość, a kiedy pustkę?</li>
<li>Co jest dla mnie ważne w seksie: przyjemność, zabawa, czułość, eksperymentowanie, bliskość, poczucie bycia chcianym?</li>
<li>Jakie mam granice? Czy umiem je wyrażać?</li>
<li>Czy mój seks jest bezpieczny dla mojego zdrowia (badania, PrEP, prezerwatywy, szczepienia)?</li>
<li>Czy seks jest dla mnie miejscem spotkania z drugim człowiekiem, czy raczej ucieczką od siebie?</li>
</ul>
<h3>Przyjemność też jest wartością</h3>
<p>Celem nie jest „grzeczna” seksualność. Seks przygodny, w otwartym związku, w monogamii, kinky albo jego brak (np. u osób aseksualnych) może być w pełni zgodny z wartościami. Liczy się to, czy jest <b>świadomym wyborem</b>, opartym na zgodzie i szacunku, a nie automatyczną reakcją na ból.</p>
<div class="note"><b>Zdrowie seksualne to część dbania o siebie.</b> Regularne badania w kierunku HIV i innych zakażeń, rozmowa z lekarzem o profilaktyce przedekspozycyjnej (PrEP), szczepienia (np. przeciw HPV, WZW A i B) to wyraz troski o siebie, nie powód do wstydu.</div>
<div class="tip">Wypełnij ćwiczenie „Seks, którego chcę”. Możesz wrócić do niego za kilka miesięcy i porównać odpowiedzi.</div>`},

/* ───────────── MODUŁ 5 · NARZĘDZIA TERAPII SCHEMATÓW ───────────── */
{ id: "l2-1", etap: 5, min: 5, tytul: "Skąd się biorą schematy?",
  opis: "Droga od niezaspokojonej potrzeby do schematu, który działa dziś.",
  cwiczenia: ["historia"],
  html: `
<p>Schemat to głęboki wzorzec, na który składają się wspomnienia, emocje, odczucia w ciele i przekonania o sobie, innych i świecie. Powstaje w dzieciństwie lub w młodości i działa jak <b>okulary</b>: przez nie patrzymy na nowe sytuacje, często nie wiedząc, że je nosimy.</p>
<figure>${SVG.sciezka}<figcaption>Jak powstaje schemat.</figcaption></figure>
<h3>Co wpływa na powstanie schematów?</h3>
<ul>
<li><b>Niezaspokojone potrzeby</b>: brak ciepła, krytyka, chłód, niestabilność, nadmierna kontrola albo brak granic.</li>
<li><b>Bolesne doświadczenia</b>: odrzucenie przez rówieśników, upokorzenie, strata, przemoc.</li>
<li><b>Temperament</b>: jedni rodzą się bardziej wrażliwi, inni bardziej odporni.</li>
<li><b>Utożsamienie</b>: dziecko przejmuje sposób patrzenia ważnych dorosłych.</li>
</ul>
<div class="note"><b>Schemat był kiedyś rozsądny.</b> Wniosek „lepiej nie pokazywać smutku” mógł chronić dziecko w domu, w którym smutek złościł dorosłych. Problem w tym, że dziś te okulary zostały, choć sytuacja jest już inna.</div>
<h3>Po czym poznać, że uruchomił się schemat?</h3>
<ul>
<li>Reakcja jest silniejsza, niż wynikałoby z sytuacji.</li>
<li>Pojawia się znajome uczucie: „znowu to samo”.</li>
<li>Czujesz się młodszy(-a), mniejszy(-a), bezradny(-a).</li>
<li>Myśli brzmią jak twarde prawdy: „zawsze”, „nigdy”, „wszyscy”.</li>
</ul>`},
{ id: "l2-2", etap: 5, min: 8, tytul: "Osiemnaście schematów",
  opis: "Krótki przewodnik po schematach w pięciu obszarach. Do zaglądania.",
  cwiczenia: ["historia"],
  html: `
<p>Jeffrey Young opisał 18 schematów i pogrupował je w pięć obszarów, zależnie od tego, której potrzeby dotyczą. Większość z nas ma kilka silniejszych schematów. Rozwiń obszar, żeby zobaczyć opisy.</p>
<details open><summary>Odłączenie i odrzucenie <small>(potrzeba więzi i bezpieczeństwa)</small></summary>
<dl>
<dt>Opuszczenie / niestabilność</dt><dd>„Bliskie osoby w końcu odejdą albo nie będą przy mnie, kiedy będą potrzebne”.</dd>
<dt>Nieufność / skrzywdzenie</dt><dd>„Inni mnie wykorzystają, zranią albo oszukają”.</dd>
<dt>Deprywacja emocjonalna</dt><dd>„Nikt naprawdę nie zrozumie i nie zaopiekuje się mną”.</dd>
<dt>Wadliwość / wstyd</dt><dd>„Coś jest ze mną nie tak. Gdyby inni mnie poznali, odrzuciliby mnie”.</dd>
<dt>Izolacja społeczna / wyobcowanie</dt><dd>„Jestem inny(-a), nie pasuję do żadnej grupy”.</dd>
</dl></details>
<details><summary>Zaburzona autonomia i dokonania <small>(potrzeba samodzielności)</small></summary>
<dl>
<dt>Zależność / niekompetencja</dt><dd>„Bez pomocy innych nie poradzę sobie z codziennymi sprawami”.</dd>
<dt>Podatność na zranienie</dt><dd>„Zaraz wydarzy się katastrofa: choroba, wypadek, utrata wszystkiego”.</dd>
<dt>Uwikłanie / nierozwinięte ja</dt><dd>„Nie wiem, kim jestem bez tej osoby. Jej uczucia są moimi”.</dd>
<dt>Porażka</dt><dd>„Jestem gorszy(-a) od innych i nie odniosę sukcesu”.</dd>
</dl></details>
<details><summary>Zaburzone granice <small>(potrzeba realnych granic)</small></summary>
<dl>
<dt>Roszczeniowość / wielkościowość</dt><dd>„Zasady, które obowiązują innych, mnie nie dotyczą”.</dd>
<dt>Niedostateczna samokontrola</dt><dd>„Nie wytrzymam nudy ani dyskomfortu, muszę mieć to teraz”.</dd>
</dl></details>
<details><summary>Nakierowanie na innych <small>(potrzeba wyrażania siebie)</small></summary>
<dl>
<dt>Podporządkowanie</dt><dd>„Muszę się dostosować, inaczej spotka mnie złość lub odrzucenie”.</dd>
<dt>Samopoświęcenie</dt><dd>„Potrzeby innych są ważniejsze od moich”.</dd>
<dt>Poszukiwanie aprobaty i uznania</dt><dd>„Jestem coś wart(a) tylko wtedy, gdy inni mnie podziwiają”.</dd>
</dl></details>
<details><summary>Nadmierna czujność i zahamowanie <small>(potrzeba spontaniczności i radości)</small></summary>
<dl>
<dt>Negatywizm / pesymizm</dt><dd>„Na pewno pójdzie źle. Lepiej się nie cieszyć”.</dd>
<dt>Zahamowanie emocjonalne</dt><dd>„Okazywanie uczuć jest niebezpieczne albo żenujące”.</dd>
<dt>Nadmierne wymagania</dt><dd>„Muszę spełniać bardzo wysokie standardy, inaczej jestem nic niewart(a)”.</dd>
<dt>Punitywność</dt><dd>„Za błędy należy się kara, także mnie”.</dd>
</dl></details>
<div class="tip">Jeśli wypełniałeś(-aś) kwestionariusz YSQ, porozmawiajmy na sesji o tym, które schematy są u Ciebie najsilniejsze i jak to brzmi w Twoim życiu.</div>`},
{ id: "l2-3", etap: 5, min: 6, tytul: "Jak radzimy sobie ze schematem",
  opis: "Poddanie się, unikanie i nadkompensacja: trzy strategie, które podtrzymują schemat.",
  cwiczenia: ["tryby-ochrona", "mysli"],
  html: `
<p>Kiedy schemat się uruchamia, boli. Dlatego uczymy się z nim radzić. W dzieciństwie te sposoby były najlepszym, co mieliśmy. Dziś często sprawiają, że schemat trwa.</p>
<h3>Trzy strategie</h3>
<p>Przykład dla schematu <b>Wadliwość / wstyd</b> („coś jest ze mną nie tak”):</p>
<div class="cards3">
<div class="mini c-dz"><b>Poddanie się</b><p>Zachowuję się tak, jakby schemat mówił prawdę. Wybieram osoby, które mnie krytykują, i zgadzam się z nimi.</p></div>
<div class="mini c-rs"><b>Unikanie</b><p>Omijam sytuacje, w których schemat mógłby się odezwać: nie zbliżam się do ludzi, nie mówię o sobie, „znieczulam się”.</p></div>
<div class="mini c-kr"><b>Nadkompensacja</b><p>Robię odwrotnie, niż mówi schemat, ale w przesadny sposób: pokazuję wyższość, krytykuję innych, muszę być najlepszy(-a).</p></div>
</div>
<h3>Dlaczego to podtrzymuje schemat?</h3>
<p>Każda z tych strategii przynosi ulgę na chwilę, ale nie daje okazji do nowego doświadczenia. Jeśli nigdy nie pokażę się komuś taki(-a), jaki(-a) jestem, nie przekonam się, że mogę zostać przyjęty(-a).</p>
<div class="note"><b>Chemia schematów.</b> Często najbardziej „iskrzy” z osobami, przy których czujemy się znajomo, czyli takimi, które uruchamiają nasze schematy. Znajome nie zawsze znaczy dobre.</div>
<p>W kolejnych lekcjach tego modułu zobaczysz, że te strategie mają swoje „twarze”: to tryby radzenia sobie.</p>`},
{ id: "l3-1", etap: 5, min: 5, tytul: "Czym jest tryb?",
  opis: "Różnica między schematem a trybem i cztery grupy trybów.",
  cwiczenia: ["moje-tryby", "tryby-dziecko"],
  html: `
<p>Schemat to skłonność, którą nosimy w sobie stale, jak <b>klimat</b>. Tryb to stan, który jest aktywny <b>tu i teraz</b>, jak dzisiejsza <b>pogoda</b>. W ciągu jednego dnia możemy przechodzić przez kilka trybów.</p>
<p>Najprościej: tryb to <b>ta część mnie, która w tej chwili prowadzi</b>. Myśli, czuje i działa na swój sposób.</p>
<figure>${SVG.tryby}<figcaption>Cztery grupy trybów i Zdrowy Dorosły w centrum.</figcaption></figure>
<h3>Metafora autobusu</h3>
<p>Wyobraź sobie autobus. Za kierownicą powinien siedzieć Zdrowy Dorosły. Pasażerowie (Krytyk, przestraszone Dziecko, Obrońca) czasem krzyczą, a czasem przejmują kierownicę. Terapia uczy, jak zauważyć, kto teraz prowadzi, i jak spokojnie wrócić za kierownicę.</p>
<h3>Cztery grupy</h3>
<ul>
<li><b>Tryby dziecięce</b>: silne, „młode” emocje i potrzeby.</li>
<li><b>Krytyk</b>: surowy głos, który ocenia, wymaga i karze.</li>
<li><b>Tryby radzenia sobie</b>: sposoby ochrony przed bólem (poddanie, unikanie, nadkompensacja).</li>
<li><b>Zdrowy Dorosły</b> i <b>Szczęśliwe Dziecko</b>: części, które chcemy wzmacniać.</li>
</ul>
<div class="tip">Możesz nadać swoim trybom własne nazwy, np. „Mała Ja”, „Pan Wymagający”, „Szklana Ściana”. Własne nazwy łatwiej zapamiętać.</div>`},
{ id: "l3-2", etap: 5, min: 6, tytul: "Tryby dziecięce",
  opis: "Wrażliwe, Rozzłoszczone, Impulsywne i Szczęśliwe Dziecko.",
  cwiczenia: ["tryby-dziecko", "niechce"],
  html: `
<p>Tryby dziecięce to części nas, które czują jak dziecko: mocno, całym ciałem i tu i teraz. Są w nich dawne emocje i potrzeby, które kiedyś zostały bez odpowiedzi.</p>
<div class="mode c-dz"><h4>Wrażliwe Dziecko</h4><p>Czuje smutek, lęk, samotność, wstyd, bezradność. Myśli: „Nikt mnie nie chce”, „Nie dam rady”. <b>Potrzebuje:</b> pocieszenia, bezpieczeństwa, ciepła, zapewnienia, że nie jest samo.</p></div>
<div class="mode c-kr"><h4>Rozzłoszczone Dziecko</h4><p>Czuje złość, frustrację, poczucie niesprawiedliwości. Myśli: „To nie fair!”, „Nikt się ze mną nie liczy”. <b>Potrzebuje:</b> wysłuchania, uznania, że ma prawo do złości, i pomocy, by ją wyrazić bez krzywdzenia.</p></div>
<div class="mode c-em"><h4>Impulsywne Dziecko</h4><p>Chce „tu i teraz”, nie znosi czekania ani dyskomfortu. Myśli: „Należy mi się”, „Mam to gdzieś”. <b>Potrzebuje:</b> życzliwych, ale stanowczych granic i pomocy w odraczaniu.</p></div>
<div class="mode c-zd"><h4>Szczęśliwe Dziecko</h4><p>Czuje radość, ciekawość, lekkość, bliskość. Pojawia się, gdy potrzeby są zaspokojone. Warto je zauważać i zapraszać częściej.</p></div>
<h3>Jak rozpoznać, że mówi Dziecko?</h3>
<p>Sama emocja jeszcze o tym nie przesądza. Smutek po stracie albo złość na realną niesprawiedliwość to często zdrowa reakcja dorosłego. O trybie dziecięcym świadczą raczej:</p>
<ul>
<li><b>siła</b> niewspółmierna do sytuacji,</li>
<li><b>sztywność</b>: trudno się z tego stanu ruszyć, wszystko jest „czarne albo białe”,</li>
<li><b>poczucie bycia młodszym</b>: mniejszym, bezradnym, jak kiedyś.</li>
</ul>
<div class="tip">Zapytaj siebie: <b>„Ile mam teraz lat?”</b>. Jeśli odpowiedź brzmi „siedem” albo „dwanaście”, prawdopodobnie odezwało się Dziecko.</div>`},
{ id: "l3-3", etap: 5, min: 5, tytul: "Krytyk",
  opis: "Surowy głos w głowie: jak go rozpoznać i skąd się wziął.",
  cwiczenia: ["tryby-krytyk", "krytyk"],
  html: `
<p>Krytyk to wewnętrzny głos, który ocenia, wymaga, zawstydza albo karze. Często brzmi jak ktoś z przeszłości: rodzic, nauczyciel, rówieśnicy. Z czasem przejęliśmy jego słowa i mówimy nimi do siebie.</p>
<div class="mode c-kr"><h4>Jak brzmi Krytyk?</h4>
<p>„Musisz”, „powinieneś”, „to za mało”, „znowu zawaliłeś”, „jesteś beznadziejny”, „przesadzasz”, „nie zasługujesz na odpoczynek”.</p>
<p>W ciele: napięcie, skurczenie się, ciężar, chęć schowania się.</p></div>
<h3>Skąd się wziął?</h3>
<p>Krytyk kiedyś próbował chronić: przed odrzuceniem, karą, wyśmianiem. „Jeśli będę bez zarzutu, nikt mnie nie skrytykuje”. Dziś jednak jego sposób kosztuje dużo: napięcie, brak satysfakcji, wstyd, zmęczenie.</p>
<h3>Krytyk a zdrowe standardy</h3>
<table class="tbl">
<tr><th>Krytyk</th><th>Zdrowy Dorosły</th></tr>
<tr><td>„Znowu zawaliłeś, jesteś beznadziejny”</td><td>„Popełniłem błąd. Co mogę poprawić?”</td></tr>
<tr><td>Nigdy nie mówi „wystarczy”</td><td>Wie, kiedy jest dość</td></tr>
<tr><td>Atakuje osobę</td><td>Ocenia zachowanie</td></tr>
<tr><td>Wywołuje wstyd i lęk</td><td>Motywuje życzliwie</td></tr>
</table>
<div class="note"><b>Z Krytykiem się nie negocjuje.</b> W terapii schematów uczymy się stawiać mu granicę: zauważyć go, nazwać i powiedzieć „stop”. Więcej o tym w lekcji „Granice dla Krytyka”.</div>
<div class="tip">Na początek wystarczy łapać zdania Krytyka i zapisywać je dosłownie. Już samo nazwanie „to mówi Krytyk, nie ja” daje odrobinę dystansu.</div>`},
{ id: "l3-4", etap: 5, min: 6, tytul: "Tryby radzenia sobie",
  opis: "Uległy, Odłączony Obrońca, Samokoiciel i tryby nadkompensacji.",
  cwiczenia: ["tryby-ochrona", "zyski"],
  html: `
<p>Tryby radzenia sobie chronią nas przed bólem Wrażliwego Dziecka i przed atakami Krytyka. Kiedyś były niezbędne. Dziś często odcinają nas od tego, czego naprawdę potrzebujemy.</p>
<div class="mode c-rs"><h4>Uległy</h4><p>Dostosowuje się, żeby uniknąć konfliktu lub odrzucenia. Mówi „tak”, kiedy myśli „nie”. Krótko: spokój. Długo: frustracja i poczucie, że mnie nie ma.</p></div>
<div class="mode c-rs"><h4>Odłączony Obrońca</h4><p>Odcina od uczuć. „Nic nie czuję”, „jest mi wszystko jedno”. Pomaga przetrwać, ale zamyka też drogę do bliskości i radości.</p></div>
<div class="mode c-rs"><h4>Odłączony Samokoiciel</h4><p>Szuka szybkiej ulgi: jedzenie, seriale, telefon, gry, alkohol, przygodny seks, pornografia, praca ponad siły. Na chwilę uspokaja, ale potrzeba nadal czeka.</p></div>
<div class="mode c-rs"><h4>Nadkompensujące</h4><p><b>Samowywyższający się</b> pokazuje wyższość i dystans, żeby nie poczuć się gorszym. <b>Nadkontrolujący Perfekcjonista</b> kontroluje, planuje i poprawia bez końca, żeby nic nie wymknęło się spod kontroli. Bywają też tryby atakujące, które uprzedzają cudzy atak.</p></div>
<h3>Jak z nimi pracujemy?</h3>
<ul>
<li>Doceniamy je: kiedyś pomagały przetrwać.</li>
<li>Uczciwie liczymy zyski i koszty.</li>
<li>Szukamy zdrowszego sposobu zaspokojenia tej samej potrzeby.</li>
</ul>
<div class="tip">Pytanie pomocnicze: „Przed czym ten tryb mnie teraz chroni?”.</div>`},
{ id: "l3-5", etap: 5, min: 5, tytul: "Zdrowy Dorosły",
  opis: "Część, którą wzmacniamy przez całą terapię.",
  cwiczenia: ["tryby-zd", "zasoby", "zd-obraz", "zd-codziennie", "zd-3zdania", "karta"],
  html: `
<p>Zdrowy Dorosły jest w każdym z nas, choć u niektórych ma mało miejsca. To część, która potrafi zatrzymać się, zobaczyć sytuację z dystansu i zadbać o siebie oraz o relacje.</p>
<div class="mode c-zd"><h4>Co robi Zdrowy Dorosły?</h4>
<ul>
<li><b>Zauważa</b>, który tryb się włączył.</li>
<li><b>Rozumie</b> emocje i potrzebę, która za nimi stoi.</li>
<li><b>Troszczy się</b> o Wrażliwe Dziecko: pociesza, uspokaja, jest obok.</li>
<li><b>Stawia granice</b> Krytykowi i Impulsywnemu Dziecku.</li>
<li><b>Ogranicza</b> tryby radzenia sobie, gdy więcej szkodzą, niż pomagają.</li>
<li><b>Wybiera</b> działania zgodne z wartościami i dba też o przyjemność (Szczęśliwe Dziecko).</li>
</ul></div>
<h3>Jak go wzmacniać?</h3>
<ul>
<li>Codziennie zauważaj choć jedną chwilę, w której zachował(a)ś się jak Zdrowy Dorosły.</li>
<li>Przygotuj kartę Zdrowego Dorosłego na sytuacje, które często się powtarzają.</li>
<li>Pomyśl o kimś mądrym i życzliwym (prawdziwym lub z książki). Jak ta osoba spojrzałaby na sytuację?</li>
</ul>
<div class="note">Na początku terapii Zdrowego Dorosłego często „pożycza” terapeuta. Z czasem coraz częściej odzywa się Twój własny głos.</div>`},
{ id: "l3-6", etap: 5, min: 6, tytul: "Błędne koło trybów",
  opis: "Jak tryby nakręcają się nawzajem i gdzie można wyjść z koła.",
  cwiczenia: ["kolo", "pdt"],
  html: `
<p>Tryby rzadko działają w pojedynkę. Najczęściej tworzą koło, które samo się nakręca.</p>
<figure>${SVG.kolo}<figcaption>Typowe błędne koło. Zdrowy Dorosły może wejść w każdym miejscu.</figcaption></figure>
<ol>
<li><b>Wyzwalacz</b>: krytyczna uwaga, brak odpowiedzi, ocena, konflikt.</li>
<li><b>Krytyk i schemat</b>: „Znowu to samo. Jesteś do niczego”.</li>
<li><b>Wrażliwe Dziecko</b>: wstyd, smutek, lęk.</li>
<li><b>Tryb radzenia sobie</b>: wycofanie, odcięcie, praca do nocy, telefon.</li>
<li><b>Skutek</b>: ulga na chwilę, ale potrzeba zostaje niezaspokojona, a schemat się wzmacnia. Koło jest gotowe na następny raz.</li>
</ol>
<h3>Gdzie Zdrowy Dorosły może przerwać koło?</h3>
<ul>
<li>Przy wyzwalaczu: „To tylko mail, nie wyrok”.</li>
<li>Przy Krytyku: „Stop. Nie będę tak do siebie mówić”.</li>
<li>Przy Dziecku: „Widzę, że się boisz. Jestem tu”.</li>
<li>Przy trybie radzenia sobie: „Czego naprawdę teraz potrzebuję?”.</li>
</ul>
<div class="tip">Koło Świadomości to ćwiczenie, które pomaga rozpisać taką sytuację krok po kroku. Warto zacząć od sytuacji, które już minęły i nie są najtrudniejsze.</div>`},
{ id: "l4-1", etap: 5, min: 6, tytul: "Trzy pułapki interpretacji",
  opis: "Katastroficzna, czarnowidzka i wroga: trzy interpretacje i trzy emocje.",
  cwiczenia: ["interpretacja", "mysli"],
  html: `
<p>To, co czujemy, zależy w dużym stopniu od tego, jak tłumaczymy sobie sytuację. Najczęściej wpadamy w trzy rodzaje interpretacji, a każda budzi inną emocję.</p>
<table class="tbl">
<tr><th>Interpretacja</th><th>Jak brzmi</th><th>Emocja</th></tr>
<tr><td><b>Katastroficzna</b></td><td>„Stanie się coś strasznego”, „nie poradzę sobie”</td><td>lęk, panika</td></tr>
<tr><td><b>Czarnowidzka</b></td><td>„Jestem do niczego”, „zawsze tak będzie”</td><td>smutek, przygnębienie</td></tr>
<tr><td><b>Wroga</b></td><td>„Zrobił to specjalnie”, „lekceważą mnie”</td><td>złość, uraza</td></tr>
</table>
<h3>Typowe pułapki myślenia</h3>
<ul>
<li><b>Przepowiadanie przyszłości</b>: „na pewno skończy się źle”.</li>
<li><b>Czytanie w myślach</b>: „wiem, co on sobie myśli”.</li>
<li><b>Przypisywanie złych intencji</b>: „zrobiła to, żeby mi dokuczyć”.</li>
<li><b>Uogólnianie</b>: „zawsze”, „nigdy”, „wszyscy”.</li>
<li><b>Etykietowanie</b>: „jestem nieudacznikiem” zamiast „popełniłem błąd”.</li>
<li><b>Filtr</b>: widzę tylko to, co złe.</li>
<li><b>„Powinności”</b>: „ludzie powinni…”, „tak nie wolno”.</li>
</ul>
<h3>Test kamery</h3>
<p>Co nagrałaby kamera? Kamera rejestruje fakty: słowa, gesty, zdarzenia. Nie nagra „on mnie lekceważy” ani „wszystko się zawali”. To dodaje nasz umysł.</p>
<div class="note"><b>Humor też pomaga.</b> Opowiedz sytuację jak lektor zwiastuna filmowego, narrator filmu przyrodniczego albo autor tabloidowego nagłówka. Gdy coś da się opowiedzieć z przymrużeniem oka, traci część władzy. Przy złości humor ma obniżać napięcie, a nie służyć jako broń.</div>`},
{ id: "l4-3", etap: 5, min: 6, tytul: "Dystans do myśli: liście na strumieniu",
  opis: "„Mam myśl, że…” i ćwiczenie obserwowania myśli.",
  cwiczenia: ["liscie"],
  html: `
<p>Na co dzień patrzymy na świat <i>przez</i> myśli, jak przez okulary. Nie widzimy szkieł, tylko to, co pokazują. Myśl „jestem beznadziejny” przestaje być zdarzeniem w głowie, a staje się „prawdą”. W ACT uczymy się patrzeć <i>na</i> myśli, a nie przez nie.</p>
<h3>Krok 1: „Mam myśl, że…”</h3>
<p>Weź myśl, która Cię męczy, np. „Nie dam rady”. Powiedz ją sobie w trzech wersjach:</p>
<ol>
<li>„Nie dam rady”.</li>
<li>„<b>Mam myśl, że</b> nie dam rady”.</li>
<li>„<b>Zauważam, że mam myśl, że</b> nie dam rady”.</li>
</ol>
<p>Czy coś się zmieniło? Zwykle myśl nadal jest, ale robi się odrobinę lżejsza. Jesteś tym, kto ją zauważa.</p>
<h3>Krok 2: Liście na strumieniu (5–10 minut)</h3>
<ol>
<li>Usiądź wygodnie. Zamknij oczy albo patrz w jeden punkt.</li>
<li>Wyobraź sobie, że siedzisz na brzegu spokojnego strumienia. Po wodzie płyną liście.</li>
<li>Każdą myśl, która się pojawi, połóż na liściu i pozwól jej odpłynąć. Słowa, obrazy, wspomnienia, plany, także „to nie działa”.</li>
<li>Nie przyspieszaj i nie zatrzymuj wody. Liście płyną w swoim tempie.</li>
<li>Gdy zauważysz, że wskoczyłeś(-aś) do strumienia i płyniesz z myślą, to naturalne. Wróć na brzeg i połóż tę myśl na liściu.</li>
</ol>
<div class="note"><b>Na początku to się nie udaje i tak ma być.</b> Myśli będą porywać. Celem nie jest pozbycie się myśli ani relaks, tylko <b>zauważanie</b> momentu, w którym nas porwały, i powrót na brzeg. To umiejętność, która rośnie z praktyką: najlepiej codziennie, kilka minut, przez co najmniej dwa tygodnie.</div>`},
{ id: "l4-7", etap: 5, min: 5, tytul: "Życzliwość wobec siebie",
  opis: "Samowspółczucie jako przeciwwaga dla Krytyka: czym jest, a czym nie jest.",
  cwiczenia: ["troska", "listy"],
  html: `
<p>Wiele osób umie być życzliwych dla innych, a dla siebie ma tylko głos Krytyka. Samowspółczucie to umiejętność traktowania siebie w trudnej chwili tak, jak potraktowalibyśmy bliskiego przyjaciela.</p>
<h3>Trzy elementy</h3>
<ul>
<li><b>Uważność:</b> zauważam, że jest mi trudno, zamiast udawać, że nic się nie dzieje, albo tonąć w emocjach.</li>
<li><b>Wspólnota doświadczenia:</b> pamiętam, że błędy, porażki i ból są częścią życia każdego człowieka. Nie jestem w tym sam(a).</li>
<li><b>Życzliwość:</b> mówię do siebie ciepło i wspierająco, zamiast oceniać i karać.</li>
</ul>
<h3>Czym samowspółczucie nie jest</h3>
<ul>
<li>To nie użalanie się nad sobą. Uznaję trudność i szukam, co mogę zrobić.</li>
<li>To nie pobłażanie. Życzliwy przyjaciel też powie: „Spróbuj jeszcze raz”.</li>
<li>To nie słabość. Badania pokazują, że osoby życzliwe dla siebie łatwiej podnoszą się po porażkach.</li>
</ul>
<h3>Ćwiczenie na trudną chwilę (1 minuta)</h3>
<ol>
<li>Połóż dłoń na sercu albo na ramieniu.</li>
<li>Powiedz w myślach: „To jest trudna chwila”.</li>
<li>„Inni też to przeżywają. Nie jestem w tym sam(a)”.</li>
<li>„Czego teraz potrzebuję? Co powiedziałbym/powiedziałabym przyjacielowi?”. I powiedz to sobie.</li>
</ol>
<div class="note">Na początku Krytyk może protestować („rozczulasz się”). To znak, że trafiliśmy w ważne miejsce. Ćwicz mimo to.</div>`},
{ id: "l5-1", etap: 5, min: 6, tytul: "Granice dla Krytyka",
  opis: "Jak rozmawiać z Krytykiem z pozycji Zdrowego Dorosłego.",
  cwiczenia: ["krytyk", "karta", "dowody", "listy"],
  html: `
<p>Gdy już umiesz rozpoznać Krytyka, czas na następny krok: postawić mu granicę. Nie chodzi o to, by pozbyć się ambicji czy wysokich standardów, tylko o to, by ustalał je Zdrowy Dorosły, a nie Krytyk.</p>
<h3>Cztery kroki</h3>
<ol>
<li><b>Zauważ i nazwij:</b> „To mówi Krytyk”.</li>
<li><b>Sprawdź źródło:</b> „Czyim głosem to brzmi? Skąd to znam?”.</li>
<li><b>Postaw granicę:</b> krótko i stanowczo: „Stop. Nie będziesz tak do mnie mówić. Zrobiłem(-am), co mogłem(-am)”.</li>
<li><b>Zwróć się do Dziecka:</b> ciepło: „Nie jesteś beznadziejny(-a). Masz prawo do błędu i odpoczynku”.</li>
</ol>
<div class="note"><b>Krytyk nie lubi granic.</b> Może na początku zrobić się głośniejszy. To dobry znak: znaczy, że coś się zmienia. Wytrwałość ma tu większe znaczenie niż siła.</div>
<h3>Co pomaga</h3>
<ul>
<li><b>Karta wspierająca</b> z gotowymi zdaniami na typowe ataki Krytyka.</li>
<li><b>Lista dowodów</b>: codziennie zapisuj 3 rzeczy, które zrobiłeś(-aś), także drobne.</li>
<li><b>Nagranie</b> głosu terapeuty albo własnego Zdrowego Dorosłego do odsłuchania w trudnej chwili.</li>
<li><b>List do Krytyka</b> (do nikogo niewysyłany): co już nie będzie tak jak dawniej.</li>
</ul>`},
{ id: "l5-2", etap: 5, min: 6, tytul: "Troska o Wrażliwe Dziecko",
  opis: "Jak Zdrowy Dorosły może dać sobie to, czego kiedyś zabrakło.",
  cwiczenia: ["troska", "listy", "bezpieczne"],
  html: `
<p>To serce terapii schematów. Wrażliwe Dziecko niesie dawny ból, ale też naszą wrażliwość, czułość i zdolność do bliskości. Nie chodzi o to, by je uciszyć, tylko by wreszcie dostało to, czego potrzebowało.</p>
<p>Na sesjach terapeuta najpierw sam „opiekuje się” Dzieckiem: w rozmowie, w wyobraźni, na krzesłach. Z czasem tę rolę coraz częściej przejmuje Twój Zdrowy Dorosły.</p>
<h3>Co Dziecko potrzebuje usłyszeć?</h3>
<ul>
<li>„Widzę, że się boisz. Jestem tu z tobą. Nie jesteś sam(a)”.</li>
<li>„To nie twoja wina. Byłeś(-aś) dzieckiem”.</li>
<li>„Masz prawo czuć to, co czujesz”.</li>
<li>„Jesteś w porządku taki(-a), jaki(-a) jesteś”.</li>
</ul>
<h3>Codzienne gesty troski</h3>
<p>Jedna mała, stała rzecz dziennie, którą robisz <i>dla</i> swojego Dziecka: ciepła herbata w ulubionym kubku, koc, spacer, ulubiona muzyka, zdjęcie siebie z dzieciństwa w telefonie, życzliwe słowo przed snem.</p>
<h3>List do Małego Ja</h3>
<p>Napisz do siebie z dzieciństwa: co wiesz teraz, czego wtedy nie wiedziałeś(-aś), co chcesz mu powiedzieć i co obiecujesz.</p>
<div class="note">Na początku takie zdania mogą brzmieć sztucznie albo wywołać smutek. To naturalne. Smutek, który ktoś przyjmuje z troską, jest częścią zdrowienia.</div>`},
{ id: "l5-7", etap: 5, min: 6, tytul: "Asertywność: mówię, czego potrzebuję",
  opis: "Jak wyrażać potrzeby, odmawiać i stawiać granice bez ataku i bez uległości.",
  cwiczenia: ["asertywnosc", "niechce"],
  html: `
<p>Asertywność to głos Zdrowego Dorosłego w relacjach: mówię, czego potrzebuję, i szanuję potrzeby drugiej osoby. Nie jest ani uległością (moje potrzeby się nie liczą), ani atakiem (liczą się tylko moje).</p>
<table class="tbl">
<tr><th>Uległość</th><th>Asertywność</th><th>Atak</th></tr>
<tr><td>„Dobrze, nie ma problemu” (choć jest)</td><td>„Tym razem nie dam rady”</td><td>„Zawsze zwalasz wszystko na mnie!”</td></tr>
</table>
<h3>Komunikat „ja”</h3>
<div class="say">„Kiedy <b>[konkretna sytuacja]</b>, czuję <b>[emocja]</b>. Potrzebuję <b>[potrzeba]</b>. Czy możesz <b>[konkretna prośba]</b>?”</div>
<p>Przykład: „Kiedy w ostatniej chwili zmieniasz plany, czuję zawód. Potrzebuję przewidywalności. Czy możesz dać mi znać dzień wcześniej?”.</p>
<h3>Odmowa</h3>
<ul>
<li>Krótko, bez długich tłumaczeń: „Nie, dziękuję”, „Tym razem nie”.</li>
<li>Możesz zaproponować alternatywę: „Nie w sobotę, ale mogę w niedzielę”.</li>
<li>Gdy ktoś naciska, powtórz spokojnie to samo zdanie (technika „zdartej płyty”).</li>
</ul>
<h3>Poczucie winy</h3>
<p>Po postawieniu granicy często pojawia się poczucie winy albo głos Krytyka: „Jesteś egoistą”. To nie dowód, że zrobiłeś(-aś) coś złego. To stary schemat, który przyzwyczaił się, że Twoje potrzeby są na końcu.</p>
<div class="tip">Zacznij od łatwiejszych osób i małych spraw. Asertywność to umiejętność, która rośnie z praktyką.</div>`},

/* ───────────── MODUŁ 6 · ZWIĄZKI I PARY ───────────── */
{ id: "a6-1", etap: 6, min: 6, tytul: "Różne modele związków",
  opis: "Monogamia, związki otwarte i inne umowy: co mówią badania i co pomaga każdemu z tych modeli.",
  cwiczenia: ["umowa", "rozmowa"],
  html: `<p>Pary jednopłciowe częściej niż heteroseksualne <b>same ustalają zasady</b> swojego związku, zamiast przejmować gotowy wzór. Jeden z badanych przez Michaela LaSalę mężczyzn mówił, że to jedna z wyjątkowych cech związków gejowskich: możemy sami je zdefiniować.</p>
<h3>Co pokazują badania?</h3>
<p>LaSala, badacz i terapeuta par, przeprowadził wywiady z parami gejów w związkach monogamicznych i otwartych. Wnioski są ważne dla wszystkich par LGBTQ+:</p>
<ul>
<li><b>Oba modele mogą działać.</b> Pary otwarte i monogamiczne mogą być tak samo zadowolone ze związku.</li>
<li><b>Najgorzej wypada sekret.</b> Pary, które umówiły się na monogamię, a jeden z partnerów miał kontakty seksualne na boku, zgłaszały niższą jakość związku niż pary otwarte i wiernie monogamiczne.</li>
<li><b>Pary monogamiczne</b> najczęściej łączyły seks z bliskością i zaangażowaniem, a wierność traktowały jako wyraz zaufania. Ważne były dla nich też unikanie zazdrości i bezpieczeństwo zdrowotne.</li>
<li><b>Pary otwarte</b> ceniły wolność i różnorodność, ale chroniły związek zasadami: kiedy, gdzie, z kim, czego nie robimy. Wszystkie podkreślały, że gdy w związku jest napięcie, lepiej wstrzymać się z kontaktami poza nim.</li>
<li><b>Zazdrość</b> pojawia się w każdym modelu. Monogamia jej nie usuwa, a otwartość nie oznacza, że jej nie ma.</li>
</ul>
<div class="note"><b>Terapeutycznie:</b> problemy w otwartym związku nie oznaczają, że para „musi” przejść na monogamię. Często potrzebuje lepszych zasad i rozmowy. Problemy w związku monogamicznym nie oznaczają, że rozwiązaniem jest otwarcie.</div>
<h3>Pytania dla pary</h3>
<ul>
<li>Czym jest dla nas wierność? Czy to coś seksualnego, emocjonalnego, czy jedno i drugie?</li>
<li>Co jest zdradą, a co jest w porządku?</li>
<li>Jak dbamy o to, żeby nasz związek był najważniejszy?</li>
<li>Jak i kiedy wracamy do naszych ustaleń?</li>
</ul>`},

{ id: "a6-2", etap: 6, min: 5, tytul: "Umowa w związku i zazdrość",
  opis: "Jak rozmawiać o zasadach związku, co robić z zazdrością i jak renegocjować ustalenia.",
  cwiczenia: ["umowa", "gora-lodowa", "cykl-para"],
  html: `<p>Każdy związek ma umowę, nawet jeśli nigdy nie została wypowiedziana. Kłopot zaczyna się, gdy każdy z partnerów myśli, że obowiązuje inna.</p>
<h3>Dobra umowa</h3>
<ul>
<li><b>Jest wypowiedziana</b>, a nie zakładana.</li>
<li><b>Jest dobrowolna.</b> Zgoda pod presją („jak się nie zgodzisz, odejdę”) to nie zgoda, tylko tryb Uległego.</li>
<li><b>Jest konkretna.</b> Np. czy mówimy sobie o wszystkim? Czy znajomi są wyłączeni? Czy nocujemy poza domem?</li>
<li><b>Chroni zdrowie</b> obu osób.</li>
<li><b>Ma datę przeglądu.</b> Ludzie się zmieniają, potrzeby też.</li>
</ul>
<h3>Zazdrość</h3>
<p>Zazdrość to sygnał, nie wyrok. Pod nią często kryją się schematy <b>Opuszczenia</b> („odejdzie”), <b>Wadliwości</b> („ktoś jest lepszy ode mnie”) albo <b>Nieufności</b>. Jeden z mężczyzn badanych przez LaSalę mówił, że jego podejrzliwość wynikała bardziej z niskiej samooceny niż z czegokolwiek, co robił partner.</p>
<ol>
<li>Nazwij uczucie: „czuję zazdrość”.</li>
<li>Zajrzyj pod spód: jakie Dziecko się odzywa i czego potrzebuje (zapewnienia, czułości, uwagi)?</li>
<li>Powiedz o potrzebie, a nie oskarżaj: „Potrzebuję, żebyś napisał, kiedy wrócisz” zamiast „Znowu gdzieś znikasz”.</li>
<li>Sprawdź, czy umowa nadal Wam odpowiada.</li>
</ol>
<div class="tip">Rozmowę o umowie prowadźcie w spokojnym momencie, nie w trakcie kłótni ani tuż po niej. Przydatne jest ćwiczenie „Nasza umowa”.</div>`},

{ id: "p-1", etap: 6, min: 6, tytul: "Terapia schematów dla par",
  opis: "Dwie grupy potrzeb i dlaczego w parze tryby nakręcają się nawzajem.",
  cwiczenia: ["cykl-para", "gora-lodowa"],
  html: `
<p>W związku spotykają się nie tylko dwie osoby, ale też ich schematy i tryby. Kiedy schemat jednej osoby się uruchamia, jej tryb radzenia sobie często uruchamia schemat drugiej. Tak powstaje cykl, który para zna aż za dobrze.</p>
<h3>Dwie grupy potrzeb</h3>
<div class="cards3 two">
<div class="mini c-dz"><b>Więź (strona niebieska)</b><p>Bliskość, bezpieczeństwo, przynależność. Emocje: smutek, lęk, tęsknota. Gdy potrzeba czeka, wycofujemy się lub przylegamy.</p></div>
<div class="mini c-kr"><b>Samostanowienie (strona czerwona)</b><p>Autonomia, wpływ, szacunek. Emocje: złość, frustracja. Gdy potrzeba czeka, atakujemy lub kontrolujemy.</p></div>
</div>
<p>Zdrowy związek potrzebuje obu: bliskości i własnej przestrzeni. Kłopoty zaczynają się, gdy jedna strona dominuje albo gdy partnerzy reagują z przeciwnych stron.</p>
<h3>Najczęstszy taniec: pogoń i wycofanie</h3>
<p>Jedna osoba (często z lękiem przed opuszczeniem) naciska, krytykuje, domaga się rozmowy. Druga (często z lękiem przed kontrolą lub krytyką) wycofuje się, milknie, wychodzi. Im bardziej jedna goni, tym bardziej druga ucieka, i odwrotnie.</p>
<div class="note">Celem terapii nie jest ustalenie, kto ma rację. Chodzi o to, by oboje zobaczyli cykl jako <b>wspólnego przeciwnika</b> i nauczyli się go przerywać.</div>`},
{ id: "p-2", etap: 6, min: 5, tytul: "Jak przerwać cykl kłótni",
  opis: "Umówiona przerwa, STOP i powrót do rozmowy.",
  cwiczenia: ["przerwa"],
  html: `
<p>Kiedy cykl trybów już się rozkręcił, rozmowa rzadko pomaga. Obie osoby są wtedy poza oknem tolerancji. Lepiej przerwać i wrócić, gdy Zdrowi Dorośli są „na miejscu”.</p>
<h3>Umówiona przerwa (4 etapy)</h3>
<ol>
<li><b>Sygnał.</b> Ustalcie zawczasu słowo lub gest, np. „Przerwa” albo „Czerwona strefa”. Każde z Was może go użyć.</li>
<li><b>Rozejście się.</b> Idziecie do osobnych pomieszczeń na umówiony czas (zwykle 20–30 minut). Bez kończenia zdania, bez trzaskania drzwiami.</li>
<li><b>STOP w samotności.</b> Oddech, ciało, „który tryb się włączył?”, „czego potrzebuję?”. Nie układaj w głowie kolejnych argumentów.</li>
<li><b>Powrót.</b> Wracacie o umówionej porze. Zaczyna ten, kto poprosił o przerwę: „Jestem gotowy(-a) porozmawiać” albo „Potrzebuję jeszcze 15 minut”.</li>
</ol>
<div class="note"><b>Przerwa to nie ucieczka.</b> Różni się od wycofania tym, że jest umówiona i kończy się powrotem.</div>
<h3>Wagi: wczesne sygnały</h3>
<p>Każde z Was może spisać swoje wczesne sygnały: głos, ciało, myśli. Im wcześniej poprosicie o przerwę, tym łatwiej wrócić.</p>`},
{ id: "p-3", etap: 6, min: 5, tytul: "Góra lodowa: co jest pod złością",
  opis: "Co widać na powierzchni, a co kryje się pod spodem.",
  cwiczenia: ["gora-lodowa"],
  html: `
<p>W kłótni widzimy zwykle tylko czubek góry lodowej: złość, krzyk, sarkazm albo zamknięcie się w sobie. Pod powierzchnią kryją się emocje Wrażliwego Dziecka i potrzeba, która czeka na odpowiedź.</p>
<figure>${SVG.gora}<figcaption>Złość na wierzchu, smutek i lęk pod spodem.</figcaption></figure>
<h3>Dwa układy</h3>
<ul>
<li><b>Złość na wierzchu.</b> Pod nią smutek, lęk, poczucie odrzucenia. „Krzyczę, bo boję się, że mnie nie kochasz”.</li>
<li><b>Smutek na wierzchu.</b> Pod nim złość, której nie wolno pokazać. „Płaczę i wycofuję się, bo nie umiem powiedzieć, że to mnie wkurzyło”.</li>
</ul>
<h3>Jak to powiedzieć partnerowi?</h3>
<p>Zamiast mówić z czubka góry („Ty nigdy…!”), spróbuj z jej podstawy:</p>
<div class="say">„Kiedy <b>[sytuacja]</b>, na wierzchu czuję <b>[złość]</b>, ale pod spodem jest <b>[smutek / lęk]</b>. Potrzebuję <b>[bliskości / szacunku / zapewnienia]</b>”.</div>
<div class="tip">Taki komunikat trudniej odeprzeć, a łatwiej przyjąć. Zaprasza partnera do Zdrowego Dorosłego, a nie do obrony.</div>`},
{ id: "p-4", etap: 6, min: 5, tytul: "Rozmowa partnerska",
  opis: "Struktura rozmowy, w której oboje są wysłuchani.",
  cwiczenia: ["rozmowa"],
  html: `
<p>Rozmowa partnerska to umówiona forma rozmowy o trudnych sprawach. Jej zasady chronią przed wejściem w stary cykl.</p>
<h3>Etap 1: Mówiący</h3>
<ul>
<li>Mówi o sobie: o swoich emocjach i potrzebach, nie o wadach partnera.</li>
<li>Używa komunikatu „ja”: „Kiedy…, czuję…, potrzebuję…”.</li>
<li>Mówi krótko: jedna sprawa na raz.</li>
</ul>
<h3>Etap 2: Słuchający</h3>
<ul>
<li>Słucha, nie przerywa, nie broni się.</li>
<li>Powtarza własnymi słowami, co usłyszał: „Czy dobrze rozumiem, że…?”.</li>
<li>Docenia uczucia partnera, nawet jeśli widzi sytuację inaczej: „Rozumiem, że to było dla ciebie przykre”.</li>
</ul>
<h3>Zamiana ról</h3>
<p>Po kilku minutach zamieniacie się. Dopiero gdy oboje czujecie się wysłuchani, możecie szukać rozwiązań.</p>
<div class="note">Na początku rozmowa może wydawać się sztuczna. To jak nauka tańca: najpierw liczymy kroki, potem przychodzi płynność.</div>`},

{ id: "s-1", etap: 7, min: 8, tytul: "Słowniczek pojęć",
  opis: "Krótkie wyjaśnienia pojęć z terapii schematów oraz z psychologii osób LGBTQ+.",
  cwiczenia: [],
  html: `
<h3>Psychologia osób LGBTQ+</h3>
<dl>
<dt>Terapia afirmatywna</dt><dd>Podejście, w którym orientacja seksualna i tożsamość płciowa nie są traktowane jako problem do zmiany. Praca dotyczy skutków stygmatyzacji, wstydu i trudności życiowych.</dd>
<dt>Stres mniejszościowy</dt><dd>Dodatkowy, przewlekły stres związany z przynależnością do grupy mniejszościowej: zdarzenia zewnętrzne (odrzucenie, przemoc, mikroagresje) i procesy wewnętrzne (oczekiwanie odrzucenia, ukrywanie się, uwewnętrzniona stygmatyzacja).</dd>
<dt>Mikroagresje</dt><dd>Drobne, często nieświadome komentarze lub zachowania, które przekazują, że ktoś jest „inny”, gorszy albo niewidoczny.</dd>
<dt>Uwewnętrzniona homofobia (bifobia, transfobia)</dt><dd>Przejęte od otoczenia negatywne przekonania o osobach LGBTQ+, skierowane do siebie. W terapii schematów często słychać je jako głos Krytyka.</dd>
<dt>Stres wewnątrzmniejszościowy</dt><dd>Presja i odrzucenie pochodzące z wnętrza społeczności LGBTQ+, np. z powodu wyglądu, wieku, pochodzenia, statusu HIV.</dd>
<dt>Wrażliwość na odrzucenie</dt><dd>Skłonność do niespokojnego oczekiwania odrzucenia, szybkiego dostrzegania jego oznak i silnej reakcji na nie.</dd>
<dt>Ukrywanie się (self-concealment)</dt><dd>Ukrywanie orientacji, tożsamości lub ważnych części życia przed innymi. Chroni, ale kosztuje energię i utrudnia bliskość.</dd>
<dt>Coming out</dt><dd>Proces ujawniania swojej orientacji lub tożsamości: przed sobą i przed innymi. Zwykle powtarza się w nowych sytuacjach przez całe życie.</dd>
<dt>Rodzina z wyboru</dt><dd>Bliskie osoby (przyjaciele, partnerzy, byli partnerzy, mentorzy), które pełnią rolę rodziny.</dd>
<dt>Samotność</dt><dd>Subiektywne, bolesne poczucie braku wystarczających więzi. Różni się od izolacji społecznej, czyli obiektywnie małej liczby kontaktów.</dd>
<dt>EASE</dt><dd>Cztery kroki wychodzenia z samotności według J. Cacioppo: wyjdź poza siebie, zaplanuj działanie, wybieraj relacje, oczekuj dobrego.</dd>
<dt>Walidacja autentyczna i nieautentyczna</dt><dd>Według A. Downsa: potwierdzenie wartości płynące z bycia sobą i z bliskich relacji (autentyczne) albo z wyglądu, sukcesu, podziwu i podbojów (nieautentyczne, syci na krótko).</dd>
<dt>Chemsex</dt><dd>Używanie substancji psychoaktywnych w celu ułatwienia, przedłużenia lub wzmocnienia seksu, często w grupie.</dd>
<dt>PrEP</dt><dd>Profilaktyka przedekspozycyjna: leki przyjmowane przez osoby bez HIV, które chronią przed zakażeniem. O PrEP rozmawia się z lekarzem.</dd>
<dt>Związek otwarty</dt><dd>Związek, w którym partnerzy umawiają się, że kontakty seksualne z innymi osobami są dopuszczalne na ustalonych zasadach.</dd>
</dl>
<h3>Terapia schematów</h3>
<dl>
<dt>Schemat</dt><dd>Głęboki wzorzec wspomnień, emocji, odczuć w ciele i przekonań o sobie i świecie, który powstał w dzieciństwie lub młodości i uruchamia się w podobnych sytuacjach dziś.</dd>
<dt>Tryb</dt><dd>Stan „tu i teraz”: ta część mnie, która w tej chwili prowadzi, czyli myśli, czuje i działa na swój sposób.</dd>
<dt>Potrzeby emocjonalne</dt><dd>Podstawowe potrzeby każdego człowieka: więź i bezpieczeństwo, samostanowienie, spontaniczność i zabawa, realne granice; w centrum poczucie własnej wartości.</dd>
<dt>Pragnienie</dt><dd>Konkretny sposób zaspokojenia potrzeby („chcę, żeby zadzwonił”). Jedną potrzebę można zaspokoić na wiele sposobów.</dd>
<dt>Wrażliwe Dziecko</dt><dd>Tryb, w którym czujemy smutek, lęk, samotność, wstyd, bezradność. Potrzebuje pocieszenia i bezpieczeństwa.</dd>
<dt>Rozzłoszczone Dziecko</dt><dd>Tryb złości i poczucia niesprawiedliwości. Potrzebuje wysłuchania i pomocy w wyrażeniu złości.</dd>
<dt>Impulsywne Dziecko</dt><dd>Tryb „chcę teraz”. Potrzebuje życzliwych, stanowczych granic.</dd>
<dt>Szczęśliwe Dziecko</dt><dd>Tryb radości, ciekawości i lekkości, gdy potrzeby są zaspokojone.</dd>
<dt>Krytyk</dt><dd>Wewnętrzny głos, który ocenia, wymaga, zawstydza lub karze. Często brzmi jak ktoś z przeszłości.</dd>
<dt>Tryby radzenia sobie (ochronne)</dt><dd>Sposoby ochrony przed bólem: poddanie się (Uległy), unikanie (Odłączony Obrońca, Odłączony Samokoiciel) i nadkompensacja (Samowywyższający się, Nadkontrolujący Perfekcjonista).</dd>
<dt>Zdrowy Dorosły</dt><dd>Część, która zauważa, rozumie, troszczy się, stawia granice i wybiera działania zgodne z wartościami. Wzmacniamy ją przez całą terapię.</dd>
<dt>Błędne koło trybów</dt><dd>Sekwencja, w której wyzwalacz uruchamia Krytyka i Dziecko, a tryb ochronny daje chwilową ulgę, ale podtrzymuje schemat.</dd>
<dt>Ograniczone ponowne rodzicielstwo</dt><dd>Postawa terapeuty, który w granicach profesjonalnej relacji daje część tego, czego zabrakło w dzieciństwie.</dd>
<dt>Reskrypcja w wyobraźni</dt><dd>Praca z trudnym wspomnieniem, w którym pojawia się ktoś, kto chroni Dziecko i zaspokaja jego potrzebę. Zmienia emocjonalne znaczenie wspomnienia.</dd>
<dt>Praca na krzesłach</dt><dd>Technika, w której różne tryby „siadają” na osobnych krzesłach i rozmawiają ze sobą.</dd>
<dt>Karta przypominająca</dt><dd>Krótki tekst Zdrowego Dorosłego na powracającą sytuację: uznanie emocji, nazwanie schematu, rzeczywistość i wskazówka działania.</dd>
<dt>Okno tolerancji</dt><dd>Zakres pobudzenia, w którym możemy czuć emocje i jednocześnie jasno myśleć.</dd>
<dt>Ugruntowanie</dt><dd>Techniki powrotu do tu i teraz, gdy emocji jest za dużo albo za mało.</dd>
<dt>Eksperyment behawioralny</dt><dd>Zaplanowany test przekonania w praktyce: przewidywanie kontra to, co się naprawdę wydarzyło.</dd>
<dt>Defuzja</dt><dd>Pojęcie z ACT: patrzenie na myśli jak na zdarzenia w głowie, a nie jak na prawdę („Mam myśl, że…”).</dd>
</dl>`},
];
