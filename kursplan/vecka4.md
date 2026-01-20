# Vecka 4 – Props och interaktion (React Native)

## Veckans syfte

Syftet med vecka 4 är att förstå hur **komponenter samarbetar i React Native**
och hur **interaktion sker via props och events**, i stället för att allt ligger i en fil.

Fokus ligger på **kommunikation mellan komponenter** och **användarinteraktion**.

---

## Vad vi ska göra

Under vecka 4 ska vi arbeta med följande moment:

- Skicka data mellan komponenter med **props**
- Skicka funktioner som props (`onPress`, callbacks)
- Hantera användarhändelser
- Knappar och enklare input
- Samspel mellan flera komponenter
- Dela upp kod i:
  - screens
  - ui-komponenter
  - functions (logik)

---

## Hur ska vi tänka

Under vecka 4 ska vi tänka i **parent → child**.

Vi ska:
- Låta **screens** äga state
- Skicka data och funktioner ner till UI-komponenter
- Undvika logik i knappar och små komponenter
- Återanvända UI-komponenter med props
- Tydligt separera:
  - state
  - logik
  - presentation

Målet är att **inte bygga allt i en komponent**.

---

## Pseudokod

1. Skapa en screen
   - Exempel: `ContactScreen`
   - Håller `useState`
   - Håller submit- och reset-logik

2. Skapa UI-komponenter
   - `SubmitButton`
   - `ResetButton`
   - `SubmitConfirmation`

3. Skicka props
   - Skicka `onPress` till knappar
   - Skicka `message` till bekräftelse-komponenten

4. Hantera events
   - `onPress` för knappar
   - `onChangeText` för input

5. Validera data
   - Flytta validering till `functions`
   - Returnera resultat till screen

6. Visa feedback
   - Visa fel vid validering
   - Visa bekräftelse vid lyckad submit

---

## Viktigt att förstå

- Props skickar data **nedåt**
- State ska finnas så högt upp som behövs
- UI-komponenter ska vara enkla och återanvändbara
- Screens ansvarar för logik och flöde
- React Native bygger interaktion via events, inte DOM

Vecka 4 handlar om **struktur, props och interaktion mellan komponenter**.
