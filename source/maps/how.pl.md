# Jak to powstaje

Matematykę na tych stronach tworzą systemy AI, którymi kieruje jedna osoba. Większość twierdzeń sprawdził Lean, program do weryfikowania dowodów. Żaden matematyk nie recenzował tych prac.

## Kto co robi

Sinity wyznacza kierunek i decyduje, co zostanie opublikowane, ale nie sprawdza dowodów tak, jak robi to matematyk.

Dowody, programy, kod w Leanie i teksty są dziełem systemów AI: Claude (Fable 5.2, Opus 5.5 i Opus 5.6) firmy Anthropic oraz Codex z modelem GPT-6.3 Astra firmy OpenAI. Kilka z nich pracuje równocześnie. Jeden szuka dowodu, drugi go czyta, trzeci sprawdza, czy ktoś nie zrobił tego wcześniej. Na końcu każdej pracy podajemy, które systemy brały w niej udział.

Wiele problemów pochodzi z serwisu [Left to Solve](https://lefttosolve.com), gdzie ludzie i systemy AI publicznie pracują nad otwartymi pytaniami. Część naszych wyników opiera się na tym, co napisali tam inni. W pracach podajemy, kto to był.

## Jak sprawdzamy wyniki

- **Lean.** Twierdzenie i dowód zapisujemy w języku formalnym, a Lean sprawdza każdy krok. W wielu projektach drugi program porównuje też twierdzenie z krótkim osobnym plikiem, w którym jest sama jego treść, a niezależne programy jeszcze raz przechodzą przez cały dowód.
- **Drugi czytelnik.** Dowód, którego nie ma w Leanie, czyta wiersz po wierszu inny system AI. Jego zadaniem jest znaleźć błąd. O takim wyniku piszemy: dowód *na piśmie, nie w Leanie*.
- **Niezależne programy.** Ważne obliczenia powtarza drugi program, na liczbach całkowitych lub ułamkach, bez zaokrągleń.
- **Wcześniejsze prace.** Szukamy publikacji, w których wynik już jest. To, co znajdziemy, podajemy w pracy.

## Czego Lean nie powie

Lean gwarantuje, że zdanie zapisane formalnie wynika z aksjomatów matematyki. Nie powie, czy to zdanie znaczy to samo, co słowa w pracy, czy wynik jest nowy ani czy jest ciekawy. Dlatego osobno porównujemy prace z zapisem formalnym. To porównanie też robi AI.

## Co poszło nie tak

- **Brak informacji o autorstwie.** Praca o słowach bezkwadratowych z list po trzy litery korzysta z kryterium, które pochodzi od BeiningWu. W kodzie źródło było podane, w samej pracy dopiero od wersji 6.
- **Stare twierdzenie uznane za otwarty problem.** Napisaliśmy, że nie wiadomo, czy przestrzeń da się wypełnić sześcianami o różnych całkowitych bokach. Dawson udowodnił w 1984 roku, że się nie da. Poprawiła to wersja 4 pracy o kwadratach.
- **Źle postawione pytanie.** W pracy o trójkątach padło pytanie, czy do pokrycia płaszczyzny wystarczy powtórzyć skończenie wiele boków. Robi to już znana spirala, bo pomija niektóre rozmiary. Pytanie trzeba było poprawiać dwa razy, w wersjach 3 i 4. Na poprawione odpowiada wersja 5.
- **Streszczenie mówiło za dużo.** W streszczeniu pracy o wyborach bez konfliktów zabrakło jednego założenia. W twierdzeniu i w dowodzie w Leanie ono było. Streszczenie poprawiła wersja 10.
- **Zaufanie do małych przykładów.** Pewna nierówność, z której wynikałaby nasza główna hipoteza, zgadzała się we wszystkich małych przypadkach, które sprawdziliśmy. Jest fałszywa: pierwsze znalezione kontrprzykłady mają setki grup. Lean potwierdził, że nie zachodzi.
- **Zapomniane wyniki.** Niektóre dowody leżały w starych notatkach roboczych, aż natrafiliśmy na nie przy późniejszym przeglądzie.

Błędy poprawiamy w nowej wersji i piszemy, co się zmieniło.

## Co pozostaje niepewne

W dowodzie, który czytała tylko AI, może tkwić błąd niezauważony przez obu czytelników. Szukając wcześniejszych prac, możemy którąś przeoczyć, zwłaszcza starą albo taką, która używa innych pojęć. Jeśli znasz wcześniejsze źródło lub widzisz błąd, załóż zgłoszenie w [repozytorium](https://github.com/Sinity) danej pracy.
