# Vecka 5 – Struktur och data (React Native)

## Veckans syfte

Syftet med vecka 5 är att förstå hur **data, state och struktur styr UI**
och hur ett React Native-projekt delas upp i **flera filer med tydligt ansvar**.

Fokus ligger på **dataflöde**, **struktur**, **rendering från data**
och **interaktion som bygger på data**, inte hårdkodad UI.

---

## Vad vi ska göra

Under vecka 5 ska vi arbeta med följande moment:

- Strukturera projektet i flera mappar och filer
- Arbeta med dataobjekt och listor
- Rendera UI dynamiskt från data
- Introducera enkel komponenthierarki
- Separera ansvar mellan:
  - API (datahämtning)
  - models / classes (datamodell)
  - screens (state och flöde)
  - UI-komponenter (presentation)
  - helpers / functions (logik)

---

## Hur ska vi tänka

Under vecka 5 ska vi tänka i **data → state → UI**.

Vi ska:
- Låta data styra vad som visas
- Undvika hårdkodade komponenter
- Rendera listor med `FlatList` eller `.map()`
- Flytta logik bort från UI-komponenter
- Hålla UI-komponenter så “dumma” som möjligt

Målet är att **kunna ändra data utan att behöva ändra UI-kod**.

---

## Pseudokod / Arbetsflöde

1. Skapa datakälla  
   - Exempel: `products-data.json`  
   - Innehåller lista med produkter

2. Skapa API-funktion  
   - Exempel: `fetchProducts`  
   - Läser data och returnerar objekt

3. Skapa modell / klass  
   - Exempel: `ProductClass`  
   - Säkerställer konsekvent struktur på data

4. Skapa screen  
   - Exempel: `ProductsScreen`  
   - Hämtar data
   - Håller state (`products`)
   - Renderar lista med `FlatList`

5. Skapa UI-komponent  
   - Exempel: `ProductCard`  
   - Tar emot `product` via props
   - Renderar UI baserat på data
   - Innehåller endast presentation + lokalt state

6. Arbeta med data-driven UI  
   - Visa “Slut i lager” baserat på `inStock`
   - Visa tillgängliga / otillgängliga storlekar
   - Visa tillgängliga / otillgängliga färger
   - Rendera UI villkorligt baserat på data

7. Introducera lokalt state i UI-komponent  
   - Exempel: `selectedColor`
   - State påverkar vilket innehåll som visas (bild)

8. Flytta logik till helpers  
   - Prisberäkning (`calcDiscountPrice`)
   - Textförkortning (`getShortDescription`)
   - Bildval baserat på färg (`getImageSourceByColor`)
   - Fallback-logik för bilder

---

## Viktigt att förstå

- Data ska komma från en källa
- Screens äger övergripande state och flöde
- UI-komponenter ska inte innehålla affärslogik
- Helpers används för beräkningar och beslut
- UI reagerar på data och state, inte tvärtom

Vecka 5 handlar om **struktur, data, state och data-driven UI**,
och är grunden för mer avancerad interaktion i kommande veckor.
