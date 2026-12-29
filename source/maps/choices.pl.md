# Ile jest wyborów bez konfliktów?

Mapa jednej otwartej hipotezy: co jest udowodnione, jakich dróg próbowano, gdzie każda z nich się urywa i które wiarygodnie brzmiące zdania okazały się fałszywe.

## Pytanie

Sześć osób wybiera po jednym z czterech terminów. Niektóre terminy różnych osób się wykluczają, ale żaden nie wyklucza więcej niż dwóch innych. Na ile sposobów wszyscy mogą wybrać bez konfliktu? Co najmniej na 128, niezależnie od tego, co wyklucza się z czym.

Ogólnie mamy *n* grup po 2*d* elementów i żaden element nie jest w konflikcie z więcej niż *d* innymi. Z każdej grupy bierzemy jeden element tak, żeby żadne dwa nie były w konflikcie. Twierdzenie Penny Haxell mówi, że zawsze się to uda. Buys, Kang i Ozeki postawili w równoważnej postaci znacznie mocniejszą hipotezę: takich wyborów jest zawsze co najmniej 2*d*^{*n*}. Dokładnie tak sformułowali ją Cames van Batenburg, Haxell, Kang i Wdowinski. W ogólności pozostaje ona otwarta.

Większej liczby, dobrej dla wszystkich układów, nie ma, a powodem jest jeden przykład: **krąg**. Ustawiamy grupy w koło i każdą dzielimy na dwie połowy, po jednej dla każdego sąsiada. Połowy zwrócone ku sobie są w pełnym konflikcie. Wtedy wszystkie wybory muszą iść w tę samą stronę.

[try: clashes]

Prace są po angielsku i zamiast o grupach, elementach i konfliktach mówią o *rows*, *labels* i *conflicts*, a wybór bez konfliktów nazywają *independent transversal*.

## Co jest udowodnione

| Przypadek | Wynik | Status |
|---|---|---|
| do 3 grup | hipoteza prawdziwa | opublikowane: Cames van Batenburg, Haxell, Kang, Wdowinski |
| 4 lub 5 grup | hipoteza prawdziwa | BeiningWu; równość: science-prince; także w Leanie |
| 6 lub 7 grup | hipoteza prawdziwa | w Leanie |
| 8 grup | hipoteza prawdziwa | dowód na piśmie z dokładnym sprawdzeniem komputerowym, nie w Leanie |
| *d* = 2, dowolna liczba grup | hipoteza prawdziwa | w Leanie |
| kilka układów konfliktów, dowolny rozmiar | hipoteza prawdziwa | w Leanie |
| wszystko | co najmniej (*d*/9)^{*n*} wyborów | w Leanie |

[figure: known | Przypadki hipotezy: w prawo liczba grup *n*, w górę *d*. Niebieskie: udowodnione wcześniej przez innych albo łatwe. Czarne: nowe, w Leanie. Czerwone: nowe, dowód na piśmie ze sprawdzeniem komputerowym. Jasne: otwarte, poza kilkoma układami konfliktów.]

W pierwszych pięciu przypadkach, od trzech grup wzwyż, tak mało wyborów ma tylko krąg. Pierwszy przypadek otwarty to dziewięć grup i *d* = 3.

## Czego próbowano i gdzie to się urywa

- **Ustalić jeden element i zliczyć resztę.** Taki element może zablokować *d* innych, czyli tyle, ile liczy pół grupy. Po dwóch takich krokach może brakować już tak wiele, że nie zostanie żaden wybór. Dowód musi dokładnie wiedzieć, jak liczba wyborów maleje po drodze.
- **Zlecić szukanie dowodu komputerowi.** Dla co najwyżej siedmiu grup znalazł on tożsamości, które mógł sprawdzić Lean. Dla ośmiu grup znalazł tożsamość, którą dokładnie sprawdza osobny program. Nie widzimy reguły, która objęłaby wszystkie rozmiary naraz.
- **Sklejać grupy silnie powiązane.** To działa, jeśli silne powiązania nie tworzą zamkniętego obwodu. Gdy wszystkie powiązania są bardzo słabe, działają argumenty probabilistyczne. Na to, co pomiędzy, nie ma metody.
- **Liczyć przez średnie albo entropię.** W kręgu czynnik 2 bierze się z jednej wspólnej decyzji: w prawo albo w lewo. Metody tego typu, których próbowaliśmy, nie widzą tego, gdy o konfliktach nie wiadomo nic więcej. W tym ogólnym przypadku dałyby co najwyżej *d*^{*n*}, a i to nie jest udowodnione.
- **Skleić wiele kopii.** Niech wiele kopii jednego układu ma jedną wspólną grupę. Każda następna kopia dokłada wtedy tylko *n* − 1 grup. Metoda, która ma dać jedynie *d*^{*n*}, dałaby więc 2*d*^{*n*}, gdyby działała także dla sklejonych układów: czynnik 2 bierze się ze wspólnej grupy. Samo użycie wielu kopii to znany chwyt. Kłopot w tym, że element wspólnej grupy może mieć *d* konfliktów w każdej kopii, a na to nasze metody dla *d*^{*n*} nie pozwalają.
- **Dopuścić konflikty, ale za opłatą.** Jeśli każdy konflikt mnoży wagę wyboru przez 1 − *u*, to minimum daje krąg dla *u* nie większego niż 18/25, a w Leanie do 1/220. Hipoteza to przypadek *u* = 1.

## Co okazało się fałszywe

- **Każdy element należy do co najmniej** *d*^{*n*−1} **wyborów.** Stąd hipoteza wynikałaby od razu. Jednak w pewnym układzie trzech grup po cztery elementy jest element, który należy do 3 wyborów zamiast do 4. Przykład pochodzi od hjamet.
- **Wystarczy ograniczyć średnią liczbę konfliktów.** Jeśli elementy mają najwyżej *d* konfliktów tylko średnio, może nie być ani jednego wyboru, co pokazali Groenland, Kaiser, Treffers i Wales.
- **Każdą grupę można usunąć po uczciwej cenie.** Usuwamy grupę, a jej konflikty przekazujemy pozostałym. Przy liczeniu z wagami powinno to kosztować najwyżej czynnik *d*. Jest jednak kontrprzykład z siedmioma grupami po sześć elementów, znaleziony i udowodniony komputerowo.
- **Pewna nierówność o ważonych zamianach.** Cameron-Lyons pokazuje, że hipoteza by z niej wynikała. Nierówność zawodzi dla drzewa złożonego z 3953 grup, co sprawdził Lean. Samej hipotezy to nie podważa.
- **Zawsze jakaś grupa wypada nie gorzej niż w kręgu.** Nadajemy elementom wagi, a do każdej grupy dodajemy element bez konfliktów. Gdyby zawsze choć jedna grupa wypadała tak dobrze jak w długim kręgu, wyborów byłoby co najmniej *d*^{*n*}. Kontrprzykładem są cztery grupy po cztery elementy z odpowiednio dobranymi wagami.
- **Przy wypełnianiu grup w ustalonej kolejności zawsze zostaje dość wyborów, nawet gdy gra przeciwnik.** Pamiętamy tylko, ile elementów jest zablokowanych w każdej z dalszych grup, a przeciwnik decyduje, które to elementy. Gdyby zawsze zostawało co najmniej 2*d*^{*n*} wyborów, hipoteza byłaby udowodniona. Istnieje jednak układ 14 grup, w którym przeciwnik nie zostawia ani jednego wyboru. Nie wiadomo, czy pomaga wybieranie kolejności dopiero w trakcie.

## Co by rozstrzygnęło sprawę

- Weźmy dwa elementy z różnych grup, policzmy wybory zawierające każdy z nich i dodajmy obie liczby. Czy suma wynosi zawsze co najmniej 2*d*^{*n*−1}? Odpowiedź twierdząca dowodziłaby hipotezy. Dla co najwyżej czterech grup jest to udowodnione.
- Czy zawsze można usunąć jakąś grupę po uczciwej cenie? To też by wystarczyło.
- Dla każdego elementu jednej grupy policzmy wybory, które go zawierają. Czy średnia geometryczna tych liczb wynosi zawsze co najmniej *d*^{*n*−1}? To także by wystarczyło. Dla co najwyżej czterech grup jest to udowodnione, a dla co najwyżej trzech także w Leanie.
- Pewne dwie nierówności dotyczą liczby wyborów ze wszystkich grup oraz liczb wyborów po pominięciu jednej grupy. Czy są zawsze prawdziwe? Razem dałyby 2*d*^{*n*}, a sama druga więcej niż *d*^{*n*}. Obie są udowodnione tylko dla niektórych klas, na przykład druga dla co najwyżej siedmiu grup albo gdy każda grupa ma konflikty z co najwyżej dwiema innymi.
- Czy wyborów jest zawsze co najmniej *d*^{*n*}? To pytanie postawili Tang i Zhao. Jest słabsze niż hipoteza, ale też otwarte.

[Pełna mapa (PDF, po angielsku)](math/maps/choices.pdf) zawiera dokładne sformułowania, ponad dwadzieścia podejść, kontrprzykłady i źródła. Pochodzi z 24 grudnia 2026 i wymienia jeszcze osiem grup jako przypadek otwarty. Nasze własne dowody pochodzą od systemów AI i nie recenzował ich żaden matematyk.
