# Słowa bez powtórzeń

Mapa pytania, czy jednakowe listy liter są najgorsze: co udowodniono, dlaczego dowód jest tak duży i co pozostaje otwarte.

## Pytanie

Piszemy słowo litera po literze i nigdy nie wolno napisać dwa razy z rzędu tego samego kawałka: 0102 jest dozwolone, 0101 i 0120120 nie. Takie słowa nazywają się **bezkwadratowe**. W każdym kroku ktoś inny podaje trzy litery i trzeba wybrać jedną z nich. Jak ma dobierać litery, żeby dało się napisać jak najmniej słów?

Najprostszy plan to podawać zawsze te same trzy litery. Wtedy szybko dochodzi do powtórzeń. Litera, której w słowie jeszcze nie było, nigdy nie kończy powtórzenia, więc inne listy zdają się pomagać piszącemu. Mogą go jednak wciągnąć w pułapkę wiele kroków później. Matthieu Rosenfeld postawił hipotezę, że dla przeciwnika najprostszy plan jest najlepszy.

[try: offers]

[figure: words-three | U góry do wyboru są zawsze 0, 1, 2: zostaje 18 słów czteroliterowych. U dołu po literze 2 do wyboru są 0, 1, 3: zostają 34.]

## Co udowodniono

| Zakazane | Ile liter do wyboru | Jednakowe listy dają najmniej słów |
|---|---|---|
| kwadraty (*XX*) | 3 | tak, w Leanie, z tabelą o rozmiarze kilkuset megabajtów |
| kwadraty | 4 lub więcej | tak, w Leanie |
| sześciany (*XXX*) i wszystkie wykładniki powyżej 2 | 3 lub więcej | tak, w Leanie |
| czwarte potęgi i wszystkie wykładniki powyżej 3 | 2 | tak, w Leanie |
| sześciany | 2 | otwarte |
| kwadraty na okręgu, listy ustalone z góry | 3 lub więcej | otwarte |

Poza przypadkiem okręgu przeciwnik może przed każdym krokiem obejrzeć napisane słowo. Wykładnik mówi, ile razy powtarza się kawałek: 010 ma wykładnik 3/2, kwadrat 2, sześcian 3.

BeiningWu podaje warunek, który wystarcza dla trzyliterowych list ustalonych z góry, oraz argument oparty na skojarzeniach, z którego korzystają też nasze dowody.

## Czego próbowano i gdzie to się kończy

- **Mniejsza tabela.** Dowód pamięta tylko koniec słowa, tyle, żeby widzieć powtórzenia kawałków do 13 liter. Za dłuższe powtórzenia płaci się zyskiem, który dają nowe litery. Jeśli pamięta się mniej, koszty przewyższają zysk.
- **Lepszy podział kosztów.** Przy nowej regule płacenia wystarczają, jak się wydaje, kawałki do 10 liter. Trzeba jednak sprawdzić, że nikt nie płaci zbyt często, a to wymaga więcej liczb, niż się ich oszczędza na tabeli.
- **Zacząć od nowa po nowej literze.** Dla list ustalonych z góry działa to do 18 dalszych liter, co sprawdził komputer. Dowód dla każdej długości zastąpiłby wielką tabelę. Jeśli przeciwnik może reagować na słowo, to nieprawda.
- **Dwie litery i sześciany.** Znana metoda musiałaby tu zapłacić około trzech razy więcej, niż zyskuje. Powodem jest to, że liczba słów rośnie powoli.

## Co okazało się fałszywe

- **Po każdym początku słowa najgorsze są jednakowe listy.** Po słowie 0102013010201 można podać kolejno dwie różne listy tak, że nie zostaje żadne słowo. Dwie jednakowe zawsze zostawiają co najmniej jedno.
- **Na okręgu jednakowe listy są najgorsze, nawet gdy przeciwnik reaguje.** Przy sześciu miejscach i trzech literach przeciwnik może nie dopuścić do żadnego słowa. Jednakowe listy zostawiają ich 18.
- **Nowa litera jest zawsze co najmniej tak dobra jak stara.** Dla kwadratów nie znamy kontrprzykładu. Dla wykładnika 5/3 to nieprawda.

## Co pozostaje otwarte

- Czy jednakowe listy są najgorsze dla sześcianów, gdy do wyboru są dwie litery? Komputer potwierdza to dla słów do 14 liter.
- Czy istnieje dowód dla trzech liter, który człowiek mógłby przeczytać?
- Czy na okręgu jednakowe listy są najgorsze, jeśli wszystkie ustala się z góry?
- Dla wykładników poniżej 2 przeciwnik, który reaguje, często może osiągnąć więcej, niż podając jednakowe listy. Czy tak jest dla każdego wykładnika poniżej 2?

[Pełna mapa (PDF, po angielsku)](math/maps/words.pdf) zawiera dokładne sformułowania, jedenaście podejść, kontrprzykłady i źródła. Nasze dowody pochodzą od systemów AI i nie recenzował ich żaden matematyk.
