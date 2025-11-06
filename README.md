# 🏙️ BrusselsExplorer – Ontdek Musea in Brussel

## 🌍 Beschrijving
**BrusselsExplorer** is een interactieve webapplicatie die Brusselse musea toont via de **opendata.brussels API**.  
Gebruikers kunnen musea **bekijken, zoeken, filteren en opslaan als favorieten**.  
De applicatie gebruikt echte Brusselse open data en is ontwikkeld als onderdeel van het vak **Dynamic Web**.

---

## ✨ Functionaliteiten

- ✅ **Data ophalen** van de opendata.brussels API (`museums` dataset)  
- 🔍 **Zoekfunctie** op naam van het museum  
- 💾 **Favorieten opslaan** met LocalStorage (blijft bewaard tussen sessies)  
- ❤️ **Favorieten bekijken en verwijderen**  
- 📱 **Responsive design** (werkt op desktop en mobiel)  
- 💅 **Visueel aantrekkelijke interface** met moderne CSS  

---

## ⚙️ Gebruikte technologieën

- **HTML5**
- **CSS3 (Flexbox + responsive design)**
- **JavaScript (ES6)**  
  - `const`, `let`, arrow functions  
  - `fetch()` voor API-calls  
  - Array methods: `.map()`, `.filter()`, `.forEach()`  
  - Template literals  
  - Event listeners  
  - LocalStorage  
  - Conditional (ternary) operator

---

## 🔗 Gebruikte API

**Dataset:** [https://opendata.brussels.be/explore/dataset/museums](https://opendata.brussels.be/explore/dataset/museums)

**Endpoint:**

---

## 🧩 Technische vereisten – implementatieoverzicht

| Vereiste | Implementatie (in `script.js`) |
|-----------|--------------------------------|
| **DOM-manipulatie** | Functie `displayData()` maakt dynamisch kaarten aan met `createElement` (lijn 25–55) |
| **Events** | Zoeken (`input` event), favorietenknoppen (`click` event) |
| **Modern JS** | Gebruik van `const`, arrow functions, template literals |
| **Iteratie & arrays** | `.forEach()`, `.filter()`, `.findIndex()` |
| **Fetch + JSON** | Functie `fetchData()` gebruikt `fetch()` en `await` |
| **LocalStorage** | Functie `toggleFavorite()` slaat favorieten op (lijn 70–90) |
| **Formulier validatie** | Zoekveld checkt of input aanwezig is |
| **Responsive design** | CSS met Flexbox + media query |
| **Gebruikerservaring** | Hover-effecten, iconen, duidelijke knoppen |

---

## 🧰 Installatiehandleiding

1. Download of clone deze repository  
   ```bash
   git clone https://github.com/GoldenAit/brussels-explorer.git
