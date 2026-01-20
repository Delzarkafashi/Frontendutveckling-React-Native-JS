# Vecka 3 – JavaScript och state (React Native)

## Veckans syfte

Syftet med vecka 3 är att förstå hur **JavaScript-logik används i React Native**
och hur **state styr gränssnittet** i stället för DOM-manipulation.

Fokus ligger på **logik, data och tillstånd** – inte på design eller avancerad funktionalitet.

---

## Vad vi ska göra

Under vecka 3 ska vi arbeta med följande moment:

- JavaScript i React Native (JSX)
- Variabler och objekt i komponenter
- Funktioner i komponenter
- Arrays och `.map()` för rendering
- `useState` för tillstånd
- Uppdatera UI baserat på state
- Villkorlig rendering

---

## Hur ska vi tänka

Under vecka 3 ska vi fokusera på **hur data styr UI**.

Vi ska:
- Använda vanlig JavaScript-logik inne i komponenter
- Flytta logik från tidigare JS-projekt till React-komponenter
- Tänka: data → state → UI
- Undvika DOM-tänk helt
- Acceptera att UI uppdateras automatiskt när state ändras

Målet är att förstå **hur React ersätter manuella uppdateringar av UI**.

---

## Pseudokod

1. Skapa data
   - Skapa ett objekt (t.ex. `product`)
   - Lägg in text, siffror, boolean och arrays

2. Skapa state
   - Använd `useState`
   - Koppla state till data (t.ex. lagerstatus)

3. Använd JavaScript i komponenten
   - Variabler
   - Villkor (`if`, ternary)
   - Funktioner för beräkningar

4. Rendera data
   - Visa text från objekt
   - Loopa arrays med `.map()`
   - Visa storlekar och färger dynamiskt

5. Uppdatera UI med state
   - Ändra state via knapp
   - Visa olika text beroende på state
   - Visa/dölj delar av UI med villkor

6. Testa och förstå flödet
   - Ändra state
   - Se hur UI uppdateras automatiskt
   - Ingen refresh, ingen DOM

---

## Viktigt att förstå

- All logik är vanlig JavaScript
- `useState` ersätter DOM-manipulation
- UI styrs alltid av data och state
- React renderar om automatiskt

Vecka 3 handlar om **att förstå hur JavaScript och React jobbar tillsammans**.
