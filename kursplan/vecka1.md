# Vecka 1 – Introduktion & arbetssätt (React Native + JavaScript)

## Veckans syfte

Syftet med vecka 1 är att introducera **React Native** och skapa en tydlig helhetsförståelse
för hur kursen är uppbyggd. Fokus ligger på att förstå **hur React fungerar**, hur
komponentbaserad utveckling skiljer sig från klassisk JavaScript-utveckling och hur
projektet är strukturerat.

Målet är trygghet och förståelse – inte mängden kod.

---

## Vad vi ska göra

Under vecka 1 ska vi arbeta med följande moment:

- Gå igenom kursens upplägg, mål och arbetssätt
- Förstå vad React Native är och när det används
- Förstå skillnaden mellan:
  - klassisk JavaScript-utveckling
  - komponentbaserad utveckling i React
- Introduktion till komponenttänk:
  - vad en komponent är
  - varför vi delar upp UI i komponenter
- Gå igenom projektets helhet och struktur
- Bekanta oss med utvecklingsmiljön:
  - VS Code
  - PowerShell
  - Expo
- Starta projektet lokalt
- Säkerställa att projektet fungerar i webbläsare eller emulator
- Göra små, enkla ändringar (t.ex. ändra text) för att se resultat direkt

---

## Hur ska vi tänka

Under vecka 1 ska vi arbeta lugnt och metodiskt.

Vi ska:
- fokusera på att förstå hur React Native fungerar
- tänka lager på lager och inte bygga allt på en gång
- läsa och förstå kod innan vi skriver mycket själva
- se projektet som en helhet, inte som lösa filer
- våga testa och ändra utan att vara rädda för att göra fel

Målet är inte att kunna allt, utan att förstå grunderna ordentligt.

---

## Pseudokod

1. Förstå kursens helhet
   - Gå igenom kursens mål
   - Förstå hur projektet kommer byggas steg för steg
   - Förstå vad vi ska göra senare i kursen

2. Förstå React-tänket
   - Vad är en komponent
   - Hur UI byggs upp av komponenter
   - Skillnad mot klassisk DOM-manipulation

3. Starta projektet
   - Öppna projektmappen
   - Öppna projektet i VS Code
   - Starta projektet med Expo
   - Kontrollera att appen körs

4. Utforska projektets struktur
   - Identifiera huvudfiler
   - Förstå var komponenter ska ligga
   - Förstå hur projektet är uppbyggt

5. Testa och avsluta
   - Gör en liten ändring i koden
   - Spara och se att ändringen visas
   - Bekräfta att projektet fungerar lokalt


## Starta React Native-projekt med JavaScript
1. Öppna den mapp där projektet ska skapas  
2. Öppna **PowerShell** i mappen
3. Skapa ett nytt React Native-projekt med JavaScript:
npx create-expo-app Frontendutveckling-React-Native-JS -t expo-template-blank
4. Gå in i projektmappen:
cd Frontendutveckling-React-Native-JS
5. Installera stöd för web:
npx expo install react-dom react-native-web
6. Öppna projektet i VS Code:
code .
7. Starta projektet:
npm start