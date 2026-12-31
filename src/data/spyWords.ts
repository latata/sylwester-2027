export type SpyCategoryId =
  | 'sylwester'
  | 'filmy'
  | 'jedzenie'
  | 'zwierzeta'
  | 'miejsca'
  | 'sport'
  | 'przedmioty'
  | 'zawody';

export interface SpyCategory {
  id: SpyCategoryId;
  name: string;
  emoji: string;
}

export interface SpyWordEntry {
  id: string;
  category: SpyCategoryId;
  word: string;
  /** Subtle clue shown ONLY to the Spy so they can blend in without knowing the exact word */
  hint: string;
}

export const SPY_CATEGORIES: SpyCategory[] = [
  { id: 'sylwester', name: 'Sylwester i Impreza', emoji: '🎆' },
  { id: 'filmy', name: 'Filmy, Bajki i Gry', emoji: '🎬' },
  { id: 'jedzenie', name: 'Jedzenie i Picie', emoji: '🍕' },
  { id: 'zwierzeta', name: 'Zwierzęta', emoji: '🐾' },
  { id: 'miejsca', name: 'Miejsca i Podróże', emoji: '🗺️' },
  { id: 'sport', name: 'Sport i Zabawa', emoji: '⚽' },
  { id: 'przedmioty', name: 'Przedmioty w Domu', emoji: '🏠' },
  { id: 'zawody', name: 'Zawody i Postacie', emoji: '🧑‍🚀' },
];

export const SPY_WORDS: SpyWordEntry[] = [
  // === SYLWESTER I IMPREZA (22) ===
  { id: 'sy1', category: 'sylwester', word: 'Fajerwerki', hint: 'Rozświetlają nocne niebo' },
  { id: 'sy2', category: 'sylwester', word: 'Szampan', hint: 'Otwiera się z hukiem przy świętowaniu' },
  { id: 'sy3', category: 'sylwester', word: 'Konfetti', hint: 'Lata w powietrzu i trudno je posprzątać' },
  { id: 'sy4', category: 'sylwester', word: 'Zimne ognie', hint: 'Iskierki trzymane w dłoni' },
  { id: 'sy5', category: 'sylwester', word: 'Karaoke', hint: 'Zabawa z mikrofonem i tekstem' },
  { id: 'sy6', category: 'sylwester', word: 'Balon', hint: 'Lekka, nadmuchana dekoracja' },
  { id: 'sy7', category: 'sylwester', word: 'Kula dyskotekowa', hint: 'Wisi pod sufitem i odbija światło' },
  { id: 'sy8', category: 'sylwester', word: 'Północ', hint: 'Najważniejsza chwila na zegarze' },
  { id: 'sy9', category: 'sylwester', word: 'Bal przebierańców', hint: 'Wszyscy wyglądają zupełnie inaczej niż zwykle' },
  { id: 'sy10', category: 'sylwester', word: 'Choinka', hint: 'Pachnie lasem i stoi w salonie' },
  { id: 'sy11', category: 'sylwester', word: 'Bałwan', hint: 'Zimowa postać na podwórku' },
  { id: 'sy12', category: 'sylwester', word: 'Sanki', hint: 'Szybki zjazd z górki zimą' },
  { id: 'sy13', category: 'sylwester', word: 'Kulig', hint: 'Zimowa przejażdżka przez las' },
  { id: 'sy14', category: 'sylwester', word: 'Tort urodzinowy', hint: 'Słodki punkt kulminacyjny z życzeniem' },
  { id: 'sy15', category: 'sylwester', word: 'Prezent', hint: 'Ukryty w kolorowym papierze' },
  { id: 'sy16', category: 'sylwester', word: 'Ognisko', hint: 'Ciepło, iskry i wspólne siedzenie wieczorem' },
  { id: 'sy17', category: 'sylwester', word: 'Kalendarz', hint: 'Zmienia się na nowy każdego stycznia' },
  { id: 'sy18', category: 'sylwester', word: 'Toast', hint: 'Krótka chwila z uniesioną dłonią i życzeniami' },
  { id: 'sy19', category: 'sylwester', word: 'Gry planszowe', hint: 'Stół, rywalizacja i rzucanie kostką' },
  { id: 'sy20', category: 'sylwester', word: 'Kino domowe', hint: 'Wieczór na kanapie przy zgaszonym świetle' },
  { id: 'sy21', category: 'sylwester', word: 'Piniata', hint: 'Trzeba ją rozbić, żeby wysypały się niespodzianki' },
  { id: 'sy22', category: 'sylwester', word: 'Mikołaj', hint: 'Odwiedza domy w grudniu' },

  // === FILMY, BAJKI I GRY (22) ===
  { id: 'fi1', category: 'filmy', word: 'Minecraft', hint: 'Świat zbudowany z kwadratów' },
  { id: 'fi2', category: 'filmy', word: 'Harry Potter', hint: 'Szkoła pełna zaklęć i tajemnic' },
  { id: 'fi3', category: 'filmy', word: 'Shrek', hint: 'Nietypowy bohater mieszkający na odludziu' },
  { id: 'fi4', category: 'filmy', word: 'Spider-Man', hint: 'Skacze między wieżowcami w masce' },
  { id: 'fi5', category: 'filmy', word: 'Król Lew', hint: 'Historia o dorastaniu na afrykańskiej sawannie' },
  { id: 'fi6', category: 'filmy', word: 'Kraina Lodu', hint: 'Zimowa opowieść o dwóch siostrach' },
  { id: 'fi7', category: 'filmy', word: 'Pokemon', hint: 'Kolekcjonowanie niezwykłych stworków' },
  { id: 'fi8', category: 'filmy', word: 'LEGO', hint: 'Małe elementy, z których powstają całe światy' },
  { id: 'fi9', category: 'filmy', word: 'Gwiezdne Wojny', hint: 'Kosmiczna walka dobra ze złem' },
  { id: 'fi10', category: 'filmy', word: 'Kevin sam w domu', hint: 'Świąteczna komedia o sprytnym chłopcu' },
  { id: 'fi11', category: 'filmy', word: 'Minionki', hint: 'Małe, zabawne i bardzo głośne postacie' },
  { id: 'fi12', category: 'filmy', word: 'Batman', hint: 'Tajemniczy obrońca nocnego miasta' },
  { id: 'fi13', category: 'filmy', word: 'Kubuś Puchatek', hint: 'Spokojne przygody przyjaciół w lesie' },
  { id: 'fi14', category: 'filmy', word: 'Mario', hint: 'Słynny bohater skaczący po platformach' },
  { id: 'fi15', category: 'filmy', word: 'Roblox', hint: 'Platforma z tysiącami różnych mini-gier' },
  { id: 'fi16', category: 'filmy', word: 'Monopoly', hint: 'Handel nieruchomościami przy stole' },
  { id: 'fi17', category: 'filmy', word: 'Szachy', hint: 'Strategiczna bitwa na biało-czarnym polu' },
  { id: 'fi18', category: 'filmy', word: 'Toy Story', hint: 'Sekretne życie rzeczy z dziecięcego pokoju' },
  { id: 'fi19', category: 'filmy', word: 'Smerfy', hint: 'Wioska małych mieszkańców w lesie' },
  { id: 'fi20', category: 'filmy', word: 'Bolek i Lolek', hint: 'Klasyczna polska animacja o dwóch braciach' },
  { id: 'fi21', category: 'filmy', word: 'Auta (Cars)', hint: 'Wyścigi, w których bohaterowie mają koła' },
  { id: 'fi22', category: 'filmy', word: 'Reksio', hint: 'Sympatyczny czworonożny bohater starej dobranocki' },

  // === JEDZENIE I PICIE (24) ===
  { id: 'je1', category: 'jedzenie', word: 'Pizza', hint: 'Okrągłe danie dzielone na trójkąty' },
  { id: 'je2', category: 'jedzenie', word: 'Pierogi', hint: 'Tradycyjne polskie danie z nadzieniem' },
  { id: 'je3', category: 'jedzenie', word: 'Sernik', hint: 'Klasyczne ciasto na rodzinne spotkania' },
  { id: 'je4', category: 'jedzenie', word: 'Lody', hint: 'Najlepiej smakują w upalny dzień' },
  { id: 'je5', category: 'jedzenie', word: 'Popcorn', hint: 'Chrupiąca przekąska do oglądania filmu' },
  { id: 'je6', category: 'jedzenie', word: 'Rosół', hint: 'Złocista zupa kojarzona z niedzielą' },
  { id: 'je7', category: 'jedzenie', word: 'Frytki', hint: 'Chrupiące złote paski z dodatkiem soli' },
  { id: 'je8', category: 'jedzenie', word: 'Naleśniki', hint: 'Cienkie placki, które można zwinąć w rulon' },
  { id: 'je9', category: 'jedzenie', word: 'Czekolada', hint: 'Słodka tabliczka dzielona na kostki' },
  { id: 'je10', category: 'jedzenie', word: 'Pączek', hint: 'Okrągły wypiek szczególnie popularny w czwartek' },
  { id: 'je11', category: 'jedzenie', word: 'Bigos', hint: 'Aromatyczne danie gotowane w dużym garnku' },
  { id: 'je12', category: 'jedzenie', word: 'Sushi', hint: 'Małe rolki jedzone pałeczkami' },
  { id: 'je13', category: 'jedzenie', word: 'Hamburger', hint: 'Piętrowa kanapka na ciepło' },
  { id: 'je14', category: 'jedzenie', word: 'Ogórek kiszony', hint: 'Wyrazisty, kwaśny dodatek ze słoika' },
  { id: 'je15', category: 'jedzenie', word: 'Kakao', hint: 'Ciepły, słodki napój na chłodny wieczór' },
  { id: 'je16', category: 'jedzenie', word: 'Arbuz', hint: 'Wielki letni owoc pełen wody' },
  { id: 'je17', category: 'jedzenie', word: 'Gofr', hint: 'Kratkowany deser często jedzony nad morzem' },
  { id: 'je18', category: 'jedzenie', word: 'Spaghetti', hint: 'Długie nitki z sosem, które łatwo pobrudzą koszulkę' },
  { id: 'je19', category: 'jedzenie', word: 'Zapiekanka', hint: 'Chrupiąca podłużna przekąska z pieca' },
  { id: 'je20', category: 'jedzenie', word: 'Oscypek', hint: 'Wędzony przysmak przywożony z gór' },
  { id: 'je21', category: 'jedzenie', word: 'Herbata z cytryną', hint: 'Rozgrzewający napój w kubku' },
  { id: 'je22', category: 'jedzenie', word: 'Truskawki', hint: 'Czerwone owoce wczesnego lata' },
  { id: 'je23', category: 'jedzenie', word: 'Makowiec', hint: 'Zwijane świąteczne ciasto' },
  { id: 'je24', category: 'jedzenie', word: 'Chipsy', hint: 'Głośno chrupią z paczki na imprezie' },

  // === ZWIERZĘTA (22) ===
  { id: 'zw1', category: 'zwierzeta', word: 'Żyrafa', hint: 'Sięga bardzo wysoko w korony drzew' },
  { id: 'zw2', category: 'zwierzeta', word: 'Pingwin', hint: 'Elegancki mieszkaniec zimnych krain' },
  { id: 'zw3', category: 'zwierzeta', word: 'Słoń', hint: 'Potężny olbrzym o świetnej pamięci' },
  { id: 'zw4', category: 'zwierzeta', word: 'Kameleon', hint: 'Mistrz ukrywania się na tle otoczenia' },
  { id: 'zw5', category: 'zwierzeta', word: 'Bóbr', hint: 'Zdolny inżynier mieszkający przy wodzie' },
  { id: 'zw6', category: 'zwierzeta', word: 'Jeż', hint: 'Mały nocny spacerowicz z naturalną zbroją' },
  { id: 'zw7', category: 'zwierzeta', word: 'Delfin', hint: 'Inteligentny i towarzyski akrobata morski' },
  { id: 'zw8', category: 'zwierzeta', word: 'Kangur', hint: 'Skoczny mieszkaniec dalekiego kontynentu' },
  { id: 'zw9', category: 'zwierzeta', word: 'Bocian', hint: 'Wraca z daleka, gdy robi się ciepło' },
  { id: 'zw10', category: 'zwierzeta', word: 'Sowa', hint: 'Cichy łowca aktywny po zmroku' },
  { id: 'zw11', category: 'zwierzeta', word: 'Panda', hint: 'Spokojny miłośnik jednej konkretnej rośliny' },
  { id: 'zw12', category: 'zwierzeta', word: 'Pszczoła', hint: 'Pracowity owad ważny dla całej przyrody' },
  { id: 'zw13', category: 'zwierzeta', word: 'Rekin', hint: 'Szybki drapieżnik w głębinach' },
  { id: 'zw14', category: 'zwierzeta', word: 'Leniwiec', hint: 'Nigdzie mu się nie spieszy i wisi wysoko' },
  { id: 'zw15', category: 'zwierzeta', word: 'Pies', hint: 'Najwierniejszy towarzysz człowieka' },
  { id: 'zw16', category: 'zwierzeta', word: 'Kot', hint: 'Chodzi własnymi ścieżkami i lubi drzemki' },
  { id: 'zw17', category: 'zwierzeta', word: 'Żółw', hint: 'Zawsze nosi swój dom przy sobie' },
  { id: 'zw18', category: 'zwierzeta', word: 'Papuga', hint: 'Kolorowy ptak, który potrafi powtarzać dźwięki' },
  { id: 'zw19', category: 'zwierzeta', word: 'Wielbłąd', hint: 'Wytrzymały wędrowiec gorących terenów' },
  { id: 'zw20', category: 'zwierzeta', word: 'Wiewiórka', hint: 'Zwinna zbieraczka zapasów w parku' },
  { id: 'zw21', category: 'zwierzeta', word: 'Flaming', hint: 'Smukły ptak stojący w płytkiej wodzie' },
  { id: 'zw22', category: 'zwierzeta', word: 'Ośmiornica', hint: 'Sprytne morskie stworzenie o wielu ramionach' },

  // === MIEJSCA I PODRÓŻE (22) ===
  { id: 'mi1', category: 'miejsca', word: 'Plaża', hint: 'Słońce, wypoczynek i dźwięk fal' },
  { id: 'mi2', category: 'miejsca', word: 'Lotnisko', hint: 'Miejsce pełne walizek i tablic z godzinami' },
  { id: 'mi3', category: 'miejsca', word: 'Zakopane', hint: 'Popularny zimowy kierunek na południu Polski' },
  { id: 'mi4', category: 'miejsca', word: 'Paryż', hint: 'Europejska stolica sztuki i słynnej wieży' },
  { id: 'mi5', category: 'miejsca', word: 'Kino', hint: 'Ciemna sala, wielki ekran i wygodne fotele' },
  { id: 'mi6', category: 'miejsca', word: 'ZOO', hint: 'Spacer wśród wybiegów z całego świata' },
  { id: 'mi7', category: 'miejsca', word: 'Park rozrywki', hint: 'Kolejki, emocje i dużo krzyku z radości' },
  { id: 'mi8', category: 'miejsca', word: 'Szkoła', hint: 'Dzwonki, przerwy i spotkania ze znajomymi' },
  { id: 'mi9', category: 'miejsca', word: 'Egipt', hint: 'Starożytne budowle i gorący klimat' },
  { id: 'mi10', category: 'miejsca', word: 'Las', hint: 'Cisza, cień i zapach natury' },
  { id: 'mi11', category: 'miejsca', word: 'Aquapark', hint: 'Zjeżdżalnie i chlapanie przez cały dzień' },
  { id: 'mi12', category: 'miejsca', word: 'Kraków', hint: 'Historyczne miasto z zamkiem i legendą' },
  { id: 'mi13', category: 'miejsca', word: 'Dworzec kolejowy', hint: 'Perony, zapowiedzi z głośników i podróże' },
  { id: 'mi14', category: 'miejsca', word: 'Kosmos', hint: 'Nieskończona przestrzeń pełna gwiazd' },
  { id: 'mi15', category: 'miejsca', word: 'Pizzeria', hint: 'Pachnie tam piecem i roztopionym serem' },
  { id: 'mi16', category: 'miejsca', word: 'Biblioteka', hint: 'Mnóstwo półek i panuje tam cisza' },
  { id: 'mi17', category: 'miejsca', word: 'Stadion', hint: 'Tysiące kibiców i wielkie emocje' },
  { id: 'mi18', category: 'miejsca', word: 'Mazury', hint: 'Kraina wody, żagli i wakacyjnego spokoju' },
  { id: 'mi19', category: 'miejsca', word: 'Wenecja', hint: 'Niezwykłe miasto, gdzie zamiast ulic jest woda' },
  { id: 'mi20', category: 'miejsca', word: 'Kopalnia w Wieliczce', hint: 'Słynna polska atrakcja głęboko pod ziemią' },
  { id: 'mi21', category: 'miejsca', word: 'Japonia', hint: 'Daleki kraj łączący tradycję z nowoczesnością' },
  { id: 'mi22', category: 'miejsca', word: 'Biwak pod namiotem', hint: 'Nocleg blisko natury w śpiworze' },

  // === SPORT I ZABAWA (20) ===
  { id: 'sp1', category: 'sport', word: 'Piłka nożna', hint: 'Najpopularniejsza gra drużynowa na trawie' },
  { id: 'sp2', category: 'sport', word: 'Narty', hint: 'Zimowa prędkość na białym stoku' },
  { id: 'sp3', category: 'sport', word: 'Rower', hint: 'Wyprawa na dwóch kołach' },
  { id: 'sp4', category: 'sport', word: 'Pływanie', hint: 'Ruch w wodzie na długość basenu' },
  { id: 'sp5', category: 'sport', word: 'Siatkówka', hint: 'Odbijanie nad przeszkodą w drużynie' },
  { id: 'sp6', category: 'sport', word: 'Skoki narciarskie', hint: 'Zimowy sport z długim lotem w powietrzu' },
  { id: 'sp7', category: 'sport', word: 'Łyżwy', hint: 'Ślizganie się w kółko po gładkiej tafli' },
  { id: 'sp8', category: 'sport', word: 'Kręgle', hint: 'Rzucanie ciężką kulą do celu' },
  { id: 'sp9', category: 'sport', word: 'Tenis', hint: 'Pojedynek z odbijaniem małej piłki' },
  { id: 'sp10', category: 'sport', word: 'Chowany', hint: 'Klasyczna zabawa w szukanie innych' },
  { id: 'sp11', category: 'sport', word: 'Wędkowanie', hint: 'Cierpliwe czekanie nad wodą' },
  { id: 'sp12', category: 'sport', word: 'Koszykówka', hint: 'Celowanie piłką wysoko nad głowami' },
  { id: 'sp13', category: 'sport', word: 'Deskorolka', hint: 'Jazda i triki na małych kółkach' },
  { id: 'sp14', category: 'sport', word: 'Grzybobranie', hint: 'Jesienny spacer z koszykiem i wypatrywaniem' },
  { id: 'sp15', category: 'sport', word: 'Trampolina', hint: 'Skakanie wysoko w ogrodzie' },
  { id: 'sp16', category: 'sport', word: 'Kajaki', hint: 'Wspólne wiosłowanie po rzece' },
  { id: 'sp17', category: 'sport', word: 'Berek', hint: 'Szybkie bieganie i uciekanie przed jedną osobą' },
  { id: 'sp18', category: 'sport', word: 'Ping-pong', hint: 'Bardzo szybka gra na stole' },
  { id: 'sp19', category: 'sport', word: 'Wspinaczka', hint: 'Droga w górę po chwytach lub skałach' },
  { id: 'sp20', category: 'sport', word: 'Puzzle', hint: 'Cierpliwe układanie wielkiego obrazka' },

  // === PRZEDMIOTY W DOMU (22) ===
  { id: 'pr1', category: 'przedmioty', word: 'Lodówka', hint: 'Często otwierana, nawet gdy nie jesteśmy głodni' },
  { id: 'pr2', category: 'przedmioty', word: 'Odkurzacz', hint: 'Głośny pomocnik podczas porządków' },
  { id: 'pr3', category: 'przedmioty', word: 'Pilot do telewizora', hint: 'Zawsze gdzieś znika na kanapie' },
  { id: 'pr4', category: 'przedmioty', word: 'Budzik', hint: 'Nikt go nie lubi słyszeć o świcie' },
  { id: 'pr5', category: 'przedmioty', word: 'Parasol', hint: 'Ratuje przed przemoknięciem na spacerze' },
  { id: 'pr6', category: 'przedmioty', word: 'Smartfon', hint: 'Mały ekran, który prawie każdy nosi w kieszeni' },
  { id: 'pr7', category: 'przedmioty', word: 'Poduszka', hint: 'Miękka rzecz niezbędna wieczorem' },
  { id: 'pr8', category: 'przedmioty', word: 'Lustro', hint: 'Zawsze pokazuje prawdę, gdy przed nim staniesz' },
  { id: 'pr9', category: 'przedmioty', word: 'Klucze', hint: 'Dzwonią w kieszeni i otwierają wejście' },
  { id: 'pr10', category: 'przedmioty', word: 'Okulary', hint: 'Pomagają widzieć wyraźnie lub chronią przed słońcem' },
  { id: 'pr11', category: 'przedmioty', word: 'Czajnik', hint: 'Szumi w kuchni, zanim wypijesz coś ciepłego' },
  { id: 'pr12', category: 'przedmioty', word: 'Pralka', hint: 'Kręci się w łazience i dba o czystość' },
  { id: 'pr13', category: 'przedmioty', word: 'Latarka', hint: 'Niezastąpiona, gdy zabraknie prądu' },
  { id: 'pr14', category: 'przedmioty', word: 'Plecak', hint: 'Pakujesz go na wycieczkę lub do szkoły' },
  { id: 'pr15', category: 'przedmioty', word: 'Słuchawki', hint: 'Pozwalają odciąć się od hałasu przy muzyce' },
  { id: 'pr16', category: 'przedmioty', word: 'Mikrofalówka', hint: 'Błyskawicznie zamienia zimne w gorące' },
  { id: 'pr17', category: 'przedmioty', word: 'Koc', hint: 'Idealny do przykrycia się podczas filmu' },
  { id: 'pr18', category: 'przedmioty', word: 'Szczoteczka do zębów', hint: 'Używana każdego ranka i wieczora' },
  { id: 'pr19', category: 'przedmioty', word: 'Świeczka', hint: 'Tworzy ciepły nastrój przy stole' },
  { id: 'pr20', category: 'przedmioty', word: 'Walizka', hint: 'Czeka w szafie na kolejny wyjazd' },
  { id: 'pr21', category: 'przedmioty', word: 'Zegar ścienny', hint: 'Cicho odmierza mijające minuty' },
  { id: 'pr22', category: 'przedmioty', word: 'Gitara', hint: 'Instrument, który ożywia spotkania' },

  // === ZAWODY I POSTACIE (20) ===
  { id: 'za1', category: 'zawody', word: 'Astronauta', hint: 'Pracuje bardzo daleko od Ziemi' },
  { id: 'za2', category: 'zawody', word: 'Strażak', hint: 'Rusza na sygnale, gdy pojawia się zagrożenie' },
  { id: 'za3', category: 'zawody', word: 'Kucharz', hint: 'Rządzi w miejscu pełnym zapachów i garnków' },
  { id: 'za4', category: 'zawody', word: 'Detektyw', hint: 'Szuka poszlak i rozwiązuje zagadki' },
  { id: 'za5', category: 'zawody', word: 'Pilot samolotu', hint: 'Spogląda na chmury z samego przodu maszyny' },
  { id: 'za6', category: 'zawody', word: 'Lekarz', hint: 'Pomaga ludziom wrócić do zdrowia' },
  { id: 'za7', category: 'zawody', word: 'Nauczyciel', hint: 'Tłumaczy nowe rzeczy przed tablicą' },
  { id: 'za8', category: 'zawody', word: 'Pirat', hint: 'Dawny awanturnik szukający skarbów na wodzie' },
  { id: 'za9', category: 'zawody', word: 'Magik', hint: 'Zaskakuje publiczność niezwykłymi sztuczkami' },
  { id: 'za10', category: 'zawody', word: 'Weterynarz', hint: 'Opiekuje się chorymi pupilami' },
  { id: 'za11', category: 'zawody', word: 'Policjant', hint: 'Pilnuje porządku i bezpieczeństwa na ulicach' },
  { id: 'za12', category: 'zawody', word: 'Programista', hint: 'Tworzy aplikacje i gry przed ekranem' },
  { id: 'za13', category: 'zawody', word: 'Fotograf', hint: 'Zatrzymuje ważne chwile w kadrze' },
  { id: 'za14', category: 'zawody', word: 'Rycerz', hint: 'Dawny wojownik w ciężkim stroju z zamku' },
  { id: 'za15', category: 'zawody', word: 'Cukiernik', hint: 'Tworzy słodkie dzieła sztuki' },
  { id: 'za16', category: 'zawody', word: 'Piłkarz', hint: 'Biega po murawie przed tysiącami widzów' },
  { id: 'za17', category: 'zawody', word: 'Aktorka / Aktor', hint: 'Wciela się w różne role na scenie lub w kinie' },
  { id: 'za18', category: 'zawody', word: 'Ogrodnik', hint: 'Dba o rośliny, kwiaty i zieleń' },
  { id: 'za19', category: 'zawody', word: 'Kapitan statku', hint: 'Dowodzi załogą podczas rejsu' },
  { id: 'za20', category: 'zawody', word: 'Architekt', hint: 'Rysuje plany budynków, zanim powstaną' },

  // === URODZINOWO-KOCIE SPECJAŁY DLA KUBY (KOTULCI) ===
  { id: 'kb1', category: 'sylwester', word: 'Urodziny', hint: 'Wyjątkowy dzień pełen życzeń i niespodzianek' },
  { id: 'kb2', category: 'sylwester', word: 'Świeczki na torcie', hint: 'Trzeba pomyśleć życzenie, zanim zgasną' },
  { id: 'kb3', category: 'filmy', word: 'Kot w Butach', hint: 'Odważny bajkowy bohater w kapeluszu i z wielkimi oczami' },
  { id: 'kb4', category: 'filmy', word: 'Garfield', hint: 'Rudy łasuch, który nie znosi poniedziałków' },
  { id: 'kb5', category: 'zwierzeta', word: 'Kociak', hint: 'Mały, puszysty i uwielbia gonić za piłeczką' },
];
