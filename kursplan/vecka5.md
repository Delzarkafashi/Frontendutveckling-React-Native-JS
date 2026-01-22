# Vecka 5 – Struktur och data (React Native)

## Veckans syfte

Syftet med vecka 5 är att förstå hur **data och struktur styr UI**
och hur ett React Native-projekt delas upp i **flera filer med tydligt ansvar**.

Fokus ligger på **dataflöde**, **struktur** och **rendering från data**
i stället för hårdkodad UI.

---

## Vad vi ska göra

Under vecka 5 ska vi arbeta med följande moment:

- Strukturera projektet i flera mappar och filer
- Arbeta med enklare dataobjekt och listor
- Rendera UI dynamiskt från data
- Introducera enkel komponenthierarki
- Separera ansvar mellan:
  - API (data)
  - screens (state och flöde)
  - UI-komponenter (presentation)
  - helpers / functions (logik)

---

## Hur ska vi tänka

Under vecka 5 ska vi tänka i **data → UI**.

Vi ska:
- Låta data styra vad som renderas
- Undvika hårdkodade komponenter
- Rendera listor med `.map()` eller `FlatList`
- Dela upp projektet så varje fil har ett tydligt ansvar
- Flytta logik bort från UI-komponenter

Målet är att **kunna ändra data utan att ändra UI-kod**.

---

## Pseudokod

1. Skapa datakälla
   - Exempel: `products-data.json`
   - Innehåller lista med objekt

2. Skapa API-funktion
   - Exempel: `fetchProducts`
   - Läser data och returnerar strukturerade objekt

3. Skapa modell / klass
   - Exempel: `ProductClass`
   - Säkerställer konsekvent struktur på data

4. Skapa screen
   - Exempel: `ProductsScreen`
   - Hämtar data
   - Håller state
   - Renderar lista

5. Skapa UI-komponent
   - Exempel: `ProductCard`
   - Tar emot ett objekt via props
   - Visar data
   - Innehåller ingen affärslogik

6. Flytta logik till helpers
   - Prisberäkning
   - Bildval / fallback
   - Textförkortning

---

## Viktigt att förstå

- Data ska komma från en källa
- Screens äger state och flöde
- UI-komponenter ska vara “dumma”
- Logik ska ligga i functions eller helpers
- Struktur gör koden lättare att läsa och bygga vidare på

Vecka 5 handlar om **struktur, data och att bygga UI från information**,
inte från kopierad kod.
