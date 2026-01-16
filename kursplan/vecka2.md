# Vecka 2 – Komponenter och layout (React Native)

## Veckans syfte

Syftet med vecka 2 är att bygga upp applikationens grundläggande struktur
med React Native och förstå hur ett gränssnitt delas upp i komponenter.

Fokus ligger på **struktur, layout och återanvändning** – inte på logik eller funktionalitet.

---

## Vad vi ska göra

Under vecka 2 ska vi arbeta med följande moment:

- Skapa en tydlig projektstruktur (`layout`, `ui`, `screens`, `theme`)
- Förstå skillnaden mellan:
  - layout-komponenter
  - UI-komponenter
  - screens
- Bygga en grundlayout med:
  - Header
  - Main-yta
  - Footer
- Dela upp gränssnittet i mindre komponenter
- Återanvända komponenter på rätt sätt
- Säkerställa att alla komponenter renderas korrekt

---

## Hur ska vi tänka

Under vecka 2 ska vi fokusera på **hur React Native är uppbyggt**, inte på vad knapparna gör.

Vi ska:
- Bygga struktur först, funktion senare
- Tänka i komponenter istället för HTML-element
- Acceptera att komponenter är “tomma” till en början
- Säkerställa att imports och filstruktur fungerar korrekt
- Testa ofta och se att appen fortfarande startar

Målet är att förstå **hur en React Native-app är sammansatt**, inte att bygga färdig funktionalitet.

---

## Pseudokod

1. Skapa struktur
   - Skapa mappar för layout, ui, screens och theme
   - Placera filer på rätt plats

2. Bygg grundlayout
   - Skapa `AppLayout`
   - Lägg in Header, Main och Footer
   - Koppla layouten till `App.js`

3. Bygg Header
   - Skapa en Header-komponent
   - Dela upp i mindre UI-komponenter:
     - Logo
     - SearchBar
     - Navigation
     - AuthButtons
     - DarkToggle
   - Säkerställ att allt visas korrekt

4. Bygg Main-yta
   - Skapa en enkel screen-komponent
   - Visa endast text som bekräftar att layouten fungerar

5. Bygg Footer
   - Skapa Footer med tre kolumner
   - Använd samma layout-tänk som i tidigare HTML/CSS-projekt
   - Säkerställ korrekt placering och spacing

6. Testa och avsluta
   - Starta appen
   - Kontrollera att inga errors finns
   - Säkerställ att alla komponenter renderas

---

## Viktigt att förstå

- Komponenterna är medvetet enkla
- Knappar och inputs fungerar inte än
- Fokus är struktur och uppdelning
- Funktionalitet kommer i kommande veckor

Vecka 2 handlar om **att få formen på plats**.
