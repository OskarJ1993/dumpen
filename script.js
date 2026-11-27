const articlesData = [
  {
    id: 1,
    category: "hall-of-shame",
    categoryLabel: "Hall of Shame",
    date: "2026-11-24",
    location: "Mellansverige",
    sensitive: true,
    title: "Granskning #418: Kontaktförsök via spelchatt ledde till konfrontation",
    summary: "En man i 40-årsåldern tog kontakt med en fiktiv 13-årig profil i ett populärt onlinespel och bokade därefter möte vid en resecentrumstation.",
    body: [
      "Kontakten inleddes i ett öppet chattforum kopplat till ett onlinespel där åldern på den fiktiva profilen angavs tydligt redan i de första meddelandena.",
      "Under tre dygn drevs konversationen vidare till krypterade chattappar med tydligt sexuellt innehåll och förslag om fysisk träff under helgen.",
      "Vid konfrontationen på plats avbröts mötet omgående. Samtliga anhöriga har lämnats helt utanför publiceringen i enlighet med redaktionens etiska riktlinjer."
    ],
    quote: "Redaktionell notering: All personidentifierande information om tredje part och närstående har avlägsnats före publicering."
  },
  {
    id: 2,
    category: "rattsbevakning",
    categoryLabel: "Rättsbevakning",
    date: "2026-11-21",
    location: "Tingsrätten",
    sensitive: false,
    title: "Rättsbevakning: Frikännande dom belyser luckan vid fiktiva barnprofiler",
    summary: "Genomgång av ett aktuellt domslut där åtal ogillades eftersom kontakten skett med en vuxen som utgett sig för att vara under 15 år.",
    body: [
      "Domstolen konstaterade i sina domskäl att uppsåtet att träffa ett barn i sexuellt syfte var styrkt, men att nuvarande lagtext kräver att ett verkligt barn under 15 år har kontaktats.",
      "Fallet visar tydligt varför lagstiftningen behöver moderniseras så att brottsförberedande handlingar kan lagföras innan ett barn skadas."
    ],
    quote: "Rättspraxis bekräftar gång på gång behovet av en lagändring i brottsbalken."
  },
  {
    id: 3,
    category: "kronikor",
    categoryLabel: "Krönikor",
    date: "2026-11-18",
    location: "Krönika",
    sensitive: false,
    title: "Vuxenvärldens tystnad är förövarnas bästa skydd",
    summary: "Reflektion kring varför samhället fortfarande lägger ansvaret på barn och föräldrar istället för att begränsa vuxnas tillträde till barns digitala rum.",
    body: [
      "Varje gång ett nytt fall uppdagas ställs frågan om hur barn kan skydda sig bättre på nätet. Men ansvaret kan aldrig vila på en 12-åring.",
      "Det är vi vuxna – lagstiftare, plattformsägare och medborgare – som måste sätta gränserna och se till att kontaktsökande mot barn får kännbara konsekvenser."
    ],
    quote: "Barns trygghet på nätet ska vara en självklarhet, inte ett undantag."
  },
  {
    id: 4,
    category: "overlevare",
    categoryLabel: "Verkligheten för överlevare",
    date: "2026-11-14",
    location: "Berättelse",
    sensitive: false,
    title: "Elin, 24: ”Det tog tio år innan jag vågade berätta vad som hände i chatten”",
    summary: "En personlig berättelse om hur digital grooming i tonåren satte djupa spår och varför vägen till traumavård är avgörande.",
    body: [
      "När Elin var 13 år blev hon kontaktad av en vuxen man på ett hästforum. Det som började som snälla kommentarer övergick snabbt i hot och utpressning.",
      "Idag delar hon sin berättelse för att andra unga ska veta att skammen aldrig tillhör barnet, och för att visa hur viktig snabb samtalsterapi är."
    ],
    quote: "Ingen ska behöva bära hemligheter som en vuxen tvingat på ett barn."
  },
  {
    id: 5,
    category: "hall-of-shame",
    categoryLabel: "Hall of Shame",
    date: "2026-11-11",
    location: "Västsverige",
    sensitive: true,
    title: "Granskning #417: Upprepade kontaktförsök trots tydlig åldersuppgift",
    summary: "Trots att den fiktiva profilen uppgav att hon gick i sjunde klass fortsatte kontaktsökandet och resor bokades till mötesplatsen.",
    body: [
      "Chattloggarna visar hur mannen återkommande bad om bilder och föreslog att träffas efter skoltid.",
      "Vid mötet på plats konfronterades mannen med utdrag ur konversationen. Underlaget har arkiverats och granskats enligt redaktionens rutiner."
    ],
    quote: "Redaktionell notering: Eventuella misstankar om brott mot riktiga barn överlämnas alltid direkt till polisen."
  },
  {
    id: 6,
    category: "rattsbevakning",
    categoryLabel: "Rättsbevakning",
    date: "2026-11-06",
    location: "Lagstiftning",
    sensitive: false,
    title: "Jämförelse: Så fungerar polisens brottsprovokation i Norge och Storbritannien",
    summary: "En översikt över hur andra europeiska länder utformat sin lagstiftning för att kunna gripa vuxna som söker upp fiktiva barnprofiler.",
    body: [
      "I både Norge och Storbritannien är det straffbart att stämma träff i sexuellt syfte med någon man tror är ett barn, även om motparten i själva verket är en polis eller fiktiv profil.",
      "Erfarenheterna visar att lagstiftningen har en tydlig avskräckande effekt och gör det möjligt att identifiera personer som även begått brott mot riktiga barn."
    ],
    quote: "Sverige har alla möjligheter att införa motsvarande skydd för barn."
  }
];

let blurSensitive = true;
let activeCategory = "alla";
let searchQuery = "";
let signatureCount = 148920;
const signatureGoal = 200000;

const articlesGrid = document.getElementById("articlesGrid");
const toggleBlurBtn = document.getElementById("toggleBlurBtn");
const blurBtnLabel = document.getElementById("blurBtnLabel");
const contentNotice = document.getElementById("contentNotice");
const searchInput = document.getElementById("searchInput");
const drawerSearchInput = document.getElementById("drawerSearchInput");
const filterTabs = document.querySelectorAll(".filter-tab");

function setCategoryFilter(category) {
  activeCategory = category;
  filterTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === category);
  });
  renderArticles();
}

function renderArticles() {
  const filtered = articlesData.filter((item) => {
    const matchesCat = activeCategory === "alla" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    articlesGrid.innerHTML = `<p style="grid-column: 1 / -1; color: var(--text-muted); padding: 20px 0;">Inga inlägg matchade din sökning.</p>`;
    return;
  }

  articlesGrid.innerHTML = filtered
    .map((item) => {
      const shouldBlur = blurSensitive && item.sensitive;
      return `
        <article class="article-card">
          <div>
            <div class="article-meta">
              <span class="article-cat-pill cat-${item.category}">${item.categoryLabel}</span>
              <span>${item.date}</span>
            </div>
            <h3>${item.title}</h3>
            <div class="article-summary-wrap">
              <p class="article-summary ${shouldBlur ? "is-blurred" : ""}" id="summary-${item.id}">
                ${item.summary}
              </p>
              ${
                shouldBlur
                  ? `<button class="reveal-overlay-btn" data-reveal="${item.id}">Visa sammanfattning</button>`
                  : ""
              }
            </div>
          </div>
          <div class="article-footer">
            <span class="article-location">${item.location}</span>
            <button class="read-more-btn" data-read-article="${item.id}">Läs hela inlägget →</button>
          </div>
        </article>
      `;
    })
    .join("");
}

toggleBlurBtn.addEventListener("click", () => {
  blurSensitive = !blurSensitive;
  blurBtnLabel.textContent = `Känslighetsfilter: ${blurSensitive ? "PÅ" : "AV"}`;
  contentNotice.classList.toggle("hidden", !blurSensitive);
  renderArticles();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  drawerSearchInput.value = searchQuery;
  renderArticles();
});

drawerSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  searchInput.value = searchQuery;
  renderArticles();
});

drawerSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    closeSidebar();
    document.getElementById("senaste").scrollIntoView({ behavior: "smooth" });
  }
});

document.getElementById("headerSearchBtn").addEventListener("click", () => {
  document.getElementById("senaste").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => searchInput.focus(), 300);
});

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setCategoryFilter(tab.dataset.filter);
  });
});

document.querySelectorAll("[data-nav-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    setCategoryFilter(link.dataset.navFilter);
    closeSidebar();
  });
});

articlesGrid.addEventListener("click", (e) => {
  const revealBtn = e.target.closest("[data-reveal]");
  if (revealBtn) {
    const id = revealBtn.dataset.reveal;
    const summaryEl = document.getElementById(`summary-${id}`);
    if (summaryEl) {
      summaryEl.classList.remove("is-blurred");
      revealBtn.remove();
    }
    return;
  }

  const readBtn = e.target.closest("[data-read-article]");
  if (readBtn) {
    const id = Number(readBtn.dataset.readArticle);
    openArticleModal(id);
  }
});

const sideDrawer = document.getElementById("sideDrawer");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const openSidebarBtn = document.getElementById("openSidebarBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");

function openSidebar() {
  sideDrawer.classList.add("open");
  sidebarBackdrop.classList.add("open");
  sideDrawer.setAttribute("aria-hidden", "false");
  openSidebarBtn.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  sideDrawer.classList.remove("open");
  sidebarBackdrop.classList.remove("open");
  sideDrawer.setAttribute("aria-hidden", "true");
  openSidebarBtn.setAttribute("aria-expanded", "false");
}

openSidebarBtn.addEventListener("click", openSidebar);
closeSidebarBtn.addEventListener("click", closeSidebar);
sidebarBackdrop.addEventListener("click", closeSidebar);

sideDrawer.querySelectorAll("a.side-link").forEach((link) => {
  link.addEventListener("click", closeSidebar);
});

const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeLabel = document.getElementById("themeLabel");

themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  themeLabel.textContent = isDark ? "Ljust läge" : "Mörkt läge";
});

function openArticleModal(id) {
  const article = articlesData.find((a) => a.id === id);
  if (!article) return;

  document.getElementById("modalCategory").textContent = article.categoryLabel;
  document.getElementById("modalDate").textContent = `${article.date} • ${article.location}`;
  document.getElementById("modalTitle").textContent = article.title;
  document.getElementById("modalSummary").textContent = article.summary;

  const bodyHtml =
    article.body.map((p) => `<p>${p}</p>`).join("") +
    (article.quote ? `<div class="reader-quote">${article.quote}</div>` : "");
  document.getElementById("modalBody").innerHTML = bodyHtml;

  openModal("articleModal");
}

function openModal(modalId) {
  closeSidebar();
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
}

document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(trigger.dataset.modal);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", closeAllModals);
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeAllModals();
  });
});

document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.parentElement;
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".accordion-item").forEach((i) => {
      i.classList.remove("open");
      i.querySelector(".acc-icon").textContent = "+";
    });
    if (!isOpen) {
      item.classList.add("open");
      trigger.querySelector(".acc-icon").textContent = "−";
    }
  });
});

const toastEl = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 4000);
}

document.getElementById("petitionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  signatureCount += 1;
  document.getElementById("signatureCount").textContent = signatureCount.toLocaleString("sv-SE");
  const pct = Math.min(100, (signatureCount / signatureGoal) * 100).toFixed(1);
  document.getElementById("meterFill").style.width = `${pct}%`;
  e.target.reset();
  closeAllModals();
  showToast("Tack! Din underskrift i namninsamlingen har registrerats.");
});

document.getElementById("tipForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  closeAllModals();
  showToast("Tack! Ditt tips har tagits emot av redaktionen.");
});

document.getElementById("relativeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  closeAllModals();
  showToast("Din förfrågan har skickats till Dumpens Anhöriggrupp.");
});

document.getElementById("sponsorForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  closeAllModals();
  showToast("Tack för er intresseanmälan! Vi återkommer inom kort.");
});

function triggerQuickExit() {
  window.location.replace("https://www.smhi.se/");
}

document.getElementById("quickExitBtn").addEventListener("click", triggerQuickExit);

let lastEscTime = 0;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAllModals();
    closeSidebar();
    const now = Date.now();
    if (now - lastEscTime < 600) {
      triggerQuickExit();
    }
    lastEscTime = now;
  }
});

renderArticles();
