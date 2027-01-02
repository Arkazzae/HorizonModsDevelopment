<!-- intro f57028bf -->
Łów w Overworldzie, w lawie Netheru, a nawet w pustce pod Endem. Angler dodaje minigrę wędkarską, 12 wędek i album z 33 gatunkami. Z modem [Deepwild](../deepwild) łowisz też w kwasie, a w albumie są cztery gatunki więcej. Interfejs działa po angielsku i po polsku.

![Łowienie o wschodzie słońca z pomostu obok stołu wędkarskiego, z modem Skyreach](../../docs/angler.webp)

<!-- your-first-catch 6882d6a3 -->
## Pierwsza ryba

1. Weź do głównej ręki zwykłą lub bambusową wędkę. Jeśli chcesz, włóż przynętę do drugiej ręki. Kliknij prawym przyciskiem, żeby zarzucić. Rzut w odpowiednie łowisko zużywa jedną pasującą przynętę.
2. Gdy pojawi się wykrzyknik, kliknij prawym przyciskiem jeszcze raz, żeby zaciąć. Trzymaj **Użyj**, żeby zwijać żyłkę. Gdy napięcie rośnie, puść na chwilę. Przy zbyt luźnej żyłce ryba ucieknie, a zbyt napięta pęknie.
3. Pierwsza ryba otwiera album. Użyj albumu ryb albo kliknij prawym przyciskiem tablicę rekordów. Kliknij nagłówek, żeby przełączyć się między swoimi rybami a rekordami świata. Strony przewracasz na dole. Brakujące wpisy podpowiadają, gdzie łowić.
4. Powieś tablicę na pełnej ścianie bloku. Co pięć sekund pokazuje kolejny rekord, imię wędkarza i długość ryby. Tablice obok siebie pokazują różne rekordy.

Przy braniu spławik błyska i zanurza się. Inni gracze widzą na wodzie zwykły spławik.

<!-- recipes e2aee191 -->
## Receptury

Składniki układaj w dowolnej kolejności.

| Wynik | Składniki |
| --- | --- |
| Wędka bambusowa | 3 bambusy, 2 nici |
| 6 × Przynęta rybaka | Pszenica, zgniłe mięso |
| Album ryb | Książka, nić |
| Stół wędkarski | 4 świerkowe deski, 2 sztabki miedzi, 1 sztabka żelaza |
| Tablica rekordów | 4 świerkowe deski, 3 dębowe tabliczki, 1 sztabka żelaza |
| Mocniejsza żyłka | 3 nici, 1 sztabka miedzi |
| Ostrzejszy haczyk | 2 sztabki żelaza |
| Lepszy kołowrotek | 3 sztabki miedzi, 1 sztabka żelaza |
| Wędka chitynowa, z modem Deepwild | Wędka, 2 płytki chityny z Wylęgarni, szpon ryjca, gruczoł kwasu |

<!-- workbench-and-progression 916e33ad -->
## Stół wędkarski i postępy

Do kolejnych etapów stołu liczą się tylko pierwsze 24 gatunki. Każdy gatunek liczy się raz, a wymagania się sumują. W trybie kreatywnym masz od razu wszystkie wędki.

| Etap | Wymagania albumu | Pola na ulepszenia | Maks. poziom części |
| --- | --- | ---: | ---: |
| Pierwszy rzut | Początek | 0 | 0 |
| Warsztat | 3 różne gatunki z Overworldu | 2 | I |
| Nether | Łącznie 7 gatunków z Overworldu | 4 | II |
| Woda Endu | 3 gatunki z Netheru | 5 | III |
| Pustka | Piernikowy węgorz i koi pustki z wody Endu | 6 | III |

Stół ma dwie karty. **Nowa wędka** pokazuje wszystkie receptury ze statystykami, nawet jeśli nie masz wędki. Brakujące składniki są czerwone, a kłódka oznacza wędki, które wymagają więcej gatunków w albumie. Lepsze modele zużywają zwykłą wędkę. Jeśli masz ich w ekwipunku kilka, kliknij tę, którą chcesz zużyć. **Wykonaj** wkłada nową wędkę na jej miejsce. Nowa wędka zachowuje zamontowane części, zaklęcia i własną nazwę. Zwykłe receptury ze stołu rzemieślniczego nadal działają.

W karcie **Ulepszanie wędki** wybierz wędkę na górze lub w ekwipunku i klikaj części w ekwipunku, żeby je dodać. Każdy poziom kosztuje jedną część i jedno pole. Kliknij zamontowaną część, żeby zdjąć jeden poziom. **Zamontuj** zatwierdza zmianę i oddaje zdjęte części. Żeby ją anulować, zmień wędkę lub zamknij okno. Premie liczą się od podstawowych statystyk.

Host trzyma kopię każdego niepustego albumu w folderze świata, w `horizon-mod-data/angler/albums-v1/<uuid>.dat`. Po złowieniu ryby, przy logowaniu, zmianie wymiaru i odrodzeniu Angler porównuje dane gracza z tą kopią i dla każdego gatunku zostawia większą liczbę i dłuższą rybę. Jeśli cofasz dane gracza, przywróć oba pliki razem. Gdy kopia się nie uda, album i tak się aktualizuje, a host zapisuje błąd w dzienniku. Nowy warunek osiągnięcia czeka wtedy do następnego logowania z zapisaną rybą.

Przy logowaniu i zmianie wymiaru host ostrzega, jeśli zaliczony warunek z albumu nadal nie ma swojej ryby. Warunki nie przechowują liczby ani długości ryb. Starsze brakujące wpisy odzyskaj ze sprawdzonej kopii.

<!-- fishing-spots-and-enchantments 1f4e538e -->
## Łowiska i zaklęcia

To, jaka ryba może wziąć, zależy od biomu, w którym pływa spławik.

| Łowisko | Wędki | Przynęta |
| --- | --- | --- |
| Woda w Overworldzie | Zwykła, bambusowa, wzmocniona, korkowa, złocona, głębinowa, lodowa | Przynęta rybaka, świecące jagody, surowy dorsz |
| Lawa w Netherze | Szkarłatna, spaczona, netherytowa | Netherowa brodawka, magmowy krem, spaczony grzyb |
| Kwas w gnieździe robali, z modem Deepwild | Chitynowa | Surowa larwa, gruczoł kwasu, mleczko matki |
| Woda w Endzie | Perłowa | Owoc refrenusu, enderperła |
| Pustka w Endzie | Wędka pustki | Owoc refrenusu, enderperła |

Zabierz do Endu wodę. Węgorza złowisz na głównej wyspie, a koi na zewnętrznych. Gdy masz oba gatunki, zarzuć wędkę pustki za krawędź, tam, gdzie pod spławikiem nie ma żadnych bloków.

Cztery stopnie rzadkości mają wagi 48, 24, 8 i 1. Łup inny niż ryby to 20% puli. Przynęta podwaja wagę pasujących ryb. Na wędkach działają `lure`, `luck_of_the_sea`, `unbreaking`, `mending` i `vanishing_curse`. Możesz też wyłowić książki z dwiema specjalizacjami, które się wykluczają.

- **Wyławianie I** zwiększa wagę jednego brakującego wpisu o 50%.
- **Trofeista I** daje 25% szans, że długość wylosuje się dwa razy i zostanie lepszy wynik w granicach gatunku.

<!-- acid-lakes a9b7f17f -->
### Jeziora kwasu

![Hol ryby z jeziora kwasu wędką chitynową, na drugim brzegu jaja robali i brama Odźwiernego](../../docs/angler-acid.webp)

Tylko wędka chitynowa wytrzymuje kwas [Wylęgarni](../deepwild#brood-warrens). Wymaga etapu Warsztat. Ryby biorą na nią o 6% szybciej, a na luźnej żyłce trzymają się o 12% dłużej. Żyją tylko w jeziorach gniazda, więc w kwasie wylanym gdzie indziej nic nie pływa.

| Zdobycz | Gdzie | Przynęta |
| --- | --- | --- |
| Kiszony karp | Dowolne jezioro w gnieździe | Surowa larwa |
| Ościak | Dowolne jezioro w gnieździe | Gruczoł kwasu |
| Pijawa Matki | Tylko jeziora w sali Matki robali | Mleczko matki |

Pijawa jest rzadka i dorasta do 2,4 metra. Zjedz ją, a dostaniesz Regenerację II na dziesięć sekund. Zamiast ryby możesz też wyciągnąć kule szlamu, gruczoły kwasu, płytki chityny z Wylęgarni, mleczko matki lub zaklętą książkę.

<!-- fish-of-the-seas-and-caves f481b073 -->
## Ryby mórz i jaskiń

Ostatnie dziewięć wpisów w albumie to dorsz, łosoś, ryba tropikalna, rozdymka i pięć gatunków z otwartego morza i jaskiń. Album uzupełnia tylko ryba złowiona wędką, nawet jeśli ten sam przedmiot wypada z moba. Każda wyciągnięta ryba liczy się też do pozycji **Złowionych ryb** w statystykach gry. Ryby z gry zachowują swoje ID.

| Gatunek | Gdzie zarzucić | Przynęta |
| --- | --- | --- |
| Rekin polarny | Głęboki zimny ocean | Surowy dorsz |
| Zębacz | Zimny ocean | Surowy dorsz |
| Żabnica | Głęboki ocean | Świecące jagody |
| Świecąca rybka | Letni ocean nocą | Świecące jagody |
| Ślepa rybka | Woda w ciemnej jaskini poza oceanami | Przynęta rybaka |

Delfiny i łodziki jedzą każdą rybę z modu Angler. Husky z modu [Snowbound](../snowbound) jedzą surowe.

<!-- divers-pickaxe 725fd1e1 -->
### Kilof nurka

Z każdym wyciągniętym rekinem polarnym dostajesz też **Ząb rekina**. Z dwóch zębów, żelaznego kilofa i odłamka pryzmarynu zrobisz **Kilof nurka**. Kopie pod wodą tak szybko jak na lądzie i przyjmuje zwykłe zaklęcia kilofa. Naprawisz go zębem na kowadle.

<!-- optional-integrations 2005a39b -->
## Współpraca z innymi modami

- [Deepwild](../deepwild) dodaje jeziora kwasu z trzema gatunkami, wędkę do nich i jaskiniowe rośliny, które przyciągają niektóre ryby.
- Z modem [Food & Festivities](../foodandfestivities) upieczesz zębacza, podasz karpia wigilijnego na półmisku i ugotujesz zupę rybną z miętusa.
- [Wardrobe](../wardrobe) dodaje strój rybaka. Spławik przy jego pasie znika, gdy trzymasz wędkę w którejkolwiek ręce.
