// D'Lake – shared site logic. Constants at the top are meant to be edited by the owner.
window.DLAKE = (() => {
  const PHONE = "+359878693590";
  const PHONE_LABEL = "+359 87 869 3590";
  // PROVERITI sa vlasnikom – zimski režim. null = zatvoreno taj dan.
  const HOURS = {
    mon: ["09:00", "17:00"], tue: ["09:00", "17:00"], wed: ["09:00", "17:00"], thu: ["09:00", "17:00"],
    fri: ["09:00", "17:00"], sat: ["09:00", "17:00"], sun: ["09:00", "17:00"]
  };
  const SEASON_NOTE = { bg: "", en: "" }; // npr. "Лятото работим само събота и неделя" – vlasnik popunjava
  const MAPS_URL = "https://www.google.com/maps/place/D'Lake/@41.6363654,24.6903368,17z";
  const WEB3FORMS_KEY = "OVDE_KLJUC";
  // shortcut: placeholder domain, replace before launch (canonical, hreflang, sitemap.xml)
  const SITE_URL = "https://dlake.example/";
  // File names of the 5 pages. For GitHub Pages export rename to index.html, menu.html, …
  const PAGES = { home: "index.html", menu: "menu.html", hut: "hizhata.html", how: "kak-da-stignete.html", contact: "kontakt.html" };

  const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const PISTA = { blue: "#2A6FB5", red: "#C8362B", black: "#1E1B18" };

  const T = {
    bg: {
      home: "Начало", menu: "Меню", hut: "Хижата", how: "Как да стигнете", contact: "Контакт",
      sub: "Bar & Grill · Пампорово", openUntil: "Отворено до", closedOpen: "Затворено · отваряме в", closed: "Затворено",
      call: "Обади се", route: "Как да стигна", openMenu: "Отвори менюто", closeMenu: "Затвори менюто",
      address: "Пампорово, 4703 Смолян, България", hoursTitle: "Работно време", everyDay: "Всеки ден", closedDay: "почивен ден",
      breakfast: "Закуска до 12:00", pages: "Страници", made: "Изработка:",
      days: ["Понеделник", "Вторник", "Сряда", "Четвъртък", "Петък", "Събота", "Неделя"],
      blue: "Синя писта", red: "Червена писта", black: "Черна писта", veg: "Вегетарианско", g: "г", ml: "мл"
    },
    en: {
      home: "Home", menu: "Menu", hut: "The hut", how: "How to get here", contact: "Contact",
      sub: "Bar & Grill · Pamporovo", openUntil: "Open until", closedOpen: "Closed · we open at", closed: "Closed",
      call: "Call us", route: "Directions", openMenu: "Open menu", closeMenu: "Close menu",
      address: "Pamporovo, 4703 Smolyan, Bulgaria", hoursTitle: "Opening hours", everyDay: "Every day", closedDay: "closed",
      breakfast: "Breakfast until 12:00", pages: "Pages", made: "Made by",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      blue: "Blue slope", red: "Red slope", black: "Black slope", veg: "Vegetarian", g: "g", ml: "ml"
    }
  };

  // CENE U EVRIMA – UNETI KAD VLASNIK POŠALJE MENI. veg: PROVERITI sa vlasnikom.
  // staza: blue = lako između spustova, red = srednje, black = ozbiljan obrok
  const MENU = [
    { id: "mekichki", cat: "zakuska", bg: "Домашни мекички с пудра захар и прясно сирене + чай с мед", en: "Homemade mekitsi with powdered sugar and fresh white cheese + tea with honey", g: 300, staza: "blue", veg: true, price: null },
    { id: "filiyki", cat: "zakuska", bg: "Пържени филийки с домашно сладко и прясно сирене + чай с мед", en: "French toast with homemade jam and fresh white cheese + tea with honey", g: 300, staza: "blue", veg: true, price: null },
    { id: "omlet", cat: "zakuska", bg: "Пухкав омлет с чедър и чипс от сланина", en: "Fluffy omelette with cheddar and bacon crisps", g: 300, staza: "red", veg: false, price: null },
    { id: "barkani-yaytsa", cat: "zakuska", bg: "Бъркани яйца със суджук", en: "Scrambled eggs with sudzhuk", g: 300, staza: "red", veg: false, price: null },

    { id: "smilyanski-bob", cat: "supi", bg: "Смилянски боб", en: "Smilyan bean soup", g: 300, ml: true, staza: "blue", veg: false, img: "uploads/gm_14.jpg", price: null },
    { id: "pileshka-supa", cat: "supi", bg: "Супа от домашно пиле", en: "Homemade chicken soup", g: 300, ml: true, staza: "blue", veg: false, price: null },
    { id: "shkembe", cat: "supi", bg: "Шкембе чорба", en: "Tripe soup", g: 300, ml: true, staza: "red", veg: false, price: null },
    { id: "teleshko-vareno", cat: "supi", bg: "Телешко варено", en: "Beef broth with boiled beef", g: 300, ml: true, staza: "red", veg: false, price: null },
    { id: "manatarki", cat: "supi", bg: "Крем супа от манатарки", en: "Cream of porcini soup", g: 300, ml: true, staza: "blue", veg: false, img: "uploads/gm_22.jpg", price: null },

    { id: "salata-dlake", cat: "salati", bg: "Салата D'Lake", dbg: "смилянски боб с лютеница, домашно кьопоолу, печена чушка и овче сирене", en: "D'Lake salad", den: "Smilyan beans with lyutenitsa, homemade kyopoolu, roasted pepper and sheep's cheese", g: 400, staza: "blue", veg: true, price: null },
    { id: "balgarska", cat: "salati", bg: "Българска салата", dbg: "домати, краставици, печена чушка, червен лук, овче сирене", en: "Bulgarian salad", den: "tomatoes, cucumbers, roasted pepper, red onion, sheep's cheese", g: 350, staza: "blue", veg: true, price: null },
    { id: "kiselo-zele", cat: "salati", bg: "Салата кисело зеле", en: "Sauerkraut salad", g: 200, staza: "blue", veg: true, price: null },
    { id: "tsarska-turshiya", cat: "salati", bg: "Царска туршия", en: "Tsarska turshiya (pickled vegetables)", g: 200, staza: "blue", veg: true, img: "uploads/gm_19.jpg", price: null },
    { id: "topenitsa", cat: "salati", bg: "Родопска топеница", dbg: "орехи, чесън, печена чушка, чили, цедено мляко, зехтин и домашен хляб", en: "Rhodope topenitsa", den: "walnuts, garlic, roasted pepper, chilli, strained yoghurt, olive oil and homemade bread", g: 200, staza: "blue", veg: true, price: null },
    { id: "lyuti-chushki", cat: "salati", bg: "Люти чушки", en: "Hot peppers", g: 50, staza: "blue", veg: true, price: null },

    { id: "svinski-gardi", cat: "mandzhurlyatsi", bg: "Свински гърди със запечено кисело зеле", en: "Pork belly with baked sauerkraut", g: 350, staza: "black", veg: false, price: null },
    { id: "sarmichki", cat: "mandzhurlyatsi", bg: "Сармички с кайма и кисело мляко", en: "Cabbage rolls with minced meat and yoghurt", g: 300, staza: "red", veg: false, price: null },

    { id: "bob-sudzhuk", cat: "osnovni", bg: "Запечен смилянски боб с домашен суджук", en: "Baked Smilyan beans with homemade sudzhuk", g: 400, staza: "red", veg: false, price: null },
    { id: "teleshki-kyufteta", cat: "osnovni", bg: "Пържени телешки кюфтета (2 бр.) с домашна лютеница и пържени картофи", en: "Fried beef meatballs (2 pcs) with homemade lyutenitsa and fries", g: 350, staza: "red", veg: false, price: null },
    { id: "teleshki-buzi", cat: "osnovni", bg: "Телешки бузи със запечено кисело зеле", en: "Beef cheeks with baked sauerkraut", g: 400, staza: "black", veg: false, price: null },
    { id: "kachamak-sirene", cat: "osnovni", bg: "Качамак със сирене", en: "Kachamak (Rhodope polenta) with white cheese", g: 300, staza: "red", veg: true, price: null },
    { id: "kachamak-teleshko", cat: "osnovni", bg: "Качамак с дърпано телешко", en: "Kachamak with pulled beef", g: 400, staza: "red", veg: false, img: "uploads/gm_04.jpg", price: null },
    { id: "pileshki-hapki", cat: "osnovni", bg: "Пилешки хапки с бекон и манатарка", en: "Chicken bites with bacon and porcini", g: 300, staza: "red", veg: false, img: "uploads/gm_13.jpg", price: null },
    { id: "sazdarma", cat: "osnovni", bg: "Телешка саздърма със зелени домати и праз лук", en: "Beef sazdarma with green tomatoes and leeks", g: 300, staza: "red", veg: false, price: null },
    { id: "manatarka-maslo", cat: "osnovni", bg: "Манатарка в масло", en: "Porcini in butter", g: 200, staza: "blue", veg: true, price: null },
    { id: "burger", cat: "osnovni", bg: "Телешки чийзбургер „Блек ангъс“ с пържени картофи и кисели краставички", en: "Black Angus beef cheeseburger with fries and pickles", g: 350, staza: "black", veg: false, img: "uploads/gm_25.jpg", price: null },
    { id: "dzholan", cat: "osnovni", bg: "Свински джолан, печен на бавен огън, с кисело зеле", en: "Slow-roasted pork knuckle with sauerkraut", g: 800, staza: "black", veg: false, price: null },
    { id: "kyufteta-garnitura", cat: "osnovni", bg: "2-ка пържени кюфтета с гарнитура", en: "Two fried meatballs with a side", g: 300, staza: "red", veg: false, price: null },
    { id: "kartofi", cat: "osnovni", bg: "Пържени картофи", en: "French fries", g: 150, staza: "blue", veg: true, price: null },
    { id: "kartofi-sirene", cat: "osnovni", bg: "Пържени картофи със сирене", en: "Fries with white cheese", g: 200, staza: "blue", veg: true, price: null },
    { id: "kartofi-shaybichki", cat: "osnovni", bg: "Домашни картофи на шайбички", en: "Homemade potato rounds", g: 150, staza: "blue", veg: true, price: null },

    { id: "pitsa-dlake", cat: "pitsa", bg: "Пица D'Lake", dbg: "доматен сос, чоризо, пеперони, шунка, луканка, моцарела", en: "D'Lake pizza", den: "tomato sauce, chorizo, pepperoni, ham, lukanka, mozzarella", g: 300, staza: "red", veg: false, price: null },
    { id: "pitsa-peperoni", cat: "pitsa", bg: "Пеперони", dbg: "доматен сос, пеперони, моцарела", en: "Pepperoni", den: "tomato sauce, pepperoni, mozzarella", g: 300, staza: "red", veg: false, price: null },
    { id: "pitsa-salchita", cat: "pitsa", bg: "Салчита", dbg: "доматен сос, луканка, гъби и пресен домат", en: "Salchita", den: "tomato sauce, lukanka, mushrooms and fresh tomato", g: 300, staza: "red", veg: false, price: null },
    { id: "pitsa-margarita", cat: "pitsa", bg: "Маргарита", dbg: "доматен сос, моцарела и пресни домати", en: "Margherita", den: "tomato sauce, mozzarella and fresh tomatoes", g: 300, staza: "blue", veg: true, price: null },

    { id: "karbonara", cat: "pasta", bg: "Талиателе Карбонара", en: "Tagliatelle carbonara", g: 300, staza: "red", veg: false, price: null },
    { id: "boloneze", cat: "pasta", bg: "Талиателе Болонезе от телешка кайма „Блек ангъс“", en: "Tagliatelle Bolognese with Black Angus minced beef", g: 300, staza: "red", veg: false, img: "uploads/gm_11.jpg", price: null },

    { id: "parlenka", cat: "hlyab", bg: "Пърленка", en: "Parlenka (Bulgarian flatbread)", g: 150, staza: "blue", veg: true, price: null },
    { id: "parlenka-motsarela", cat: "hlyab", bg: "Пърленка с моцарела", en: "Parlenka with mozzarella", g: 220, staza: "blue", veg: true, img: "uploads/gm_18.jpg", price: null },
    { id: "pitka-baba", cat: "hlyab", bg: "Питката на баба", en: "Grandma's bread", g: 100, staza: "blue", veg: true, price: null },

    { id: "sudzhuk", cat: "barbekyu", bg: "Домашен суджук", en: "Homemade sudzhuk", g: 300, staza: "red", veg: false, img: "uploads/gm_27.jpg", price: null },
    { id: "kebapcheta", cat: "barbekyu", bg: "Телешки кебапчета с гарнитура", en: "Beef kebapcheta with a side", g: 300, staza: "red", veg: false, price: null },
    { id: "skara-3", cat: "barbekyu", bg: "3-ка скара с гарнитура", en: "Mixed grill (three pieces) with a side", g: 300, staza: "red", veg: false, price: null },
    { id: "pleskavitsa", cat: "barbekyu", bg: "Плескавица в домашна питка с гарнитура", en: "Pleskavitsa in homemade bread with a side", g: 250, staza: "red", veg: false, price: null },
    { id: "svinski-vrat", cat: "barbekyu", bg: "Маринован свински врат", en: "Marinated pork neck", g: 250, staza: "red", veg: false, price: null },
    { id: "ribay", cat: "barbekyu", bg: "Телешки рибай стек с гарнитура", en: "Beef ribeye steak with a side", g: 350, staza: "black", veg: false, price: null },
    { id: "garnitura", cat: "barbekyu", bg: "Гарнитура", en: "Side dish", g: 150, staza: "blue", veg: true, price: null },

    { id: "cheesecake", cat: "deserti", bg: "Домашен чийзкейк с маскарпоне", en: "Homemade mascarpone cheesecake", g: 120, staza: "blue", veg: true, price: null },
    { id: "kyunefe", cat: "deserti", bg: "Кюнефе", en: "Künefe", g: 150, staza: "blue", veg: true, price: null },
    { id: "domashna-torta", cat: "deserti", bg: "Домашна торта", en: "Homemade cake", g: 150, staza: "blue", veg: true, img: "uploads/gm_21.jpg", price: null }
  ];
  const CATS = [
    { id: "zakuska", bg: "Закуска (до 12:00)", en: "Breakfast (until 12:00)" },
    { id: "supi", bg: "Супи", en: "Soups" },
    { id: "salati", bg: "Салати", en: "Salads" },
    { id: "mandzhurlyatsi", bg: "Манджурляци", en: "Rhodope stews" },
    { id: "osnovni", bg: "Основни", en: "Mains" },
    { id: "pitsa", bg: "Пица", en: "Pizza" },
    { id: "pasta", bg: "Паста", en: "Pasta", nbg: "Прясна паста талиателе", nen: "Fresh tagliatelle" },
    { id: "hlyab", bg: "Хляб и пърленки", en: "Bread and parlenki" },
    { id: "barbekyu", bg: "Барбекю", en: "Barbecue" },
    { id: "deserti", bg: "Десерти", en: "Desserts" }
  ];

  // --- language ---
  const qs = new URLSearchParams(location.search).get("lang");
  let lang = qs === "en" || qs === "bg" ? qs : (() => { try { return localStorage.getItem("dlake-lang"); } catch (e) { return null; } })();
  if (lang !== "en") lang = "bg";
  document.documentElement.lang = lang;
  const fire = () => dispatchEvent(new Event("dlake"));
  const mq = matchMedia("(max-width: 760px)");
  mq.addEventListener("change", fire);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    try { localStorage.setItem("dlake-lang", l); } catch (e) {}
    try { const u = new URL(location.href); l === "en" ? u.searchParams.set("lang", "en") : u.searchParams.delete("lang"); history.replaceState(null, "", u); } catch (e) {}
    document.documentElement.lang = l;
    fire();
  }

  // --- time / hours (Europe/Sofia) ---
  const toMin = s => { const [h, m] = s.split(":"); return h * 60 + +m; };
  console.assert(toMin("09:30") === 570, "toMin");
  function sofiaNow() {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Sofia", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const g = t => p.find(x => x.type === t).value;
    return { day: g("weekday").toLowerCase().slice(0, 3), min: (+g("hour") % 24) * 60 + +g("minute") };
  }
  function status() {
    const t = T[lang], { day, min } = sofiaNow(), i = DAYS.indexOf(day), h = HOURS[day];
    if (h && min >= toMin(h[0]) && min < toMin(h[1])) return { open: true, text: `${t.openUntil} ${h[1]}` };
    for (let k = 0; k < 8; k++) {
      const hh = HOURS[DAYS[(i + k) % 7]];
      if (!hh || (k === 0 && min >= toMin(hh[0]))) continue;
      return { open: false, text: `${t.closedOpen} ${hh[0]}` };
    }
    return { open: false, text: t.closed };
  }
  function hoursLines() {
    const t = T[lang], v = DAYS.map(d => HOURS[d] ? HOURS[d].join("–") : t.closedDay);
    return v.every(x => x === v[0]) ? [{ d: t.everyDay, h: v[0] }] : DAYS.map((d, i) => ({ d: t.days[i], h: v[i] }));
  }
  const LD_DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  const openingHoursLD = () => DAYS.map((d, i) => HOURS[d] && `${LD_DAYS[i]} ${HOURS[d][0]}-${HOURS[d][1]}`).filter(Boolean);

  // --- SEO helpers ---
  function tag(sel, make) { let el = document.head.querySelector(sel); if (!el) { el = make(); document.head.appendChild(el); } return el; }
  function meta(attr, key, val) { tag(`meta[${attr}="${key}"]`, () => { const m = document.createElement("meta"); m.setAttribute(attr, key); return m; }).setAttribute("content", val); }
  function link(rel, href, hreflang) {
    const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
    const l = tag(sel, () => { const x = document.createElement("link"); x.rel = rel; if (hreflang) x.hreflang = hreflang; return x; });
    l.href = href;
  }
  function seo(page, title, desc) {
    const base = page === "home" ? SITE_URL : SITE_URL + PAGES[page];
    document.title = title;
    meta("name", "description", desc);
    meta("property", "og:title", title);
    meta("property", "og:description", desc);
    meta("property", "og:image", SITE_URL + "uploads/gm_48.jpg");
    meta("property", "og:type", "website");
    meta("property", "og:locale", lang === "en" ? "en_GB" : "bg_BG");
    link("canonical", lang === "en" ? base + "?lang=en" : base);
    link("alternate", base, "bg");
    link("alternate", base + "?lang=en", "en");
    link("alternate", base, "x-default");
  }
  function ld(id, obj) {
    const s = tag(`script#${id}`, () => { const x = document.createElement("script"); x.type = "application/ld+json"; x.id = id; return x; });
    s.textContent = JSON.stringify(obj);
  }
  const restaurantLD = () => ld("ld-restaurant", {
    "@context": "https://schema.org", "@type": "Restaurant", name: "D'Lake", servesCuisine: "Bulgarian",
    address: { "@type": "PostalAddress", addressLocality: "Пампорово", postalCode: "4703", addressRegion: "Смолян", addressCountry: "BG" },
    geo: { "@type": "GeoCoordinates", latitude: 41.6363654, longitude: 24.6903368 },
    telephone: PHONE, openingHours: openingHoursLD(), hasMenu: SITE_URL + PAGES.menu, acceptsReservations: true,
    image: SITE_URL + "uploads/gm_48.jpg", url: SITE_URL
  });

  // --- photo reveal on scroll (opacity + 12px) ---
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = "1"; e.target.style.transform = "none"; io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -40px 0px" });
    const scan = () => document.querySelectorAll("[data-reveal]:not([data-rv])").forEach(el => {
      el.setAttribute("data-rv", "1");
      el.style.opacity = "0"; el.style.transform = "translateY(12px)"; el.style.transition = "opacity .5s ease-out, transform .5s ease-out";
      io.observe(el);
    });
    new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
    scan();
  }

  // smooth scroll to an element id, below the fixed header + sticky bar
  function scrollToId(id, offset) {
    const el = id && document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (offset || 88), behavior: reduce ? "auto" : "smooth" });
  }

  const pista = k => ({ color: PISTA[k], label: T[lang][k] });
  const qty = m => `${m.g} ${m.ml ? T[lang].ml : T[lang].g}`;

  return {
    PHONE, PHONE_LABEL, HOURS, SEASON_NOTE, MAPS_URL, WEB3FORMS_KEY, SITE_URL, PAGES, MENU, CATS, T, reduce,
    lang: () => lang, t: () => T[lang], setLang, mobile: () => mq.matches,
    sofiaNow, status, hoursLines, seo, ld, restaurantLD, scrollToId, pista, qty
  };
})();
