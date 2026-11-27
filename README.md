# Dumpen.se — Redaktionell Webbprototyp

En modern, tillgänglig och strukturerad webbdesignprototyp framtagen för **Dumpen.se**. Designen samlar verksamhetens tre huvudspår — **granskande journalistik**, **opinionsbildning för lagändring** samt **ideellt anhörig- och vårdstöd** — i ett lugnt och lättnavigerat gränssnitt.

---

## Designmål & Koncept

Nuvarande webbplats rymmer många viktiga delar i en flerradig meny. I den här prototypen har strukturen renodlats för att ge både snabba överblickar och trygga handlingsvägar:

* **Ren enradig header + utfällbar sidomeny:** Samtliga 14 avdelningar (*Hall of Shame*, *Rättsbevakning*, *Krönikor*, *Verkligheten för överlevare*, *Föreningen Dumpen*, *Namninsamling*, *Tryggare Barn*, *Sponsorer*, *Handla Dumpenprylar*, *Dumpens Anhöriggrupp*, *Handledning*, *Dumpen FAQ*, *Välkommen till Dumpen!* och *Tipsa oss!*) är samlade i en kategoriserad sidomeny (`drawer`) med inbyggd sökfunktion.
* **Tydlig zondelning:**
  1. **Uppdrag & Namninsamling:** Kärnfull introduktion med live-mätare för pågående lagändringsupprop.
  2. **Redaktionellt arkiv:** Filtrerbart flöde med fritextsökning och artikelläsare.
  3. **Föreningen & Engagemang:** Dedikerade kort för *Föreningen Dumpen*, *Tryggare Barn*, *Dumpenprylar* och *Sponsorer*.
  4. **Anhöriggrupp & Handledning:** Separata, lugna ingångar för närstående och akuta hjälplinjer.
* **Redaktionell typografi & färgpalett:** Varm, högkontrast-bas (`#F7F6F2`) kombinerad med typsnitten **Newsreader** (rubriker och läsvy) och **Inter** (gränssnitt), samt en avgränsad bärnstensaccent (`#B84A14`) för primära handlingar.

---

## Funktioner

* **Utfällbar sidomeny & snabbsök:** Filtrera artiklar och hitta rätt avdelning direkt från menyn eller toppbaren.
* **Känslighetsfilter (Skyddat läsläge):** Sammanfattningar av känsliga publiceringar i *Hall of Shame* är oskarpa som standard och kan visas individuellt eller globalt.
* **Snabbstängning (Quick Exit):** Diskret nödknapp i toppbaren — samt dubbeltryck på `ESC` — som omedelbart ersätter historiken och skickar besökaren vidare till en neutral sida (`smhi.se`).
* **Ljust & mörkt läge:** Växla tema direkt i sidhuvudet.
* **Interaktiva dialogrutor:** Kompletta vyer för artikelläsning, namninsamling (med live-uppdatering av underskrifter), tipsformulär, anhörigkontakt och handledning.
* **Responsiv layout:** Anpassad för mobil, surfplatta och dator utan externa ramverk.

---

## Filstruktur

Projektet är byggt i ren HTML, CSS och JavaScript utan byggsteg eller beroenden:

```text
├── index.html      # Sidstruktur, sidomeny, sektioner och modaler
├── style.css       # Designsystem, färgvariabler, ljust/mörkt tema och responsiv layout
├── script.js       # Filtrering, sök, artikelläsare, modaler och snabbstängning
└── README.md       # Projektdokumentation
```

---

## Kom igång lokalt

1. Lägg `index.html`, `style.css` och `script.js` i samma mapp.
2. Dubbelklicka på `index.html` för att öppna sidan i valfri modern webbläsare, eller starta en lokal utvecklingsserver:

```bash
# Med Python 3
python3 -m http.server 8080

# Med Node.js (npx)
npx serve .
```

Öppna därefter `http://localhost:8080` i webbläsaren.

---

## Vidareutveckling

För produktionssättning kan följande steg kopplas på:
* **CMS / API-koppling:** Ersätt `articlesData` i `script.js` med hämtning från t.ex. WordPress REST API eller ett headless CMS.
* **Formulärhantering & BankID:** Koppla namninsamlingen och tipsformuläret mot säkra endpoints samt Swish-integration för Föreningen Dumpen.
