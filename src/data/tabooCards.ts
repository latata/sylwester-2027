export interface TabooCard {
  id: string;
  word: string;
  forbidden: [string, string, string, string, string];
  category: TabooCategoryId;
}

export type TabooCategoryId =
  | 'sylwester'
  | 'filmy'
  | 'jedzenie'
  | 'zwierzeta'
  | 'podroze'
  | 'sport'
  | 'codzienne'
  | 'polska';

export interface TabooCategory {
  id: TabooCategoryId;
  name: string;
  emoji: string;
  color: string;
}

export const TABOO_CATEGORIES: TabooCategory[] = [
  { id: 'sylwester', name: 'Sylwester i Święta', emoji: '🎆', color: 'from-amber-500 to-orange-500' },
  { id: 'filmy', name: 'Filmy, Bajki i Gry', emoji: '🎬', color: 'from-purple-500 to-pink-500' },
  { id: 'jedzenie', name: 'Jedzenie i Kuchnia', emoji: '🍕', color: 'from-rose-500 to-red-500' },
  { id: 'zwierzeta', name: 'Zwierzęta i Przyroda', emoji: '🐾', color: 'from-emerald-500 to-teal-500' },
  { id: 'podroze', name: 'Podróże i Świat', emoji: '🌍', color: 'from-sky-500 to-blue-500' },
  { id: 'sport', name: 'Sport i Hobby', emoji: '⚽', color: 'from-lime-500 to-green-600' },
  { id: 'codzienne', name: 'Życie Codzienne', emoji: '🏠', color: 'from-indigo-500 to-violet-500' },
  { id: 'polska', name: 'Polska i Kultura', emoji: '🇵🇱', color: 'from-red-500 to-rose-600' },
];

export const TABOO_CARDS: TabooCard[] = [
  // === SYLWESTER I ŚWIĘTA ===
  { id: 's1', category: 'sylwester', word: 'FAJERWERKI', forbidden: ['Niebo', 'Huk', 'Północ', 'Strzelać', 'Kolorowe'] },
  { id: 's2', category: 'sylwester', word: 'SZAMPAN', forbidden: ['Korek', 'Bąbelki', 'Toast', 'Picie', 'Północ'] },
  { id: 's3', category: 'sylwester', word: 'ZIMNE OGNIE', forbidden: ['Iskry', 'Drucik', 'Trzymać', 'Palić', 'Świecić'] },
  { id: 's4', category: 'sylwester', word: 'POSTANOWIENIE', forbidden: ['Nowy Rok', 'Obietnica', 'Zmienić', 'Lista', 'Styczeń'] },
  { id: 's5', category: 'sylwester', word: 'ODLICZANIE', forbidden: ['Dziesięć', 'Zero', 'Zegar', 'Północ', 'Sekundy'] },
  { id: 's6', category: 'sylwester', word: 'KONFETTI', forbidden: ['Papierki', 'Kolorowe', 'Sypać', 'Impreza', 'Balon'] },
  { id: 's7', category: 'sylwester', word: 'CHOINKA', forbidden: ['Drzewko', 'Bombki', 'Igły', 'Prezenty', 'Święta'] },
  { id: 's8', category: 'sylwester', word: 'BAŁWAN', forbidden: ['Śnieg', 'Marchewka', 'Zima', 'Kule', 'Garnek'] },
  { id: 's9', category: 'sylwester', word: 'BAL PRZEBIERAŃCÓW', forbidden: ['Kostium', 'Maska', 'Tańczyć', 'Karnawał', 'Strój'] },
  { id: 's10', category: 'sylwester', word: 'KARAOKE', forbidden: ['Śpiewać', 'Mikrofon', 'Tekst', 'Muzyka', 'Ekran'] },
  { id: 's11', category: 'sylwester', word: 'KALENDARZ', forbidden: ['Rok', 'Miesiąc', 'Data', 'Ściana', 'Dni'] },
  { id: 's12', category: 'sylwester', word: 'KULIG', forbidden: ['Sanie', 'Konie', 'Śnieg', 'Pochodnie', 'Las'] },
  { id: 's13', category: 'sylwester', word: 'TOAST', forbidden: ['Kieliszek', 'Zdrowie', 'Życzenia', 'Stuknąć', 'Szampan'] },
  { id: 's14', category: 'sylwester', word: 'MIKOŁAJ', forbidden: ['Broda', 'Prezenty', 'Czerwony', 'Renifery', 'Komin'] },
  { id: 's15', category: 'sylwester', word: 'DISCO', forbidden: ['Kula', 'Taniec', 'Muzyka', 'Światła', 'Parkiet'] },
  { id: 's16', category: 'sylwester', word: 'KORKOCIĄG', forbidden: ['Wino', 'Otwierać', 'Butelka', 'Korek', 'Kręcić'] },

  // === FILMY, BAJKI I GRY ===
  { id: 'f1', category: 'filmy', word: 'MINECRAFT', forbidden: ['Klocki', 'Budować', 'Creeper', 'Gra', 'Diament'] },
  { id: 'f2', category: 'filmy', word: 'HARRY POTTER', forbidden: ['Czarodziej', 'Hogwart', 'Różdżka', 'Okulary', 'Blizna'] },
  { id: 'f3', category: 'filmy', word: 'SHREK', forbidden: ['Ogr', 'Zielony', 'Osioł', 'Bagno', 'Fiona'] },
  { id: 'f4', category: 'filmy', word: 'KEVIN SAM W DOMU', forbidden: ['Święta', 'Złodzieje', 'Pułapki', 'Chłopiec', 'Film'] },
  { id: 'f5', category: 'filmy', word: 'KRÓL LEW', forbidden: ['Simba', 'Afryka', 'Disney', 'Bajka', 'Mufasa'] },
  { id: 'f6', category: 'filmy', word: 'POKEMON', forbidden: ['Pikachu', 'Kula', 'Łapać', 'Stworki', 'Żółty'] },
  { id: 'f7', category: 'filmy', word: 'SPIDER-MAN', forbidden: ['Pająk', 'Sieć', 'Superbohater', 'Nowy Jork', 'Ściana'] },
  { id: 'f8', category: 'filmy', word: 'GWIEZDNE WOJNY', forbidden: ['Miecz', 'Kosmos', 'Vader', 'Moc', 'Yoda'] },
  { id: 'f9', category: 'filmy', word: 'KRAINA LODU', forbidden: ['Elsa', 'Śnieg', 'Olaf', 'Siostra', 'Piosenka'] },
  { id: 'f10', category: 'filmy', word: 'LEGO', forbidden: ['Klocki', 'Składać', 'Instrukcja', 'Ludzik', 'Zabawka'] },
  { id: 'f11', category: 'filmy', word: 'SZACHY', forbidden: ['Król', 'Plansza', 'Mat', 'Pionek', 'Czarne'] },
  { id: 'f12', category: 'filmy', word: 'MONOPOLY', forbidden: ['Pieniądze', 'Plansza', 'Hotel', 'Kostka', 'Kupować'] },
  { id: 'f13', category: 'filmy', word: 'MINIONKI', forbidden: ['Żółte', 'Banan', 'Okulary', 'Bajka', 'Gru'] },
  { id: 'f14', category: 'filmy', word: 'BATMAN', forbidden: ['Nietoperz', 'Gotham', 'Peleryna', 'Joker', 'Czarny'] },
  { id: 'f15', category: 'filmy', word: 'KUBUŚ PUCHATEK', forbidden: ['Miś', 'Miód', 'Prosiaczek', 'Las', 'Tygrysek'] },
  { id: 'f16', category: 'filmy', word: 'FORTNITE', forbidden: ['Strzelać', 'Wyspa', 'Taniec', 'Autobus', 'Gra'] },

  // === JEDZENIE I KUCHNIA ===
  { id: 'j1', category: 'jedzenie', word: 'PIZZA', forbidden: ['Włochy', 'Ser', 'Ciasto', 'Kawałek', 'Sos'] },
  { id: 'j2', category: 'jedzenie', word: 'PIEROGI', forbidden: ['Ciasto', 'Farsz', 'Ruskie', 'Gotować', 'Wigilia'] },
  { id: 'j3', category: 'jedzenie', word: 'SERNIK', forbidden: ['Ciasto', 'Twaróg', 'Rodzynki', 'Słodki', 'Piec'] },
  { id: 'j4', category: 'jedzenie', word: 'ROSÓŁ', forbidden: ['Zupa', 'Makaron', 'Niedziela', 'Kurczak', 'Marchewka'] },
  { id: 'j5', category: 'jedzenie', word: 'LODY', forbidden: ['Zimne', 'Rożek', 'Gałka', 'Lato', 'Słodkie'] },
  { id: 'j6', category: 'jedzenie', word: 'POPCORN', forbidden: ['Kino', 'Kukurydza', 'Prażony', 'Sól', 'Masło'] },
  { id: 'j7', category: 'jedzenie', word: 'NALEŚNIKI', forbidden: ['Patelnia', 'Ciasto', 'Dżem', 'Zwijać', 'Mąka'] },
  { id: 'j8', category: 'jedzenie', word: 'BIGOS', forbidden: ['Kapusta', 'Kiełbasa', 'Garnek', 'Grzyby', 'Kwaśny'] },
  { id: 'j9', category: 'jedzenie', word: 'CZEKOLADA', forbidden: ['Słodka', 'Kakao', 'Kostka', 'Mleczna', 'Tabliczka'] },
  { id: 'j10', category: 'jedzenie', word: 'FRYTKI', forbidden: ['Ziemniaki', 'Olej', 'Sól', 'Ketchup', 'Smażyć'] },
  { id: 'j11', category: 'jedzenie', word: 'KOTLET SCHABOWY', forbidden: ['Mięso', 'Panierka', 'Tłuczek', 'Obiad', 'Patelnia'] },
  { id: 'j12', category: 'jedzenie', word: 'PĄCZEK', forbidden: ['Tłusty Czwartek', 'Lukier', 'Róża', 'Dziurka', 'Słodki'] },
  { id: 'j13', category: 'jedzenie', word: 'OGÓREK KISZONY', forbidden: ['Słoik', 'Zielony', 'Kwaśny', 'Zupa', 'Sól'] },
  { id: 'j14', category: 'jedzenie', word: 'KEBAB', forbidden: ['Mięso', 'Bułka', 'Sos', 'Tortilla', 'Ostry'] },
  { id: 'j15', category: 'jedzenie', word: 'MAKOWIEC', forbidden: ['Mak', 'Ciasto', 'Święta', 'Rolada', 'Lukier'] },
  { id: 'j16', category: 'jedzenie', word: 'KAKAO', forbidden: ['Mleko', 'Ciepłe', 'Kubek', 'Czekolada', 'Pić'] },

  // === ZWIERZĘTA I PRZYRODA ===
  { id: 'z1', category: 'zwierzeta', word: 'ŻYRAFA', forbidden: ['Szyja', 'Długa', 'Afryka', 'Łatki', 'Wysoka'] },
  { id: 'z2', category: 'zwierzeta', word: 'PINGWIN', forbidden: ['Lód', 'Antarktyda', 'Ptak', 'Czarny', 'Biały'] },
  { id: 'z3', category: 'zwierzeta', word: 'JEŻ', forbidden: ['Kolce', 'Jabłko', 'Las', 'Mały', 'Zwierzę'] },
  { id: 'z4', category: 'zwierzeta', word: 'SŁOŃ', forbidden: ['Trąba', 'Uszy', 'Duży', 'Szary', 'Afryka'] },
  { id: 'z5', category: 'zwierzeta', word: 'BÓBR', forbidden: ['Tama', 'Zęby', 'Rzeka', 'Drewno', 'Ogon'] },
  { id: 'z6', category: 'zwierzeta', word: 'KAMELEON', forbidden: ['Kolor', 'Zmieniać', 'Jaszczurka', 'Język', 'Oczy'] },
  { id: 'z7', category: 'zwierzeta', word: 'PSZCZOŁA', forbidden: ['Miód', 'Żądło', 'Ul', 'Żółta', 'Kwiat'] },
  { id: 'z8', category: 'zwierzeta', word: 'KANGUR', forbidden: ['Australia', 'Torba', 'Skakać', 'Ogon', 'Dziecko'] },
  { id: 'z9', category: 'zwierzeta', word: 'BOCIAN', forbidden: ['Gniazdo', 'Żaba', 'Dziób', 'Wiosna', 'Dzieci'] },
  { id: 'z10', category: 'zwierzeta', word: 'DELFIN', forbidden: ['Morze', 'Pływać', 'Mądry', 'Skakać', 'Ssak'] },
  { id: 'z11', category: 'zwierzeta', word: 'WULKAN', forbidden: ['Lawa', 'Góra', 'Wybuch', 'Gorący', 'Dym'] },
  { id: 'z12', category: 'zwierzeta', word: 'TĘCZA', forbidden: ['Kolory', 'Deszcz', 'Słońce', 'Niebo', 'Łuk'] },
  { id: 'z13', category: 'zwierzeta', word: 'PANDA', forbidden: ['Bambus', 'Chiny', 'Miś', 'Czarny', 'Biały'] },
  { id: 'z14', category: 'zwierzeta', word: 'SOWA', forbidden: ['Noc', 'Ptak', 'Oczy', 'Mądra', 'Las'] },
  { id: 'z15', category: 'zwierzeta', word: 'PIES', forbidden: ['Szczekać', 'Smycz', 'Ogon', 'Kość', 'Przyjaciel'] },
  { id: 'z16', category: 'zwierzeta', word: 'REKIN', forbidden: ['Zęby', 'Ocean', 'Płetwa', 'Groźny', 'Ryba'] },

  // === PODRÓŻE I ŚWIAT ===
  { id: 'p1', category: 'podroze', word: 'PARYŻ', forbidden: ['Wieża Eiffla', 'Francja', 'Stolica', 'Miłość', 'Bagietka'] },
  { id: 'p2', category: 'podroze', word: 'EGIPT', forbidden: ['Piramidy', 'Faraon', 'Pustynia', 'Wielbłąd', 'Nil'] },
  { id: 'p3', category: 'podroze', word: 'SAMOLOT', forbidden: ['Latać', 'Skrzydła', 'Lotnisko', 'Pilot', 'Niebo'] },
  { id: 'p4', category: 'podroze', word: 'WALIZKA', forbidden: ['Pakować', 'Kółka', 'Ubrania', 'Bagaż', 'Wyjazd'] },
  { id: 'p5', category: 'podroze', word: 'PASZPORT', forbidden: ['Dokument', 'Granica', 'Zdjęcie', 'Lotnisko', 'Kraj'] },
  { id: 'p6', category: 'podroze', word: 'PLAŻA', forbidden: ['Piasek', 'Morze', 'Słońce', 'Parawan', 'Leżak'] },
  { id: 'p7', category: 'podroze', word: 'NAMIOT', forbidden: ['Biwak', 'Las', 'Śpiwór', 'Spać', 'Rozkładać'] },
  { id: 'p8', category: 'podroze', word: 'WENECJA', forbidden: ['Włochy', 'Gondola', 'Kanały', 'Woda', 'Maska'] },
  { id: 'p9', category: 'podroze', word: 'LATARNIA MORSKA', forbidden: ['Światło', 'Statki', 'Morze', 'Wieża', 'Brzeg'] },
  { id: 'p10', category: 'podroze', word: 'POCIĄG', forbidden: ['Tory', 'Dworzec', 'Wagon', 'Bilet', 'Konduktor'] },
  { id: 'p11', category: 'podroze', word: 'JAPONIA', forbidden: ['Sushi', 'Tokio', 'Samuraj', 'Azja', 'Kwitnąca Wiśnia'] },
  { id: 'p12', category: 'podroze', word: 'NOWY JORK', forbidden: ['Ameryka', 'Statua Wolności', 'Wieżowce', 'USA', 'Miasto'] },
  { id: 'p13', category: 'podroze', word: 'KOMPAS', forbidden: ['Północ', 'Kierunek', 'Igła', 'Mapa', 'Las'] },
  { id: 'p14', category: 'podroze', word: 'HOTEL', forbidden: ['Pokój', 'Recepcja', 'Łóżko', 'Wakacje', 'Gwiazdki'] },
  { id: 'p15', category: 'podroze', word: 'GÓRY', forbidden: ['Szczyt', 'Szlak', 'Wspinać', 'Tatry', 'Wysoko'] },
  { id: 'p16', category: 'podroze', word: 'POCZTÓWKA', forbidden: ['Znaczek', 'Wakacje', 'Wysłać', 'Zdjęcie', 'Pozdrowienia'] },

  // === SPORT I HOBBY ===
  { id: 'sp1', category: 'sport', word: 'PIŁKA NOŻNA', forbidden: ['Bramka', 'Gol', 'Murawa', 'Kopać', 'Lewandowski'] },
  { id: 'sp2', category: 'sport', word: 'NARTY', forbidden: ['Śnieg', 'Stok', 'Zima', 'Zjeżdżać', 'Kijki'] },
  { id: 'sp3', category: 'sport', word: 'ROWER', forbidden: ['Pedały', 'Koła', 'Kierownica', 'Jeździć', 'Kask'] },
  { id: 'sp4', category: 'sport', word: 'SKOKI NARCIARSKIE', forbidden: ['Małysz', 'Stoch', 'Skocznia', 'Narty', 'Lecieć'] },
  { id: 'sp5', category: 'sport', word: 'SIATKÓWKA', forbidden: ['Siatka', 'Piłka', 'Odbijać', 'Boisko', 'Mecz'] },
  { id: 'sp6', category: 'sport', word: 'PŁYWANIE', forbidden: ['Basen', 'Woda', 'Czepek', 'Okulary', 'Kraul'] },
  { id: 'sp7', category: 'sport', word: 'TENIS', forbidden: ['Rakieta', 'Świątek', 'Kort', 'Piłka', 'Siatka'] },
  { id: 'sp8', category: 'sport', word: 'ŁYŻWY', forbidden: ['Lód', 'Lodowisko', 'Jeździć', 'Zima', 'Ostrze'] },
  { id: 'sp9', category: 'sport', word: 'WĘDKOWANIE', forbidden: ['Ryby', 'Wędka', 'Jezioro', 'Haczyk', 'Robak'] },
  { id: 'sp10', category: 'sport', word: 'GRZYBOBRANIE', forbidden: ['Las', 'Koszyk', 'Borowik', 'Jesień', 'Zbierać'] },
  { id: 'sp11', category: 'sport', word: 'KRĘGLE', forbidden: ['Kula', 'Tor', 'Zbić', 'Buty', 'Strike'] },
  { id: 'sp12', category: 'sport', word: 'GITARA', forbidden: ['Struny', 'Grać', 'Muzyka', 'Instrument', 'Ognisko'] },
  { id: 'sp13', category: 'sport', word: 'FOTOGRAFIA', forbidden: ['Aparat', 'Zdjęcie', 'Obiektyw', 'Album', 'Pstrykać'] },
  { id: 'sp14', category: 'sport', word: 'KOSZYKÓWKA', forbidden: ['Kosz', 'Piłka', 'Wysoki', 'Rzucać', 'NBA'] },
  { id: 'sp15', category: 'sport', word: 'JOGA', forbidden: ['Mata', 'Rozciągać', 'Oddech', 'Ćwiczenia', 'Spokój'] },
  { id: 'sp16', category: 'sport', word: 'DESKOROLKA', forbidden: ['Kółka', 'Jeździć', 'Triki', 'Skatepark', 'Deska'] },

  // === ŻYCIE CODZIENNE ===
  { id: 'c1', category: 'codzienne', word: 'BUDZIK', forbidden: ['Rano', 'Dzwonić', 'Wstawać', 'Zegar', 'Sen'] },
  { id: 'c2', category: 'codzienne', word: 'ODKURZACZ', forbidden: ['Sprzątać', 'Kurz', 'Dywan', 'Hałas', 'Rura'] },
  { id: 'c3', category: 'codzienne', word: 'PARASOL', forbidden: ['Deszcz', 'Mokro', 'Otwierać', 'Rączka', 'Chmura'] },
  { id: 'c4', category: 'codzienne', word: 'SZCZOTECZKA', forbidden: ['Zęby', 'Pasta', 'Myć', 'Łazienka', 'Rano'] },
  { id: 'c5', category: 'codzienne', word: 'PILOT DO TELEWIZORA', forbidden: ['Przyciski', 'Kanał', 'Baterie', 'Głośność', 'Ekran'] },
  { id: 'c6', category: 'codzienne', word: 'LODÓWKA', forbidden: ['Zimno', 'Jedzenie', 'Kuchnia', 'Drzwi', 'Magnesy'] },
  { id: 'c7', category: 'codzienne', word: 'OKULARY', forbidden: ['Oczy', 'Widzieć', 'Szkła', 'Nos', 'Czytać'] },
  { id: 'c8', category: 'codzienne', word: 'PRALKA', forbidden: ['Ubrania', 'Proszek', 'Woda', 'Czyste', 'Wirować'] },
  { id: 'c9', category: 'codzienne', word: 'SMARTFON', forbidden: ['Telefon', 'Ekran', 'Dzwonić', 'Aplikacja', 'Bateria'] },
  { id: 'c10', category: 'codzienne', word: 'KLUCZE', forbidden: ['Zamek', 'Drzwi', 'Otwierać', 'Dom', 'Zgubić'] },
  { id: 'c11', category: 'codzienne', word: 'PODUSZKA', forbidden: ['Łóżko', 'Spać', 'Głowa', 'Miękka', 'Kołdra'] },
  { id: 'c12', category: 'codzienne', word: 'LUSTRO', forbidden: ['Odbicie', 'Patrzeć', 'Szkło', 'Łazienka', 'Twarz'] },
  { id: 'c13', category: 'codzienne', word: 'PLECAK', forbidden: ['Szkoła', 'Książki', 'Plecy', 'Nosić', 'Torba'] },
  { id: 'c14', category: 'codzienne', word: 'LATARKA', forbidden: ['Światło', 'Ciemno', 'Baterie', 'Świecić', 'Noc'] },
  { id: 'c15', category: 'codzienne', word: 'KALOSZE', forbidden: ['Deszcz', 'Kałuża', 'Buty', 'Guma', 'Mokro'] },
  { id: 'c16', category: 'codzienne', word: 'MIKROFALÓWKA', forbidden: ['Podgrzewać', 'Jedzenie', 'Kuchnia', 'Szybko', 'Talerz'] },

  // === POLSKA I KULTURA ===
  { id: 'pl1', category: 'polska', word: 'SMOK WAWELSKI', forbidden: ['Kraków', 'Ogień', 'Zamek', 'Szewczyk', 'Jama'] },
  { id: 'pl2', category: 'polska', word: 'ZAKOPANE', forbidden: ['Tatry', 'Krupówki', 'Góry', 'Oscypek', 'Zima'] },
  { id: 'pl3', category: 'polska', word: 'BAŁTYK', forbidden: ['Morze', 'Zimne', 'Plaża', 'Bursztyn', 'Fale'] },
  { id: 'pl4', category: 'polska', word: 'PAŁAC KULTURY', forbidden: ['Warszawa', 'Budynek', 'Wysoki', 'Stolica', 'Zegar'] },
  { id: 'pl5', category: 'polska', word: 'OSCYPEK', forbidden: ['Ser', 'Góry', 'Żurawina', 'Zakopane', 'Wędzony'] },
  { id: 'pl6', category: 'polska', word: 'FRYDERYK CHOPIN', forbidden: ['Fortepian', 'Muzyka', 'Kompozytor', 'Polska', 'Łazienki'] },
  { id: 'pl7', category: 'polska', word: 'WIELICZKA', forbidden: ['Sól', 'Kopalnia', 'Podziemia', 'Kraków', 'Kaplica'] },
  { id: 'pl8', category: 'polska', word: 'PIERNIKI TORUŃSKIE', forbidden: ['Toruń', 'Ciastka', 'Przyprawy', 'Słodkie', 'Kopernik'] },
  { id: 'pl9', category: 'polska', word: 'MAZURY', forbidden: ['Jeziora', 'Żagle', 'Łódka', 'Wakacje', 'Las'] },
  { id: 'pl10', category: 'polska', word: 'MIKOŁAJ KOPERNIK', forbidden: ['Słońce', 'Ziemia', 'Toruń', 'Astronom', 'Wstrzymał'] },
  { id: 'pl11', category: 'polska', word: 'WISŁA', forbidden: ['Rzeka', 'Polska', 'Morze', 'Warszawa', 'Kraków'] },
  { id: 'pl12', category: 'polska', word: 'POLONEZ', forbidden: ['Taniec', 'Studniówka', 'Samochód', 'Chodzić', 'Pary'] },
  { id: 'pl13', category: 'polska', word: 'BURSZTYN', forbidden: ['Morze', 'Żółty', 'Kamień', 'Plaża', 'Biżuteria'] },
  { id: 'pl14', category: 'polska', word: 'GDAŃSK', forbidden: ['Morze', 'Neptun', 'Stocznia', 'Trójmiasto', 'Żuraw'] },
  { id: 'pl15', category: 'polska', word: 'SYRENKA', forbidden: ['Warszawa', 'Herb', 'Ogon', 'Miecz', 'Tarcza'] },
  { id: 'pl16', category: 'polska', word: 'CERAMIKA BOLESŁAWIECKA', forbidden: ['Kropki', 'Niebieska', 'Talerze', 'Kubki', 'Stempelki'] },

  // === EXTRA SYLWESTER (9) ===
  { id: 's17', category: 'sylwester', word: 'PÓŁNOC', forbidden: ['Dwunasta', 'Zegar', 'Noc', 'Nowy Rok', 'Godzina'] },
  { id: 's18', category: 'sylwester', word: 'BALON', forbidden: ['Powietrze', 'Dmuchać', 'Pęknąć', 'Hel', 'Kolorowy'] },
  { id: 's19', category: 'sylwester', word: 'SANKI', forbidden: ['Śnieg', 'Górka', 'Zjeżdżać', 'Zima', 'Sznurek'] },
  { id: 's20', category: 'sylwester', word: 'PREZENT', forbidden: ['Papier', 'Kokarda', 'Niespodzianka', 'Dawać', 'Choinka'] },
  { id: 's21', category: 'sylwester', word: 'RĘKAWICZKI', forbidden: ['Dłonie', 'Palce', 'Zima', 'Zimno', 'Śnieg'] },
  { id: 's22', category: 'sylwester', word: 'SZALIK', forbidden: ['Szyja', 'Zima', 'Wełna', 'Ciepły', 'Czapka'] },
  { id: 's23', category: 'sylwester', word: 'PIERWSZA GWIAZDKA', forbidden: ['Wigilia', 'Niebo', 'Kolacja', 'Świecić', 'Czekać'] },
  { id: 's24', category: 'sylwester', word: 'GRY PLANSZOWE', forbidden: ['Kostka', 'Pionek', 'Stół', 'Plansza', 'Rodzina'] },
  { id: 's25', category: 'sylwester', word: 'ŻYCZENIA', forbidden: ['Zdrowie', 'Szczęście', 'Składać', 'Nowy Rok', 'Kartka'] },

  // === EXTRA FILMY, BAJKI I GRY (9) ===
  { id: 'f17', category: 'filmy', word: 'TOY STORY', forbidden: ['Zabawki', 'Chudy', 'Buzz', 'Bajka', 'Pokój'] },
  { id: 'f18', category: 'filmy', word: 'SMERFY', forbidden: ['Niebieskie', 'Gargamel', 'Czapka', 'Las', 'Papa'] },
  { id: 'f19', category: 'filmy', word: 'MARIO', forbidden: ['Hydraulik', 'Wąsy', 'Grzyb', 'Skakać', 'Nintendo'] },
  { id: 'f20', category: 'filmy', word: 'ROBLOX', forbidden: ['Gra', 'Postać', 'Komputer', 'Serwer', 'Dzieci'] },
  { id: 'f21', category: 'filmy', word: 'BOLEK I LOLEK', forbidden: ['Bracia', 'Bajka', 'Polska', 'Przygody', 'Dobranocka'] },
  { id: 'f22', category: 'filmy', word: 'REKSIO', forbidden: ['Pies', 'Buda', 'Łatka', 'Bajka', 'Szczekać'] },
  { id: 'f23', category: 'filmy', word: 'GDZIE JEST NEMO', forbidden: ['Rybka', 'Ocean', 'Tata', 'Dory', 'Akwarium'] },
  { id: 'f24', category: 'filmy', word: 'AUTA (CARS)', forbidden: ['Zygzak', 'Wyścig', 'Samochód', 'Złomek', 'Koła'] },
  { id: 'f25', category: 'filmy', word: 'KOPCIUSZEK', forbidden: ['Pantofelek', 'Bal', 'Książę', 'Północ', 'Macocha'] },

  // === EXTRA JEDZENIE (9) ===
  { id: 'j17', category: 'jedzenie', word: 'SPAGHETTI', forbidden: ['Makaron', 'Sos', 'Włochy', 'Nitki', 'Pomidorowy'] },
  { id: 'j18', category: 'jedzenie', word: 'GOFR', forbidden: ['Kratka', 'Bita śmietana', 'Morze', 'Owoce', 'Słodki'] },
  { id: 'j19', category: 'jedzenie', word: 'ARBUZ', forbidden: ['Pestki', 'Czerwony', 'Zielony', 'Lato', 'Owoc'] },
  { id: 'j20', category: 'jedzenie', word: 'HAMBURGER', forbidden: ['Bułka', 'Mięso', 'Ser', 'Fast food', 'Sałata'] },
  { id: 'j21', category: 'jedzenie', word: 'ŻUREK', forbidden: ['Zupa', 'Jajko', 'Kiełbasa', 'Wielkanoc', 'Zakwas'] },
  { id: 'j22', category: 'jedzenie', word: 'JAJECZNICA', forbidden: ['Jajka', 'Patelnia', 'Śniadanie', 'Masło', 'Szczypiorek'] },
  { id: 'j23', category: 'jedzenie', word: 'SZARLOTKA', forbidden: ['Jabłka', 'Ciasto', 'Cynamon', 'Kruszonka', 'Piec'] },
  { id: 'j24', category: 'jedzenie', word: 'SUSHI', forbidden: ['Ryż', 'Ryba', 'Japonia', 'Pałeczki', 'Algi'] },
  { id: 'j25', category: 'jedzenie', word: 'ZAPIEKANKA', forbidden: ['Bagietka', 'Ser', 'Pieczarki', 'Ketchup', 'Piekarnik'] },

  // === EXTRA ZWIERZĘTA (9) ===
  { id: 'z17', category: 'zwierzeta', word: 'KOT', forbidden: ['Mruczeć', 'Mysz', 'Mleko', 'Pazury', 'Wąsy'] },
  { id: 'z18', category: 'zwierzeta', word: 'ŻÓŁW', forbidden: ['Skorupa', 'Wolny', 'Zielony', 'Gad', 'Chować'] },
  { id: 'z19', category: 'zwierzeta', word: 'PAPUGA', forbidden: ['Powtarzać', 'Kolorowa', 'Ptak', 'Klatka', 'Dziób'] },
  { id: 'z20', category: 'zwierzeta', word: 'LENIWIEC', forbidden: ['Wolny', 'Drzewo', 'Spać', 'Wisieć', 'Dżungla'] },
  { id: 'z21', category: 'zwierzeta', word: 'WIEWIÓRKA', forbidden: ['Orzech', 'Ruda', 'Ogon', 'Park', 'Drzewo'] },
  { id: 'z22', category: 'zwierzeta', word: 'OŚMIORNICA', forbidden: ['Macki', 'Osiem', 'Morze', 'Atrament', 'Woda'] },
  { id: 'z23', category: 'zwierzeta', word: 'WIELBŁĄD', forbidden: ['Garb', 'Pustynia', 'Woda', 'Piasek', 'Egipt'] },
  { id: 'z24', category: 'zwierzeta', word: 'MOTYL', forbidden: ['Skrzydła', 'Gąsienica', 'Kwiat', 'Kolorowy', 'Latać'] },
  { id: 'z25', category: 'zwierzeta', word: 'NIEDŹWIEDŹ', forbidden: ['Las', 'Miód', 'Zima', 'Spać', 'Futro'] },

  // === EXTRA PODRÓŻE (9) ===
  { id: 'p17', category: 'podroze', word: 'STATEK', forbidden: ['Morze', 'Kapitan', 'Płynąć', 'Port', 'Woda'] },
  { id: 'p18', category: 'podroze', word: 'RZYM', forbidden: ['Włochy', 'Koloseum', 'Stolica', 'Papież', 'Pizza'] },
  { id: 'p19', category: 'podroze', word: 'LONDYN', forbidden: ['Anglia', 'Big Ben', 'Autobus', 'Królowa', 'Herbata'] },
  { id: 'p20', category: 'podroze', word: 'MAPA', forbidden: ['Droga', 'Szukać', 'Kraj', 'Papier', 'Nawigacja'] },
  { id: 'p21', category: 'podroze', word: 'LOTNISKO', forbidden: ['Samolot', 'Bagaż', 'Odprawa', 'Pas', 'Start'] },
  { id: 'p22', category: 'podroze', word: 'AUTOSTRADA', forbidden: ['Samochód', 'Szybko', 'Droga', 'Bramki', 'Pasy'] },
  { id: 'p23', category: 'podroze', word: 'WYSPA', forbidden: ['Woda', 'Morze', 'Palma', 'Bezludna', 'Ląd'] },
  { id: 'p24', category: 'podroze', word: 'ZAMEK', forbidden: ['Król', 'Rycerz', 'Wieża', 'Fosa', 'Księżniczka'] },
  { id: 'p25', category: 'podroze', word: 'KOSMOS', forbidden: ['Rakieta', 'Gwiazdy', 'Planety', 'Astronauta', 'Księżyc'] },

  // === EXTRA SPORT I HOBBY (9) ===
  { id: 'sp17', category: 'sport', word: 'TRAMPOLINA', forbidden: ['Skakać', 'Ogród', 'Siatka', 'Sprężyny', 'Wysoko'] },
  { id: 'sp18', category: 'sport', word: 'PING-PONG', forbidden: ['Stół', 'Paletka', 'Piłeczka', 'Siatka', 'Tenis'] },
  { id: 'sp19', category: 'sport', word: 'KAJAK', forbidden: ['Wiosło', 'Rzeka', 'Płynąć', 'Woda', 'Spływ'] },
  { id: 'sp20', category: 'sport', word: 'PUZZLE', forbidden: ['Elementy', 'Układać', 'Obrazek', 'Pudełko', 'Stół'] },
  { id: 'sp21', category: 'sport', word: 'HULAJNOGA', forbidden: ['Kółka', 'Odpychać', 'Kierownica', 'Jeździć', 'Elektryczna'] },
  { id: 'sp22', category: 'sport', word: 'MALOWANIE', forbidden: ['Farby', 'Pędzel', 'Obraz', 'Kolory', 'Kartka'] },
  { id: 'sp23', category: 'sport', word: 'WSPINACZKA', forbidden: ['Ścianka', 'Lina', 'Góry', 'Ręce', 'Wysoko'] },
  { id: 'sp24', category: 'sport', word: 'CHOWANY', forbidden: ['Szukać', 'Liczyć', 'Kryjówka', 'Zabawa', 'Dzieci'] },
  { id: 'sp25', category: 'sport', word: 'MEDAL', forbidden: ['Złoty', 'Wygrana', 'Szyja', 'Zawody', 'Olimpiada'] },

  // === EXTRA ŻYCIE CODZIENNE (9) ===
  { id: 'c17', category: 'codzienne', word: 'CZAJNIK', forbidden: ['Woda', 'Herbata', 'Gotować', 'Gwiazdek', 'Kuchnia'] },
  { id: 'c18', category: 'codzienne', word: 'SŁUCHAWKI', forbidden: ['Uszy', 'Muzyka', 'Dźwięk', 'Telefon', 'Kabel'] },
  { id: 'c19', category: 'codzienne', word: 'KOC', forbidden: ['Ciepły', 'Kanapa', 'Przykryć', 'Miękki', 'Zimno'] },
  { id: 'c20', category: 'codzienne', word: 'NOŻYCZKI', forbidden: ['Ciąć', 'Papier', 'Ostre', 'Palce', 'Szkoła'] },
  { id: 'c21', category: 'codzienne', word: 'DŁUGOPIS', forbidden: ['Pisać', 'Tusz', 'Kartka', 'Szkoła', 'Ołówek'] },
  { id: 'c22', category: 'codzienne', word: 'ŚWIECZKA', forbidden: ['Ogień', 'Wosk', 'Knot', 'Zapalić', 'Światło'] },
  { id: 'c23', category: 'codzienne', word: 'KLAWIATURA', forbidden: ['Komputer', 'Litery', 'Pisać', 'Przyciski', 'Myszka'] },
  { id: 'c24', category: 'codzienne', word: 'HAMAK', forbidden: ['Drzewa', 'Leżeć', 'Bująć', 'Ogród', 'Lato'] },
  { id: 'c25', category: 'codzienne', word: 'KIESZEŃ', forbidden: ['Spodnie', 'Kurtka', 'Schować', 'Ręka', 'Pieniądze'] },

  // === EXTRA POLSKA I KULTURA (9) ===
  { id: 'pl17', category: 'polska', word: 'TATRY', forbidden: ['Góry', 'Rysy', 'Zakopane', 'Najwyższe', 'Szlaki'] },
  { id: 'pl18', category: 'polska', word: 'KRAKÓW', forbidden: ['Wawel', 'Smok', 'Rynek', 'Małopolska', 'Hejnał'] },
  { id: 'pl19', category: 'polska', word: 'WARSZAWA', forbidden: ['Stolica', 'Wisła', 'Syrenka', 'Metro', 'Pałac'] },
  { id: 'pl20', category: 'polska', word: 'ŻUBR', forbidden: ['Puszcza', 'Białowieża', 'Rogi', 'Zwierzę', 'Wielki'] },
  { id: 'pl21', category: 'polska', word: 'MALBORK', forbidden: ['Zamek', 'Krzyżacy', 'Cegła', 'Największy', 'Rycerze'] },
  { id: 'pl22', category: 'polska', word: 'WROCŁAW', forbidden: ['Krasnale', 'Odra', 'Mosty', 'Zoo', 'Dolny Śląsk'] },
  { id: 'pl23', category: 'polska', word: 'HEJNAŁ MARIACKI', forbidden: ['Trąbka', 'Kraków', 'Wieża', 'Godzina', 'Przerwany'] },
  { id: 'pl24', category: 'polska', word: 'MARIA SKŁODOWSKA-CURIE', forbidden: ['Nobel', 'Nauka', 'Chemia', 'Fizyka', 'Rad'] },
  { id: 'pl25', category: 'polska', word: 'PARAWAN', forbidden: ['Plaża', 'Bałtyk', 'Wiatr', 'Piasek', 'Ogradzać'] },

  // === URODZINOWO-KOCIE SPECJAŁY DLA KUBY (KOTULCI) ===
  { id: 'kb1', category: 'sylwester', word: 'TORT URODZINOWY', forbidden: ['Świeczki', 'Słodki', 'Życzenie', 'Dmuchnąć', 'Krem'] },
  { id: 'kb2', category: 'sylwester', word: 'STO LAT', forbidden: ['Śpiewać', 'Urodziny', 'Piosenka', 'Życzenia', 'Impreza'] },
  { id: 'kb3', category: 'zwierzeta', word: 'KOTEK', forbidden: ['Miau', 'Mruczeć', 'Wąsy', 'Mleko', 'Pazury'] },
  { id: 'kb4', category: 'zwierzeta', word: 'DRAPAK DLA KOTA', forbidden: ['Pazury', 'Ostrzyć', 'Słupek', 'Sznurek', 'Mebel'] },
  { id: 'kb5', category: 'filmy', word: 'KOT W BUTACH', forbidden: ['Shrek', 'Kapelusz', 'Szpada', 'Oczy', 'Bajka'] },
  { id: 'kb6', category: 'filmy', word: 'GARFIELD', forbidden: ['Rudy', 'Kot', 'Lazania', 'Leniwy', 'Poniedziałek'] },
];
