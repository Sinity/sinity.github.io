# Parkietaże z różnych kwadratów

Mapa pięciu pytań o kwadraty i trójkąty różnej wielkości: co udowodniono i w jaki sposób, gdzie metody zawodzą i co pozostaje otwarte.

## Pytania

Kwadrat można pociąć na mniejsze kwadraty, z których każdy ma inny rozmiar. Ten na górze strony ma bok 110 i 22 części. Ile swobody jest w takich układankach?

- Czy całą płaszczyznę da się pokryć kwadratami o bokach 1, 2, 3, …, po jednym każdego rozmiaru, i jak blisko siebie mogą leżeć te małe?
- Czy kwadraty 1, …, *n* mogą zawsze tworzyć jeden spójny kawałek?
- Czy wszystkie kwadraty 1, …, *n* można rozdzielić na kilka grup tak, żeby z każdej ułożyć prostokąt bez luk?
- Ile boków w kwadracie pociętym na różne kwadraty może nie dzielić się przez daną liczbę?
- Co się zmienia, gdy zamiast kwadratów weźmiemy trójkąty równoboczne?

## Co udowodniono

| Pytanie | Odpowiedź | Status |
|---|---|---|
| płaszczyzna, po jednym kwadracie każdego rozmiaru | tak | opublikowane: Henle i Henle, 2008 |
| małe kwadraty blisko siebie | tak, prawie tak blisko, jak pozwala ich pole | na piśmie, nie w Leanie; słabsze oszacowanie w Leanie |
| 1, …, *n* spójne dla każdego *n* | nie, zawodzi najpóźniej przy 19; do 18 jest możliwe | w Leanie, dla kwadratów o bokach równoległych |
| 1, …, *n* w kilku prostokątach | tak, dla każdego dużego *n* | w Leanie |
| boki niepodzielne przez liczbę *m* ≥ 2 | co najmniej 8, jeśli boki nie mają wspólnego dzielnika | w Leanie |
| trójkąty, każdy rozmiar dokładnie dwa razy | tak; każdy rozmiar raz jest niemożliwy | w Leanie; niemożliwość była znana |

## Jak to działa i gdzie się kończy

- **Wypełnianie luk.** Jedno narzędzie pojawia się prawie wszędzie: duże prostokąty można wypełnić różnymi kwadratami, nawet jeśli wiele rozmiarów jest zakazanych. Nikt jednak nie wie, jak duże muszą być. Dlatego większości tych parkietaży nie da się narysować.
- **Regularne bloki.** Kolejne kwadraty pasują do kraty z wąskim marginesem, więc marnuje się mało miejsca. Kwadratów użytych na marginesach brakuje jednak potem gdzie indziej. Przy prostokątach pomogła rezerwa: niektóre części buduje się z góry tak, żeby później można było wyjąć z nich jeden kwadrat.
- **Patrzenie na narożniki.** O tym, czy małe kwadraty mogą trzymać się razem, decyduje brzeg. Reguła dla jednego narożnika naraz nie wystarczyła. Reguły dla dwóch sąsiednich narożników dają dokładną wartość: 18.
- **Liczenie reszt.** W pytaniu o dzielniki śledzi się boki od linii do linii. Jeden kierunek mówi za mało. Trzeba użyć razem linii poziomych i pionowych.

## Co okazało się fałszywe

- **Skończenie wiele powtórzonych trójkątów nigdy nie wystarczy.** Znana spirala o bokach 1, 1, 1, 2, 2, 3, 4, 5, 7, 9, … powtarza tylko boki 1 i 2. Pomija jednak większość rozmiarów. Jeśli używa się wszystkich rozmiarów, a żadnego więcej niż ustaloną liczbę razy, to powtarza się nieskończenie wiele z nich (na piśmie, nie w Leanie).
- **Skoro poszukiwania nic nie dają, to nic nie ma.** Proste oszacowanie sugerowało, że ze wszystkich kwadratów 1, …, *n* nigdy nie da się ułożyć kilku prostokątów. Dla dużych *n* się da.

## Co pozostaje otwarte

- Czy można wskazać konkretne *n*, dla którego ze wszystkich kwadratów 1, …, *n* da się ułożyć kilka prostokątów?
- Czy kwadraty 1, …, *n* mogą być spójne dla nieskończenie wielu *n*?
- Czy ćwiartkę płaszczyzny można pokryć kwadratami, po jednym każdego rozmiaru, tak żeby pierwsze kilkaset dało się narysować?
- Jaka jest najmniejsza liczba boków niepodzielnych przez 5?
- Ile rozmiarów musi się powtarzać, jeśli używa się trójkątów wszystkich rozmiarów?

[Pełna mapa (PDF, po angielsku)](math/maps/tilings.pdf) zawiera dokładne sformułowania, podejścia i źródła. Nasze dowody pochodzą od systemów AI i nie recenzował ich żaden matematyk.
