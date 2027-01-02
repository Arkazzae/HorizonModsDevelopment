<!-- intro bbfc71e7 -->
Natywny mod do Horizon z 58 potrawami i napojami, stołem kuchennym, piecem
z miedzianym garnkiem, termosem, dziennikiem smakosza, ośmioma uprawami, drzewkiem cytrynowym
i palmą daktylową. Zainstaluj go na hoście i u każdego gracza. Otwórz zakładkę
**Jedzenie i święta** w ekwipunku trybu kreatywnego albo wytwórz wyposażenie w trybie przetrwania.

![Garnek barszczu bulgocze na piecu obok stołu kuchennego, pod oknem o zmierzchu](../../docs/foodandfestivities.webp)

*Zrzut ekranu z Horizon z modami [Skyreach](../skyreach) i [Furniture & Decor](../furnitureanddecor).*

<!-- food-journal 62179599 -->
## Dziennik smakosza

Połącz książkę i jabłko w dowolnym miejscu pola wytwarzania, a dostaniesz
**Dziennik smakosza**. Kliknij nim prawym przyciskiem, trzymając go w dowolnej ręce,
żeby zacząć czytać. Zamkniesz go klawiszem **Esc**. Każdy egzemplarz pokazuje postępy
tego, kto go akurat czyta. Najedź na danie lub ostatni posiłek, a zobaczysz nazwę,
wartości odżywcze i miejsce, gdzie to znaleźć lub przyrządzić. Złota gwiazdka oznacza
potrawy, których jeszcze nie znasz, także wśród przepisów w kuchni.

- Górne strzałki, **Tab** oraz klawisze strzałek **w górę** i **w dół** przełączają działy: cała
  kolekcja, potrawy do odkrycia, przepisy kuchenne, napoje i zupy, ryby oraz propozycje
  na cztery pory roku. Wszystkie pory roku są dostępne przez cały rok.
- Dolne strzałki, klawisze strzałek **w lewo** i **w prawo** oraz kółko myszy przewracają strony. Ostatnie
  posiłki są ułożone od najnowszego, razem z powtórkami.
- Za 5, 10, 20, 35 i 50 różnych potraw dostajesz po **jednym dodatkowym sercu
  maksymalnego zdrowia**. Odkrycia i ostatnie posiłki przetrwają śmierć i ponowne
  wejście do gry. Zdobyte serce nie leczy i nie zmienia zdrowia, z którym wstajesz
  po ratunku w Lifeline.

Host zapisuje każdy zjedzony posiłek według ID przedmiotu. Liczą się potrawy z samej
gry, ryby z modu Angler i przedmioty z innych modów, które mają komponenty jedzenia
i spożywania. Siarkowy napar też się liczy, choć nie daje punktów głodu. Mikstury,
mleko i Cukierek bez końca się nie liczą. Odkrywać można także w trybie kreatywnym.
Dziennik mieści do 512 odkryć z ID do 120 bajtów, razem z wpisami z modów, których
już nie masz. Licznik kolekcji pokazuje potrawy dostępne teraz. Do serc liczą się
wszystkie zapisane odkrycia.

Apetyt zmienia **nasycenie**. Punkty głodu odzyskujesz zawsze w całości. Potrawa
zjedzona raz, dwa razy albo co najmniej trzy razy w ostatnich dziesięciu posiłkach
daje 90%, 75% lub 60% zwykłego nasycenia. Po pięciu różnych posiłkach z rzędu coś,
czego nie było wśród ostatnich dziesięciu, daje 105%. Pozostałe posiłki dają 100%.
Gra ogranicza nasycenie do obecnego poziomu głodu. Opisy w ekwipunku pokazują
wartości bez tego limitu.

W **Opcje → Mody → Food & Festivities → Konfiguracja** włączysz lub wyłączysz u siebie
wartości odżywcze w opisach, gwiazdki w kuchni i animację zdobycia serca.
Host może edytować `config/foodandfestivities/server.toml` po pierwszym otwarciu
świata. Potem trzeba uruchomić świat lub serwer ponownie. Oba ustawienia mają na
początku wartość `true`. Ustaw `appetite = false`, żeby nasycenie działało jak
w zwykłej grze, albo `rewards = false`, żeby wyłączyć dodatkowe zdrowie. Postępy
zostają w obu przypadkach.

<!-- optional-angler-ingredients bc1bf27f -->
## Dodatkowe składniki z modem Angler

Pieczona ryba zawsze przyjmuje surowego dorsza lub łososia. Z modem [Angler](../angler) w to samo miejsce pasują też zębacz, srebrny śledź, sielawa, miętus, karp wigilijny, pstrąg tęczowy, lodowy szczupak, lipień polarny i lukrowany karaś. Przepis zużywa jedną rybę, najpierw te z samej gry. Najedź na składnik, żeby zobaczyć, co możesz dać.

<!-- two-meals-with-fish 9f2e9619 -->
### Dwa dania z ryb

* **Ryba z warzywami**: upiecz rybę, pieczonego ziemniaka i marchewkę, dodaj miskę. Z modem Angler nadają się też karp wigilijny, pstrąg tęczowy i lukrowany karaś.
* **Zupa rybna**: ugotuj rybę, marchewkę i wiadro mleka. Z modem Angler nadają się też miętus, zębacz i srebrny śledź.

Oba przepisy przyjmują surowego dorsza lub łososia. Po gotowaniu wiadro do ciebie wraca.

Przepisy z miską zużywają jedną na porcję. Do zup potrzebujesz jej dopiero wtedy,
gdy nabierasz porcję [z garnka](#the-copper-pot). Odzyskasz ją, gdy skończysz jeść.

<!-- dishes-from-the-garden 2c3eed4c -->
## Dania z ogrodu

Wszystko tutaj powstaje z [upraw z tego modu](#growing-ingredients) i ze składników
z samej gry.

| Danie | Stacja | Składniki | Warto wiedzieć |
| --- | --- | --- | --- |
| Pomidorowa | Piec, gotowanie | 3 pomidory, pszenica, marchewka | +20 ciepła |
| Bigos | Piec, gotowanie | 2 kapusty, pieczony schab, grzyb | Bardzo syci, +30 ciepła |
| Gołąbki | Piec, pieczenie | Kapusta, ryż, pieczony schab, pomidor, miska | Bardzo sycą |
| Ryż z truskawkami | Stół | Ryż, 2 truskawki, mleko, miska | |
| Pizza | Piec, pieczenie | 3 pszenice, 2 pomidory, mleko | Cztery kawałki dla wszystkich przy stole |
| Pieczona kukurydza | Piec, pieczenie | Kukurydza | |
| Popcorn | Piec, smażenie | Kukurydza, miska | Zjadasz go dwa razy szybciej |
| Koktajl truskawkowy | Stół | 2 truskawki, mleko, cukier, szklana butelka | Chłodzi w upale |
| Lemoniada | Stół | 2 cytryny, cukier, butelka wody | Chłodzi w upale |

Pomidorowa i bigos zostają [w garnku](#the-copper-pot). Pizzę postaw i kliknij, żeby zjeść
kawałek, tak jak przy cieście. Całą możesz zniszczyć i zabrać z powrotem. Grzanie
i chłodzenie działa z modem [Weatherfront](../weatherfront).

<!-- polar-kitchen 7e433425 -->
## Kuchnia polarna

Stół i piec pokazują te przepisy, gdy są dostępne składniki z [Deepwild](../deepwild).
W zupie lodowcowej, pierogach i karmie dla husky surowy dorsz lub łosoś zastąpi
odpowiednią rybę z modu Angler.

| Danie | Stacja | Składniki | Działanie |
| --- | --- | --- | --- |
| Zupa lodowcowa | Piec, gotowanie | Miętus, mleko, marchewka, zarodniki Kriokokonu | +35 ciepła |
| Pierogi polarnika | Stół | 2 pszenice, jajko, lodowy szczupak, lodowa paproć, miska | Wychładzasz się o 25% wolniej przez 5 min |
| Napar echokwiatu | Piec, gotowanie | Pręcik Echokwiatu, butelka miodu, butelka wody | Lód echa sięga na 12 bloków przez 2 min |
| Szronowa drożdżówka | Piec, pieczenie | 2 pszenice, cukier, nasiona szronowej mimozy, słodkie jagody | Regeneracja I przez 8 s |
| Lodowe naleśniki | Piec, smażenie | Pszenica, jajko, mleko, syrop, kwiat mrozu, miska | Lepsza przyczepność pieszo przez 90 s |
| Polarny sorbet | Stół | Ananas, mięta, syrop, płatek Serca zimy, miska | Ognioodporność przez 60 s |
| 2 kandyzowane wachlarze | Piec, gotowanie | Brzeg lodowego wachlarza, butelka miodu, cukier | O połowę mniejsze obrażenia od upadku przez 45 s |
| 4 landrynki rezonansowe | Stół | Cukier, pyłek Echokwiatu | Noktowizja przez 45 s |
| Roladki z paproci | Stół | 2 pędy paproci, surowy dorsz lub łosoś, pszenica, miska | Ciche kroki przez 2 min |
| Sok z Pnączaka | Piec, gotowanie | Owoc Pnączaka, cukier, butelka wody | Pnączaki nie zwracają na ciebie uwagi przez 2 min |
| Nadziewany kapelusz | Piec, pieczenie | 2 świecące kapelusze, pęd paproci, jajko, miska | Przez 10 s widzisz przez ściany poświatę pobliskich mobów |
| Zupa grzybiarza | Piec, gotowanie | Kurka, boczniak, soplówka, marchewka | Zarodniki pleśni nie działają na ciebie przez 3 min |
| Czarny makaron | Piec, gotowanie | 2 czernidłaki, 2 pszenice, boczniak, miska | Przez 2 min każdy, kto cię uderzy, dostaje atramentem w twarz |
| Jajecznica z kurkami | Piec, smażenie | 2 jajka, 2 kurki, miska | Bardzo syci |
| Chrupiące larwy | Piec, smażenie | 2 surowe larwy, pszenica, miska | Przez 2 min Trop narasta o połowę wolniej |
| 4 kwaśne żelki | Stół | Wiadro kwasu, 2 cukry | Kwas cię nie rani przez 30 s |
| Rosół z Ryjca | Piec, gotowanie | Szpon ryjca, marchewka, butelka wody | Pośpiech I przez 60 s |
| Omlet z jaja robala | Piec, smażenie | Jaja robali, mleko, miska | Syci najbardziej ze wszystkich dań |
| 2 ciastka-geody | Piec, pieczenie | Pszenica, butelka miodu, cukier oraz odłamki fioletowego, różanego i miodowego kryształu | Przez 10 s złoża w promieniu 12 bloków prześwitują przez ściany |

Do roladek z paproci, soku z Pnączaka i nadziewanego kapelusza potrzebujesz składników
z [Ogrodów Paproci](../deepwild#fern-gardens) w Deepwild. Kolejne trzy dania
robi się z grzybów z [Grzybowych Hal](../deepwild#mushroom-halls), a cztery następne
ze składników z [Wylęgarni](../deepwild#brood-warrens). Na ciastka-geody trzeba
odłamków z [Kryształowych Jaskiń](../deepwild#crystal-caves).

Z modem [Weatherfront](../weatherfront) rozgrzewają zupa lodowcowa, zupa grzybiarza
(+25), kakao (+25), barszcz (+20), zupa rybna (+30), kompot z suszu (+10) i siarkowy
napar (+40). Łyk [z termosu](#the-flask) grzeje tak samo jak cała porcja, a gdy termos
przestygnie, o połowę słabiej. Landrynka miętowa odbiera 5 ciepła. Zwykłe pierogi
spowalniają wychładzanie o 15% na trzy minuty. Liczą się te pierogi, które zjesz jako
ostatnie. Gotowanie ogrzewa okolicę przez 30 sekund, a pieczenie przez minutę. Ogrzewa
ją też rozpalony ceglany kominek, z kominem albo bez.

Dla modu [Snowbound](../snowbound) połącz na stole kuchennym rybę, pszenicę i nasiona
szronowej mimozy. Dostaniesz cztery porcje karmy wyprawowej dla husky. Każda leczy
rannemu zwierzakowi pięć serc.

<!-- cooking-in-the-game a0f641bb -->
## Gotowanie w grze

Kliknij stół lub piec, żeby otworzyć przepisy, i wybierz danie na górze. Siatka pokazuje,
co stacja weźmie z twojego ekwipunku. Czerwone pola to brakujące składniki. Dania, które
możesz zrobić od razu, są jasne, a pozostałe wyblakłe. **Przygotuj** robi jedną partię
i oddaje puste naczynia. Zostaw w ekwipunku miejsce na gotowe danie.

- Na stole kuchennym powstają pierogi, smarowidła, słodycze i inne dania na zimno.
- Piec ma osobną zakładkę na każdy sposób gotowania. **Pieczenie** to chleby, makowce,
  bułki, pierniki i ryby. **Smażenie** to naleśniki i jajka. **Gotowanie** to zupy
  i gorące napoje w [miedzianym garnku](#the-copper-pot), a do tego syrop i słodycze.
- Jeden węgiel, zwykły lub drzewny, wystarcza piecowi na osiem partii. Reszta żaru
  zostaje w tym bloku.

Piekarniki i płyty z wcześniejszych wersji zamienią się w nowy piec, gdy wczyta
się ich część świata. Zachowają żar.

<!-- the-copper-pot cbd585c1 -->
### Miedziany garnek

Zrób **Miedziany garnek** z pięciu sztabek miedzi, ułożonych jak wiadro z pełnym dolnym
rzędem, i postaw go na piecu. Zupy i gorące napoje zostają w garnku, z każdej partii
jedna porcja. Mieści się w nim osiem porcji jednego dania, czyli tyle, ile ugotujesz na
jednym węglu. Widać, ile jeszcze zostało.

- Kliknij garnek miską, żeby nabrać porcję. Pustą ręką też ją nabierzesz. Miska na zupę
  pójdzie wtedy z ekwipunku, a napoje mają własny kubek.
- Skradaj się i kliknij garnek pustą ręką, żeby go podnieść, albo go zniszcz. Zawartość
  zostaje w środku. Postaw go na stole, a każdy się poczęstuje jak ciastem.
- Kliknij garnek [termosem](#the-flask), żeby napełnić termos.

<!-- the-flask f344adda -->
### Termos

**Termos wyprawowy** wytworzysz tak: sztabka żelaza nad dwiema sztabkami miedzi, a obok
górnej sztabki miedzi skóra. Jest wielokrotnego użytku. Mieści jeden rodzaj napoju naraz,
osiem łyków, więc pełny garnek napełnia jeden termos.

| Co nalać | Jak |
| --- | --- |
| Zupę lub gorący napój | Kliknij termosem miedziany garnek, na piecu albo gdziekolwiek indziej |
| Mleko | Kliknij krowę, mooshrooma albo kozę |
| Wodę | Kliknij źródło wody albo zlew z [Furniture & Decor](../furnitureanddecor) |
| Każdy inny napój | Trzymaj go w drugiej ręce i użyj termosu. Nadają się wiadro mleka, butelki wody i miodu, sok, napar oraz gulasze i zupy z samej gry. Naczynia do ciebie wracają. |

Użyj termosu, żeby się napić. Każdy łyk syci i działa jak całe danie, także w dzienniku
smakosza. Opis termosu podaje nazwę napoju, a pasek pokazuje, ile jeszcze zostało. Napojów
nie zmieszasz. Żeby zmienić napój, wypij go do końca albo skradaj się i użyj termosu, a go
wylejesz. Gorące napoje trzymają ciepło przez dobę w grze, czyli 20 minut. Świeża zupa
podgrzewa resztę starej.

Przydaje się to z modem [Weatherfront](../weatherfront). Gorąca zupa rozgrzewa na mrozie,
a mleko, woda, sok albo wystygła zupa pomagają w upale. W [Trailbound](../trailbound)
termos zmieści się w Piecyku na plecy.

Datapack doda kolejne napoje tagiem przedmiotów `foodandfestivities:flask_drinks`.

<!-- cooking-from-the-cupboards a557039d -->
### Gotowanie prosto z szafek

Stół i piec biorą też składniki i paliwo ze schowków kuchennych w zasięgu ośmiu bloków
w każdą stronę oraz czterech w górę i w dół. Najpierw idzie twój ekwipunek, potem
najbliższa szafka. Mała półka oznacza składniki, które pochodzą z mebli. Najedź na taki
składnik, żeby zobaczyć, ile go tam zostało. Gotowe dania i puste naczynia trafiają do
ekwipunku.

Schowki daje [Furniture & Decor](../furnitureanddecor#fitting-out-a-kitchen):
szafki z blatem i z szufladami, otwarte szafki, szafki wiszące oraz
[spiżarnię](../furnitureanddecor#stocking-the-pantry). Zwykłych skrzyń i beczek kuchnia
nie rusza.

Lodówka, chlebak, słoje, półka z przyprawami, wieszak na zioła i skrzynka na warzywa
należały kiedyś do tego modu. Jeśli masz Furniture & Decor, przechodzą do niego razem
z zawartością. Bez niego zostają w świecie i nic z nich nie ginie, ale się nie otwierają.

Inny mod może dodać swoje schowki tagiem bloków `c:kitchen_storage`. Taki blok musi mieć
block entity i standardowe capability `ITEMS`.

<!-- growing-ingredients eea85fa5 -->
### Uprawa składników

Plon jest zarazem nasionem: sadzisz to, co zbierzesz. Użyj mączki kostnej albo poczekaj,
aż urośnie. Uprawy dojrzewają w tempie pszenicy, więc pomaga im mokra ziemia i sadzenie
różnych roślin w rzędach.

| Roślina | Gdzie | Zbiór |
| --- | --- | --- |
| Pomidor | Pole uprawne, dwa bloki wysokości | Kliknij dojrzały krzak, a zerwiesz 1–3 pomidory. Owocuje dalej. |
| Truskawka | Pole uprawne | Kliknij dojrzałą roślinę, a zerwiesz 2 lub 3 truskawki. Owocuje dalej. |
| Kukurydza | Pole uprawne, dwa bloki wysokości | Zniszcz ją, a dostaniesz 2–4 kolby |
| Kapusta | Pole uprawne | Zniszcz ją, a dostaniesz 2 lub 3 główki |
| Ananas | Pole uprawne | Zniszcz go, a dostaniesz 2 ananasy |
| Słonecznik | Pole uprawne, dwa bloki wysokości | Zniszcz go i przerób kwiat na cztery pestki |
| Ryż | Ziemia lub błoto pod jednym blokiem stojącej wody, nad wodą powietrze | Zniszcz go, a dostaniesz 3–5 garści |
| Cytryna | Trawa lub ziemia, z miejscem na drzewko wysokie i szerokie na pięć bloków | Kliknij liście z dojrzałymi cytrynami, a zerwiesz 1 lub 2. Potem znów kwitną. |
| Palma daktylowa | Piasek, z miejscem na drzewo wysokie na osiem bloków | Zniszcz kiść, żeby zebrać daktyle |

Liście cytryny opadają, gdy zetniesz pień. Nożycami zabierzesz je w całości. Mączka
kostna działa na wszystkie te rośliny, tylko nie na cytryny, które jeszcze kwitną.

![Kwitnące słoneczniki nad rzędami dojrzałych ananasów w porannym słońcu](../../docs/foodandfestivities-garden.webp)

| Zniszcz | Dodatkowy łup | Szansa |
| --- | --- | --- |
| Tropikalne liście | Ananas | 1 na 24 |
| Dolna część słonecznika | Pestki słonecznika | Zawsze |
| Paproć | Mięta | 1 na 4 |
| Kaktus | Kaktus beczkowaty | 1 na 4 |
| Uschnięty krzak | Sadzonka palmy daktylowej | 1 na 12 |
| Liście akacji | Cytryna | 1 na 30 |
| Trawa lub paproć na sawannie | Pomidor | 1 na 20 |
| Trawa na równinach lub łące | Kukurydza | 1 na 20 |
| Trawa lub paproć w tajdze | Kapusta | 1 na 20 |
| Trawa lub paproć w lesie | Truskawka | 1 na 20 |
| Trawa na bagnach | Ryż | 1 na 20 |

Nożyce zabierają trawę i liście akacji bez dodatkowego łupu.

Cukierek bez końca znajdziesz w trybie kreatywnym. Dania są gotowe od razu. Wyglądają
płasko, tak jak jedzenie w samej grze.
Animacje jedzenia zobaczysz po zainstalowaniu Better Perspective i włączeniu Dynamics.

Kliknij prawym przyciskiem stół z [Furniture & Decor](../furnitureanddecor), trzymając
danie, żeby je na nim postawić. Pustą ręką zabierzesz je z powrotem.
