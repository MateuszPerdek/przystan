/* © 2026 Mateusz Perdek, Terapia Perdek. Wszelkie prawa zastrzeżone. */
/* Przystań – Czytelnia: artykuły, wpisy blogowe, ogłoszenia i polecane linki.

   JAK DODAĆ NOWY WPIS: skopiuj jeden z bloków { … }, wklej go na górze listy i zmień treść.
   - id:        krótka, niepowtarzalna nazwa bez polskich znaków i spacji, np. "swieta-2026"
   - data:      data publikacji w formacie RRRR-MM-DD
   - typ:       "artykul" | "blog" | "ogloszenie" | "link"
   - tytul:     tytuł wpisu
   - lead:      jedno–dwa zdania zapowiedzi (widoczne na liście)
   - tresc:     treść w HTML (akapity <p>…</p>, nagłówki <h3>…</h3>, listy <ul><li>…</li></ul>);
                przy typie "link" można pominąć
   - url:       tylko dla typu "link" – adres artykułu na innej stronie
   - zrodlo:    tylko dla typu "link" – nazwa strony lub autora, np. "Kampania Przeciw Homofobii"
   - przypiety: true, jeśli wpis ma być zawsze na górze listy (np. ważne ogłoszenie)
   - min:       orientacyjny czas czytania w minutach (opcjonalnie)
*/

const TYPY_WPISOW = {
  artykul:    { nazwa: "Artykuł",   mn: "Artykuły" },
  blog:       { nazwa: "Blog",      mn: "Blog" },
  ogloszenie: { nazwa: "Ogłoszenie", mn: "Ogłoszenia" },
  link:       { nazwa: "Polecamy",  mn: "Polecane" }
};

const WPISY = [
  {
    id: "witaj-w-czytelni",
    data: "2026-12-09",
    typ: "ogloszenie",
    tytul: "Witaj w Czytelni",
    lead: "Nowe miejsce w Przystani: artykuły, wpisy blogowe, ogłoszenia i polecane teksty z innych stron.",
    przypiety: true,
    min: 1,
    tresc: `
<p>Czytelnia to miejsce, w którym będą się pojawiać nowe teksty: artykuły o tym, czym zajmujemy się w terapii, krótsze wpisy blogowe, ogłoszenia (np. o zmianach w godzinach pracy gabinetu albo o spotkaniach) oraz polecane materiały z innych stron.</p>
<p>Gdy pojawi się coś nowego, zobaczysz kropkę przy zakładce <b>Czytelnia</b> na dolnym pasku, a na ekranie Start krótką zapowiedź.</p>
<p>Teksty w Czytelni są ogólne i nie zastępują rozmowy na sesji. Jeśli coś Cię poruszy albo zainteresuje, przynieś to na najbliższe spotkanie.</p>`
  }
];
