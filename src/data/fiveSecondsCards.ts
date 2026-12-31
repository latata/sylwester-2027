export type FiveSecCategoryId =
  | 'rodzinne'
  | 'sylwester'
  | 'kultura'
  | 'kuchnia'
  | 'swiat';

export interface FiveSecCategory {
  id: FiveSecCategoryId;
  name: string;
  emoji: string;
}

export interface FiveSecCard {
  id: string;
  category: FiveSecCategoryId;
  prompt: string;
}

export const FIVE_SEC_CATEGORIES: FiveSecCategory[] = [
  { id: 'rodzinne', name: 'Codzienne i Zabawne', emoji: '😄' },
  { id: 'sylwester', name: 'Sylwester i Zima', emoji: '🎆' },
  { id: 'kultura', name: 'Bajki, Gry i Filmy', emoji: '🎬' },
  { id: 'kuchnia', name: 'Jedzenie i Smaki', emoji: '🍕' },
  { id: 'swiat', name: 'Świat, Polska i Przyroda', emoji: '🌍' },
];

export const FIVE_SEC_CARDS: FiveSecCard[] = [
  // === CODZIENNE I ZABAWNE (30) ===
  { id: 'r1', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które można znaleźć w plecaku' },
  { id: 'r2', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które robisz zaraz po przebudzeniu' },
  { id: 'r3', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które łatwo zgubić w domu' },
  { id: 'r4', category: 'rodzinne', prompt: 'Wymień 3 powody, żeby się spóźnić' },
  { id: 'r5', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które są okrągłe' },
  { id: 'r6', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które mają kółka' },
  { id: 'r7', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które działają na prąd' },
  { id: 'r8', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które zakładasz, gdy pada deszcz' },
  { id: 'r9', category: 'rodzinne', prompt: 'Wymień 3 przedmioty w łazience' },
  { id: 'r10', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które można otworzyć' },
  { id: 'r11', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które są miękkie' },
  { id: 'r12', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które wydają głośny dźwięk' },
  { id: 'r13', category: 'rodzinne', prompt: 'Wymień 3 gry planszowe lub karciane' },
  { id: 'r14', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które zabierasz na wakacje' },
  { id: 'r15', category: 'rodzinne', prompt: 'Wymień 3 słowa na literę „S”' },
  { id: 'r16', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które są koloru niebieskiego' },
  { id: 'r17', category: 'rodzinne', prompt: 'Wymień 3 zawody, w których nosi się mundur lub strój służbowy' },
  { id: 'r18', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które świecą w ciemności' },
  { id: 'r19', category: 'rodzinne', prompt: 'Wymień 3 sporty, w których używa się piłki' },
  { id: 'r20', category: 'rodzinne', prompt: 'Wymień 3 instrumenty muzyczne' },
  { id: 'r21', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, na których można siedzieć' },
  { id: 'r22', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które mają przyciski' },
  { id: 'r23', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które znajdziesz na biurku' },
  { id: 'r24', category: 'rodzinne', prompt: 'Wymień 3 sposoby na nudę bez telefonu' },
  { id: 'r25', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które pachną naprawdę ładnie' },
  { id: 'r26', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które można kupić w kiosku lub sklepie osiedlowym' },
  { id: 'r27', category: 'rodzinne', prompt: 'Wymień 3 polskie imiona na literę „M”' },
  { id: 'r28', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które latają w powietrzu' },
  { id: 'r29', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, z których można coś zbudować' },
  { id: 'r30', category: 'rodzinne', prompt: 'Wymień 3 rzeczy, które robi się w weekend' },

  // === SYLWESTER I ZIMA (24) ===
  { id: 'sy1', category: 'sylwester', prompt: 'Wymień 3 rzeczy kojarzące się z Sylwestrem' },
  { id: 'sy2', category: 'sylwester', prompt: 'Wymień 3 popularne postanowienia noworoczne' },
  { id: 'sy3', category: 'sylwester', prompt: 'Wymień 3 sporty zimowe' },
  { id: 'sy4', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które zakładasz, gdy jest mróz' },
  { id: 'sy5', category: 'sylwester', prompt: 'Wymień 3 życzenia, które składasz w Nowy Rok' },
  { id: 'sy6', category: 'sylwester', prompt: 'Wymień 3 świąteczne potrawy z Wigilii' },
  { id: 'sy7', category: 'sylwester', prompt: 'Wymień 3 ozdoby na choinkę' },
  { id: 'sy8', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które można zrobić ze śniegu' },
  { id: 'sy9', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które strzelają, świecą lub błyszczą' },
  { id: 'sy10', category: 'sylwester', prompt: 'Wymień 3 znane kolędy lub piosenki świąteczne' },
  { id: 'sy11', category: 'sylwester', prompt: 'Wymień 3 przekąski na imprezę sylwestrową' },
  { id: 'sy12', category: 'sylwester', prompt: 'Wymień 3 zimowe miesiące lub święta w roku' },
  { id: 'sy13', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które rozgrzewają zimą' },
  { id: 'sy14', category: 'sylwester', prompt: 'Wymień 3 pomysły na prezent pod choinkę' },
  { id: 'sy15', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które robi się o północy w Sylwestra' },
  { id: 'sy16', category: 'sylwester', prompt: 'Wymień 3 zwierzęta żyjące w zimnych krajach' },
  { id: 'sy17', category: 'sylwester', prompt: 'Wymień 3 powody, żeby lubić zimę' },
  { id: 'sy18', category: 'sylwester', prompt: 'Wymień 3 rzeczy, za które przebrałbyś się na bal karnawałowy' },
  { id: 'sy19', category: 'sylwester', prompt: 'Wymień 3 hity, przy których świetnie się tańczy' },
  { id: 'sy20', category: 'sylwester', prompt: 'Wymień 3 górskie miejscowości w Polsce' },
  { id: 'sy21', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które trzeba zrobić przed przyjściem gości' },
  { id: 'sy22', category: 'sylwester', prompt: 'Wymień 3 gry lub zabawy na domówkę rodzinną' },
  { id: 'sy23', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które dzieją się w styczniu' },
  { id: 'sy24', category: 'sylwester', prompt: 'Wymień 3 kolory fajerwerków' },

  // === BAJKI, GRY I FILMY (24) ===
  { id: 'k1', category: 'kultura', prompt: 'Wymień 3 bajki Disneya lub Pixara' },
  { id: 'k2', category: 'kultura', prompt: 'Wymień 3 superbohaterów' },
  { id: 'k3', category: 'kultura', prompt: 'Wymień 3 gry komputerowe lub na konsolę' },
  { id: 'k4', category: 'kultura', prompt: 'Wymień 3 postacie z „Shreka” lub „Kubuś Puchatek”' },
  { id: 'k5', category: 'kultura', prompt: 'Wymień 3 rzeczy, które można zrobić w Minecrafcie' },
  { id: 'k6', category: 'kultura', prompt: 'Wymień 3 filmy, które ogląda się w Święta' },
  { id: 'k7', category: 'kultura', prompt: 'Wymień 3 polskie bajki z dawnych lat' },
  { id: 'k8', category: 'kultura', prompt: 'Wymień 3 czarodziejów lub magiczne stworzenia' },
  { id: 'k9', category: 'kultura', prompt: 'Wymień 3 słynne zwierzęta z bajek' },
  { id: 'k10', category: 'kultura', prompt: 'Wymień 3 postacie z „Harry’ego Pottera”' },
  { id: 'k11', category: 'kultura', prompt: 'Wymień 3 seriale lub programy telewizyjne' },
  { id: 'k12', category: 'kultura', prompt: 'Wymień 3 piosenkarzy lub zespoły z Polski' },
  { id: 'k13', category: 'kultura', prompt: 'Wymień 3 rzeczy, które kojarzą się z kinem' },
  { id: 'k14', category: 'kultura', prompt: 'Wymień 3 znane baśnie (np. Kopciuszek...)' },
  { id: 'k15', category: 'kultura', prompt: 'Wymień 3 klocki lub popularne zabawki' },
  { id: 'k16', category: 'kultura', prompt: 'Wymień 3 książki lub lektury szkolne' },
  { id: 'k17', category: 'kultura', prompt: 'Wymień 3 słynnych sportowców z Polski' },
  { id: 'k18', category: 'kultura', prompt: 'Wymień 3 rzeczy, które mają piraci' },
  { id: 'k19', category: 'kultura', prompt: 'Wymień 3 gatunki filmowe' },
  { id: 'k20', category: 'kultura', prompt: 'Wymień 3 znane Pokemony albo postacie z gier' },
  { id: 'k21', category: 'kultura', prompt: 'Wymień 3 supermoce, które chciałbyś mieć' },
  { id: 'k22', category: 'kultura', prompt: 'Wymień 3 złoczyńców z bajek lub filmów' },
  { id: 'k23', category: 'kultura', prompt: 'Wymień 3 aplikacje na telefon' },
  { id: 'k24', category: 'kultura', prompt: 'Wymień 3 znane polskie komedie' },

  // === JEDZENIE I SMAKI (26) ===
  { id: 'j1', category: 'kuchnia', prompt: 'Wymień 3 składniki na pizzę' },
  { id: 'j2', category: 'kuchnia', prompt: 'Wymień 3 polskie zupy' },
  { id: 'j3', category: 'kuchnia', prompt: 'Wymień 3 owoce koloru czerwonego' },
  { id: 'j4', category: 'kuchnia', prompt: 'Wymień 3 rzeczy, które teraz mogą być w lodówce' },
  { id: 'j5', category: 'kuchnia', prompt: 'Wymień 3 smaki lodów' },
  { id: 'j6', category: 'kuchnia', prompt: 'Wymień 3 rodzaje ciast' },
  { id: 'j7', category: 'kuchnia', prompt: 'Wymień 3 warzywa, które rosną pod ziemią' },
  { id: 'j8', category: 'kuchnia', prompt: 'Wymień 3 rzeczy, które jesz na śniadanie' },
  { id: 'j9', category: 'kuchnia', prompt: 'Wymień 3 słodycze ze sklepu' },
  { id: 'j10', category: 'kuchnia', prompt: 'Wymień 3 rzeczy, które można położyć na kanapkę' },
  { id: 'j11', category: 'kuchnia', prompt: 'Wymień 3 rodzaje pierogów (nadzienia)' },
  { id: 'j12', category: 'kuchnia', prompt: 'Wymień 3 przyprawy w kuchni' },
  { id: 'j13', category: 'kuchnia', prompt: 'Wymień 3 gorące napoje' },
  { id: 'j14', category: 'kuchnia', prompt: 'Wymień 3 potrawy z ziemniaków' },
  { id: 'j15', category: 'kuchnia', prompt: 'Wymień 3 włoskie potrawy' },
  { id: 'j16', category: 'kuchnia', prompt: 'Wymień 3 rzeczy, które są kwaśne' },
  { id: 'j17', category: 'kuchnia', prompt: 'Wymień 3 naczynia lub sztućce w kuchni' },
  { id: 'j18', category: 'kuchnia', prompt: 'Wymień 3 owoce egzotyczne' },
  { id: 'j19', category: 'kuchnia', prompt: 'Wymień 3 dania, które je się rękami' },
  { id: 'j20', category: 'kuchnia', prompt: 'Wymień 3 produkty mleczne' },
  { id: 'j21', category: 'kuchnia', prompt: 'Wymień 3 rodzaje pieczywa' },
  { id: 'j22', category: 'kuchnia', prompt: 'Wymień 3 sosy do jedzenia' },
  { id: 'j23', category: 'kuchnia', prompt: 'Wymień 3 rzeczy, które smażysz na patelni' },
  { id: 'j24', category: 'kuchnia', prompt: 'Wymień 3 rodzaje makaronu' },
  { id: 'j25', category: 'kuchnia', prompt: 'Wymień 3 rzeczy, które chrupią podczas jedzenia' },
  { id: 'j26', category: 'kuchnia', prompt: 'Wymień 3 rodzaje orzechów lub bakalii' },

  // === ŚWIAT, POLSKA I PRZYRODA (28) ===
  { id: 's1', category: 'swiat', prompt: 'Wymień 3 polskie miasta nad morzem' },
  { id: 's2', category: 'swiat', prompt: 'Wymień 3 rzeki w Polsce' },
  { id: 's3', category: 'swiat', prompt: 'Wymień 3 kraje graniczące z Polską' },
  { id: 's4', category: 'swiat', prompt: 'Wymień 3 europejskie stolice' },
  { id: 's5', category: 'swiat', prompt: 'Wymień 3 zwierzęta żyjące w Afryce' },
  { id: 's6', category: 'swiat', prompt: 'Wymień 3 ptaki, które można spotkać w Polsce' },
  { id: 's7', category: 'swiat', prompt: 'Wymień 3 planety Układu Słonecznego' },
  { id: 's8', category: 'swiat', prompt: 'Wymień 3 drzewa rosnące w polskim lesie' },
  { id: 's9', category: 'swiat', prompt: 'Wymień 3 zwierzęta mieszkające w wodzie' },
  { id: 's10', category: 'swiat', prompt: 'Wymień 3 polskie miasta na literę „K” lub „W”' },
  { id: 's11', category: 'swiat', prompt: 'Wymień 3 rasy psów' },
  { id: 's12', category: 'swiat', prompt: 'Wymień 3 zjawiska pogodowe' },
  { id: 's13', category: 'swiat', prompt: 'Wymień 3 kontynenty' },
  { id: 's14', category: 'swiat', prompt: 'Wymień 3 środki transportu' },
  { id: 's15', category: 'swiat', prompt: 'Wymień 3 kwiaty' },
  { id: 's16', category: 'swiat', prompt: 'Wymień 3 zwierzęta z gospodarstwa (wsi)' },
  { id: 's17', category: 'swiat', prompt: 'Wymień 3 owady' },
  { id: 's18', category: 'swiat', prompt: 'Wymień 3 kraje, gdzie jest bardzo ciepło' },
  { id: 's19', category: 'swiat', prompt: 'Wymień 3 rodzaje grzybów' },
  { id: 's20', category: 'swiat', prompt: 'Wymień 3 zwierzęta, które szybko biegają' },
  { id: 's21', category: 'swiat', prompt: 'Wymień 3 znane budowle na świecie' },
  { id: 's22', category: 'swiat', prompt: 'Wymień 3 pasma górskie w Polsce lub na świecie' },
  { id: 's23', category: 'swiat', prompt: 'Wymień 3 dinozaury albo prehistoryczne zwierzęta' },
  { id: 's24', category: 'swiat', prompt: 'Wymień 3 języki obce' },
  { id: 's25', category: 'swiat', prompt: 'Wymień 3 marki samochodów' },
  { id: 's26', category: 'swiat', prompt: 'Wymień 3 zwierzęta w paski lub kropki' },
  { id: 's27', category: 'swiat', prompt: 'Wymień 3 polskie województwa lub krainy (np. Mazury...)' },
  { id: 's28', category: 'swiat', prompt: 'Wymień 3 rzeczy, które znajdziesz na plaży' },

  // === URODZINOWO-KOCIE SPECJAŁY DLA KUBY (KOTULCI) ===
  { id: 'kb1', category: 'sylwester', prompt: 'Wymień 3 rzeczy, które kojarzą się z urodzinami' },
  { id: 'kb2', category: 'sylwester', prompt: 'Wymień 3 super życzenia urodzinowe dla Kuby (Kotulci)!' },
  { id: 'kb3', category: 'swiat', prompt: 'Wymień 3 rzeczy, które uwielbiają kotki' },
  { id: 'kb4', category: 'kultura', prompt: 'Wymień 3 słynne koty z bajek, filmów lub gier' },
  { id: 'kb5', category: 'rodzinne', prompt: 'Wymień 3 imiona idealne dla małego kotka' },
];
