# Jak dodać nowy obszar doradztwa

*English version: [`GUIDE-adding-practice-areas.md`](GUIDE-adding-practice-areas.md)*

Ten poradnik pokazuje, jak dodać nowy obszar doradztwa, np. *Prawo pracy*.
Robisz to **jeden raz**, a strona sama zaktualizuje się w czterech miejscach:

1. nowy **kafelek** w siatce na stronie głównej,
2. nowa pozycja w menu **„Obszary doradztwa”** (u góry każdej strony),
3. nowa pozycja na liście na stronie **Specjalizacja**,
4. nowa **podstrona** obszaru z opisem i zdjęciem.

**Potrzebujesz:** dostępu do konta GitHub, na którym jest strona, tekstu opisu i jednego zdjęcia.
**Nie musisz:** niczego instalować – wszystko robisz w przeglądarce internetowej.
**Czas:** około 10 minut, plus 2–3 minuty, zanim strona się zaktualizuje.

> **Uwaga o języku:** serwis GitHub działa tylko po angielsku, dlatego nazwy przycisków
> (np. **„Add file”**, **„Commit changes”**) podajemy w oryginalnym brzmieniu – dokładnie tak,
> jak zobaczysz je na ekranie. W nawiasach znajdziesz polskie wyjaśnienie.

---

## Zanim zaczniesz – przygotuj dwie rzeczy

### 1. Wymyśl krótką „nazwę internetową” obszaru

Stanie się ona częścią adresu strony (np. `.../obszary-doradztwa/prawo-pracy/`) oraz nazwą plików.

Zasady:
- tylko **małe litery**, cyfry i **myślniki** (`-`) zamiast spacji
- **bez polskich znaków** – zamiast `ą ć ę ł ń ó ś ź ż` pisz `a c e l n o s z z`
- bez spacji, kropek i innych symboli

| Nazwa obszaru | ✅ Dobra nazwa internetowa | ❌ Błędna |
|---|---|---|
| Prawo pracy | `prawo-pracy` | `Prawo pracy`, `prawo_pracy` |
| Umowy handlowe | `umowy-handlowe` | `umowy handlowe` |
| Ochrona środowiska | `ochrona-srodowiska` | `ochrona-środowiska` |

W tym poradniku używamy nazwy **`prawo-pracy`** – wszędzie zastąp ją swoją.

### 2. Przygotuj zdjęcie

- Plik **JPG**, najlepiej **kwadratowy**, około **1000 × 1000 pikseli**.
- Najważniejszy element zdjęcia umieść **na środku** – na stronie głównej zdjęcie jest przycinane do koła.
- **Zmień nazwę pliku na swoim komputerze** na nazwę internetową + `.jpg`, np. **`prawo-pracy.jpg`**.
  Nazwa musi się zgadzać co do znaku (małe litery, `.jpg` – nie `.jpeg` ani `.JPG`).
- Wskazówka: jeśli zdjęcie jest bardzo duże (ponad 1 MB), najpierw je zmniejsz na stronie
  https://squoosh.app (bezpłatnie, działa w przeglądarce).

---

## Krok 1: Wgraj zdjęcie

1. Zaloguj się na **https://github.com** i otwórz repozytorium strony (np. `kancelaria-jopek`).
2. Klikaj kolejno foldery: **`public`** → **`images`** → **`obszary`**.
   Zobaczysz zdjęcia pozostałych obszarów (`rodo.jpg`, `konsumenci.jpg`, …).
3. Kliknij przycisk **„Add file”** *(dodaj plik)* w prawym górnym rogu → **„Upload files”** *(wgraj pliki)*.
4. Przeciągnij zdjęcie (`prawo-pracy.jpg`) do okna albo kliknij „choose your files” *(wybierz pliki)*.
5. Przewiń w dół i kliknij zielony przycisk **„Commit changes”** *(zapisz zmiany)*.

> Nie masz jeszcze zdjęcia? Możesz pominąć ten krok i wrócić do niego później (te same kroki).
> Do tego czasu na kafelku będzie widoczne puste, jasnoniebieskie koło – nic się nie zepsuje.

## Krok 2: Utwórz stronę obszaru

1. Wróć na stronę główną repozytorium (kliknij jego nazwę u góry).
2. Klikaj kolejno foldery: **`src`** → **`content`** → **`obszary`**.
   Zobaczysz po jednym pliku dla każdego obszaru (`rodo.md`, `konsumenci.md`, …).
3. Kliknij **„Add file”** → **„Create new file”** *(utwórz nowy plik)*.
4. W polu z **nazwą pliku** u góry wpisz nazwę internetową + `.md`, np. **`prawo-pracy.md`**.
5. W dużym polu poniżej **wklej ten szablon**:

```
---
title: "Prawo pracy"
order: 14
image: "obszary/prawo-pracy.jpg"
---
Tu wpisz pierwszy akapit opisu.

Tu wpisz drugi akapit. Zostaw pustą linię między akapitami.

Specjalizujemy się w kwestiach takich jak:

- pierwszy punkt listy,
- drugi punkt listy,
- trzeci punkt listy.
```

6. Dostosuj szablon (szczegóły w następnej części):
   - `title` – nazwa widoczna na kafelku, w menu i na stronie (polskie znaki są tu w porządku),
   - `order` – pozycja na liście (patrz „Wybór pozycji” poniżej),
   - `image` – zamień `prawo-pracy` na swoją nazwę internetową (zostaw `obszary/` i `.jpg`),
   - tekst pod drugą linią `---` – Twój opis.
7. Przewiń w dół i kliknij **„Commit changes”**, a potem jeszcze raz **„Commit changes”** w małym okienku.

Gotowe! Przejdź do **Kroku 3**, aby sprawdzić, czy strona się zaktualizowała.

---

## Wypełnianie szablonu – najważniejsze zasady

Górna część, między dwiema liniami `---`, to **blok ustawień**. Tu trzeba zachować dokładność:

| ✅ Tak | ❌ Nie |
|---|---|
| Zostaw obie linie `---` bez zmian | Nie usuwaj ani nie zmieniaj linii `---` |
| Zostaw słowa `title:`, `order:`, `image:` i spację po dwukropku | Nie tłumacz ich i nie usuwaj |
| Tytuł zostaw w prostym cudzysłowie: `"Prawo pracy"` | Nie używaj prostego cudzysłowu **wewnątrz** tytułu: `"Prawo "nowe""` psuje stronę |
| Cudzysłów wewnątrz tytułu – tylko polski: `"Prawo „nowe”"` | |
| `order:` to sama liczba: `order: 14` | `order: "14"` ani `order: czternaście` |

Część z opisem (pod drugą linią `---`) jest wyrozumiała. Przydatne formatowanie:

| Wpisujesz | Efekt na stronie |
|---|---|
| pusta linia między akapitami | nowy akapit |
| `**ważne słowa**` | **ważne słowa** (pogrubienie) |
| `- punkt` na początku linii | punkt listy |
| `[Kontakt](/kontakt/)` | link do strony Kontakt |
| `[tekst](https://adres-strony.pl)` | link do innej strony internetowej |

Wskazówka: najprościej jest otworzyć istniejący obszar (np. `prawo-zywnosciowe.md`),
zobaczyć, jak jest napisany, i wzorować się na nim.

### Wybór pozycji (`order`)

Obszary są ułożone według tej liczby – zarówno w menu, jak i na stronie głównej. Obecna numeracja:

| order | Obszar | | order | Obszar |
|---|---|---|---|---|
| 1 | Obsługa branży FMCG | | 8 | Znaki Towarowe |
| 2 | Obsługa agencji marketingowych | | 9 | RODO |
| 3 | Obsługa e-commerce | | 10 | Konsumenci |
| 4 | Prawo żywnościowe | | 11 | Prawo autorskie |
| 5 | Kontrole Inspekcji | | 12 | Pasze i Karmy |
| 6 | Marketing i reklama | | 13 | Kosmetyki |
| 7 | Promocje i konkursy | | | |

- **Na końcu:** użyj kolejnego wolnego numeru, np. `order: 14`.
- **Pomiędzy dwoma obszarami:** użyj liczby z kropką – `order: 4.5` trafi między
  *Prawo żywnościowe* (4) a *Kontrole Inspekcji* (5). Nie trzeba zmieniać numeracji pozostałych.
  Uwaga: kropka, nie przecinek – `4.5`, a nie `4,5`.

### Strona główna – nie każdy obszar musi mieć kafelek

Na stronie głównej kafelki są ułożone **po 4 w rzędzie** (na komputerze). Obecnie jest ich 12
(3 pełne rzędy); *Kosmetyki* są w menu, ale celowo nie mają kafelka. 13. kafelek stałby sam w nowym rzędzie.

Aby nowy obszar był **w menu, ale bez kafelka na stronie głównej**, dodaj w bloku ustawień linię:

```
showOnHome: false
```

(np. pod linią `image:`). Aby kafelek wrócił, usuń tę linię albo zmień `false` na `true`.
W ten sam sposób możesz zmieniać, które obszary są widoczne na stronie głównej.

---

## Krok 3: Sprawdź, czy strona się zaktualizowała

1. W repozytorium kliknij zakładkę **„Actions”** *(akcje)* u góry strony.
2. Pierwsza pozycja na liście to Twoja zmiana. Poczekaj, aż żółta kropka zmieni się w:
   - **zielony znaczek ✅**: gotowe! Otwórz stronę (odśwież ją skrótem `Ctrl+F5`,
     na Macu `Cmd+Shift+R`) i sprawdź kafelek na stronie głównej, menu „Obszary doradztwa” i nową podstronę.
   - **czerwony krzyżyk ❌**: zobacz część *„Coś poszło nie tak?”* poniżej.

---

## Późniejsze zmiany i usuwanie obszaru

- **Zmiana tekstu lub tytułu:** otwórz plik w `src/content/obszary/`, kliknij **ikonę ołówka ✏️**
  (prawy górny róg pliku), popraw tekst i kliknij **„Commit changes”**.
- **Zmiana zdjęcia:** wgraj nowe zdjęcie o **tej samej nazwie** do `public/images/obszary/`
  (jak w Kroku 1) – GitHub zastąpi stare.
- **Usunięcie obszaru:** otwórz jego plik `.md` → kliknij menu **„…”** (prawy górny róg) →
  **„Delete file”** *(usuń plik)* → **„Commit changes”**. Następnie zrób to samo z jego zdjęciem
  w `public/images/obszary/`.

---

## Coś poszło nie tak?

**Spokojnie – błąd nigdy nie zepsuje działającej strony.** Jeśli aktualizacja się nie powiedzie,
strona po prostu zostaje w poprzedniej wersji, a Ty możesz poprawić plik i spróbować ponownie.

| Co widzisz | Prawdopodobna przyczyna | Rozwiązanie |
|---|---|---|
| Czerwony krzyżyk ❌ w zakładce „Actions” | Błąd w bloku ustawień: prosty cudzysłów `"` wewnątrz tytułu, usunięta linia `---`, brak linii `order:` albo `order:` nie jest liczbą | Otwórz plik `.md`, porównaj z szablonem powyżej, popraw i zapisz ponownie |
| Po kliknięciu czerwonej pozycji widać `order: Required` | Brakuje linii `order:` | Dodaj np. `order: 14` |
| Po kliknięciu czerwonej pozycji widać `order: Expected type "number"` | W numerze jest przecinek (`4,5`) albo cudzysłów (`"14"`) | Użyj kropki i samej liczby: `order: 4.5` |
| Po kliknięciu czerwonej pozycji widać błąd `YAML` / `Composer` | Uszkodzony blok ustawień (zwykle cudzysłów) | Wewnątrz tytułu używaj polskiego cudzysłowu „ ” |
| Na kafelku jest puste, jasnoniebieskie koło | Brak zdjęcia albo jego nazwa się nie zgadza | Sprawdź, czy plik w `public/images/obszary/` ma **dokładnie** taką nazwę, jak po `image:` (małe litery, `.jpg`) |
| Zielony znaczek ✅, ale nowego obszaru nie widać | Przeglądarka pokazuje starą wersję strony | Odśwież skrótem `Ctrl+F5` (Mac: `Cmd+Shift+R`) albo otwórz stronę w oknie prywatnym |
| Obszar jest w innym miejscu, niż chcesz | Numer `order` | Zmień numer (patrz „Wybór pozycji”) |
| Dziwny adres podstrony | Nazwa pliku ma spacje, wielkie litery lub polskie znaki | Zmień nazwę pliku `.md`: otwórz go → ołówek ✏️ → popraw nazwę u góry → zapisz |

Jeśli utkniesz, wyślij osobie, która opiekuje się stroną, link do czerwonej pozycji ❌
w zakładce „Actions” – znajduje się tam dokładny komunikat o błędzie.
