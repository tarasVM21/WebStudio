const $ = (selector) => document.querySelector(selector);
const home = document.body.classList.contains("home");
const assets = home ? "assets/" : "../assets/";
const menu = $(".menu");
function toggleMenu(open) {
  $("nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggleMenu(!$(".open"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $(".open")) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("header")) toggleMenu(false);
});
if (home) {
  swipe($(".hero"), move);
  const intro = $(".intro");
  const slides = [
    ["studio", intro.innerHTML],
    [
      "code",
      "<small>Веброзробка</small><h1>Сайти для<br><em>людей.</em></h1><p>Від першого ескізу до запуску продумуємо кожен крок відвідувача на сайті.</p>",
    ],
    [
      "design",
      "<small>Брендинг</small><h1>Власний стиль<br>для <em>бренду.</em></h1><p>Поєднуємо колір, типографіку й графіку в єдину візуальну мову для вашого бізнесу.</p>",
    ],
  ];
  let index = 0;
  function move(step) {
    index = (index + step + slides.length) % slides.length;
    $(".scene").src = assets + slides[index][0] + ".webp";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      intro.animate(
        [
          { opacity: 0.3, transform: "translateY(12px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 350 },
      );
    intro.innerHTML = slides[index][1];
    $(".pager strong").textContent = "0" + (index + 1);
    $(".pager i").style.setProperty(
      "--progress",
      (100 * (index + 1)) / slides.length + "%",
    );
  }
  $(".pager button").onclick = () => move(-1);
  $(".pager button:last-child").onclick = () => move(1);
}
const projects = [
  [
    "golden",
    "New Orlean vs Golden Star",
    "Дизайн",
    "Афіша баскетбольного матчу. Яскраві мазки повторюють рух гравців і підкреслюють момент боротьби за м’яч.",
  ],
  [
    "prime",
    "Prime",
    "Маркетинг",
    "Мінімалістична кампанія для навушників. На нейтральному тлі увагу привертає силует самого продукту.",
  ],
  [
    "tv",
    "Inspiration has no Borders",
    "Вебсайти",
    "Темний інтерфейс для добірки творчих проєктів. Велика типографіка задає порядок перегляду робіт.",
  ],
  [
    "tehnokrak",
    "Технокряк",
    "Вебсайти",
    "Сайт команди з картками фахівців. Однакова композиція портретів спрощує пошук потрібної людини.",
  ],
  [
    "restaurant",
    "Seafood",
    "Застосунки",
    "Концепція застосунку ресторану морепродуктів з акцентом на фірмову ілюстрацію та швидкий доступ до меню.",
  ],
  [
    "boxes",
    "Boxes",
    "Застосунки",
    "Каталог паковання з вибором розміру та кольору коробок. Світлі відтінки підкреслюють фактуру матеріалу.",
  ],
  [
    "buch",
    "Limited Edition",
    "Дизайн",
    "Журнальна верстка з широкими полями. На розворотах чергуються фотонариси й короткі текстові історії.",
  ],
  [
    "lab",
    "LAB",
    "Маркетинг",
    "Графіка для колекції одягу. Контрастний напис працює і на маленькій бирці, і на рекламних матеріалах.",
  ],
  [
    "busines",
    "Growing Business",
    "Застосунки",
    "Робочий простір для підприємців. На одному екрані зібрані ключові показники та графіки змін.",
  ],
];
const modal = $("#case");
const request = $("#request");
function openBrief() {
  modal.close();
  request.showModal();
}
document
  .querySelectorAll(".brief")
  .forEach((button) => (button.onclick = openBrief));
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = (event) => {
    if (event.target === dialog) dialog.close();
  };
});
function read(key) {
  try {
    return localStorage.getItem("ws:" + key) || "";
  } catch {
    return "";
  }
}
function save(key, value) {
  try {
    localStorage.setItem("ws:" + key, value);
  } catch {}
}
const theme = document.createElement("button");
theme.className = "theme";
theme.setAttribute("aria-label", "Темна тема");
theme.title = "Змінити тему";
theme.innerHTML =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18Z"/></svg>';
$("header .brief").after(theme);
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", dark);
}
setTheme(read("theme") === "dark");
theme.onclick = () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  save("theme", dark ? "dark" : "light");
};
function swipe(element, callback) {
  let x, y;
  element.addEventListener(
    "touchstart",
    (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    },
    { passive: true },
  );
  element.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x;
    if (
      Math.abs(dx) > 60 &&
      Math.abs(dx) > 2 * Math.abs(e.changedTouches[0].clientY - y)
    )
      callback(dx < 0 ? 1 : -1);
  });
}
const favorites = new Set(read("favorites").split(",").filter(Boolean));
const filters = $(".filters");
let category = "Усі",
  query = "",
  current,
  visible = [];
function showCase(item) {
  current = item;
  const [file, title, type, description] = item;
  const saved = favorites.has(file);
  const url = new URL(
    home ? "pages/portfolio.html" : "portfolio.html",
    location.href,
  );
  url.hash = file;
  modal.querySelector("div").innerHTML = `
 <img src="${assets}portfolio-${file}.webp" alt="${title}">
 <article><h2 id="name">${title}</h2>${type}<p>${description}</p>
 <div class="tools"><button class="save" aria-pressed="${saved}">${saved ? "В обраному" : "В обране"}</button>
 <button class="share">Копіювати посилання</button>
 <button class="prev" aria-label="Попередня робота">←</button><button class="next" aria-label="Наступна робота">→</button></div>
 <button class="pill">Обговорити проєкт →</button></article>`;
  $("#case .pill").onclick = () => {
    openBrief();
    form.elements.service.value =
      { Вебсайти: "Вебсайт", Застосунки: "Застосунок", Дизайн: "Брендинг" }[
        type
      ] || type;
    updateOptions();
  };
  const star = $(".save");
  star.onclick = () => {
    if (favorites.has(file)) favorites.delete(file);
    else favorites.add(file);
    save("favorites", [...favorites].join(","));
    star.setAttribute("aria-pressed", favorites.has(file));
    star.textContent = favorites.has(file) ? "В обраному" : "В обране";
    render();
  };
  const share = $(".share");
  share.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.href);
      share.textContent = "Скопійовано!";
    } catch {
      window.prompt("Скопіюйте адресу", url.href);
    }
  };
  $(".prev").onclick = () => stepCase(-1);
  $(".next").onclick = () => stepCase(1);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function stepCase(step) {
  const list =
    visible.includes(current) && visible.length > 1 ? visible : projects;
  showCase(list[(list.indexOf(current) + step + list.length) % list.length]);
  $(".close").focus({ preventScroll: true });
}
modal.onkeydown = (e) => {
  if (e.key === "ArrowRight") stepCase(1);
  if (e.key === "ArrowLeft") stepCase(-1);
};
swipe(modal, stepCase);
function render() {
  const grid = $(".grid");
  grid.replaceChildren();
  visible = home
    ? projects.slice(0, 3)
    : projects.filter(
        ([file, title, type]) =>
          (category === "Усі" ||
            category === type ||
            (category === "Обране" && favorites.has(file))) &&
          (title + " " + type).toLowerCase().includes(query),
      );
  if (filters) {
    $(".count").textContent = "Знайдено робіт: " + visible.length;
    if (!visible.length)
      grid.textContent = query
        ? "Спробуйте іншу назву або категорію."
        : "Відкрийте роботу й натисніть «В обране».";
  }
  for (const item of visible) {
    const [file, title, type] = item;
    const card = document.createElement("button");
    card.innerHTML = `<span><img loading="lazy" src="${assets}portfolio-${file}.webp" alt=""></span><strong>${title}</strong>${type}${favorites.has(file) ? " · В обраному" : ""}`;
    card.onclick = () => showCase(item);
    grid.append(card);
  }
}
if (filters) {
  filters.insertAdjacentHTML(
    "afterend",
    '<div class="search"><input type="search" aria-label="Пошук робіт" placeholder="Знайти проєкт…"><span class="count" role="status"></span></div>',
  );
  $(".search input").oninput = (e) => {
    query = e.target.value.trim().toLowerCase();
    render();
  };
  for (const type of [
    "Усі",
    "Вебсайти",
    "Застосунки",
    "Дизайн",
    "Маркетинг",
    "Обране",
  ]) {
    const button = document.createElement("button");
    button.textContent = type;
    button.setAttribute("aria-pressed", type === category);
    button.onclick = () => {
      $(".filters [aria-pressed=true]").setAttribute("aria-pressed", false);
      button.setAttribute("aria-pressed", true);
      category = type;
      render();
    };
    filters.append(button);
  }
  function openLink() {
    const item = projects.find(([file]) => file === location.hash.slice(1));
    if (item) showCase(item);
  }
  window.addEventListener("hashchange", openLink);
  modal.addEventListener("close", () => {
    if (location.hash)
      history.replaceState(null, "", location.pathname + location.search);
  });
  openLink();
}
if ($(".grid")) render();
const form = $("form");
const options = {
  Вебсайт: [
    "Каталог",
    "Оплата",
    "Особистий кабінет",
    "Кілька мов",
    "Аналітика",
    "Онлайн-запис",
  ],
  Застосунок: ["iOS", "Android", "Сповіщення", "Авторизація", "Оплата"],
  Брендинг: ["Логотип", "Паковання", "Брендбук", "Соцмережі"],
  Маркетинг: ["SEO", "Реклама", "Контент", "Аналітика"],
  Інше: ["Консультація", "Аудит", "Підтримка"],
};
form
  .querySelector("label")
  .insertAdjacentHTML(
    "afterend",
    "<fieldset><legend>Що додати?</legend></fieldset>",
  );
function updateOptions() {
  const field = $("fieldset");
  field.innerHTML =
    "<legend>Що додати?</legend>" +
    options[form.elements.service.value]
      .map((o) => `<label><input type="checkbox" value="${o}">${o}</label>`)
      .join("");
}
updateOptions();
form.elements.service.onchange = updateOptions;
const brief = () =>
  [
    form.elements.service.value,
    [...form.querySelectorAll(":checked:not(option)")]
      .map((i) => i.value)
      .join(", "),
    form.elements.description.value.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");
$(".copy").insertAdjacentHTML(
  "afterend",
  '<button class="download" type="button">Завантажити TXT</button>',
);
$(".download").onclick = () => {
  if (!form.reportValidity()) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([brief()], { type: "text/plain;charset=utf-8" }),
  );
  a.download = "WebStudio-brief.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
form.oninput = () => {
  $("output").textContent = "";
  $("textarea").setCustomValidity(
    $("textarea").value.trim() ? "" : "Опишіть ваш проєкт",
  );
};
form.onsubmit = (event) => {
  event.preventDefault();
  location.href =
    "mailto:?subject=" +
    encodeURIComponent("WebStudio — " + form.elements.service.value) +
    "&body=" +
    encodeURIComponent(brief());
};
$(".copy").onclick = async () => {
  if (!form.reportValidity()) return;
  try {
    await navigator.clipboard.writeText(brief());
    $("output").textContent = "Скопійовано";
  } catch {
    $("textarea").select();
    $("output").textContent = "Скопіюйте виділений опис вручну.";
  }
};
