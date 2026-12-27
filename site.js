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
function render(category) {
  const grid = $(".grid");
  grid.replaceChildren();
  const items = home
    ? projects.slice(0, 3)
    : projects.filter((item) => category === "Усі" || item[2] === category);
  items.forEach(([file, title, type, description]) => {
    const src = assets + "portfolio-" + file + ".webp";
    const card = document.createElement("button");
    card.innerHTML = `<span><img loading="lazy" src="${src}" alt=""></span><strong>${title}</strong>${type}`;
    card.onclick = () => {
      modal.querySelector("div").innerHTML =
        `<img src="${src}" alt="${title}"><article><h2 id="name">${title}</h2>${type}<p>${description}</p><button class="pill">Обговорити проєкт <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19 19 5M5 5h14v14"/></svg></button></article>`;
      modal.querySelector("article button").onclick = openBrief;
      modal.showModal();
      modal.scrollTop = 0;
    };
    grid.append(card);
  });
}
if ($(".grid")) render("Усі");
if ($(".filters")) {
  for (const type of ["Усі", "Вебсайти", "Застосунки", "Дизайн", "Маркетинг"]) {
    const filter = document.createElement("button");
    filter.textContent = type;
    filter.setAttribute("aria-pressed", type === "Усі");
    filter.onclick = () => {
      $(".filters [aria-pressed=true]").setAttribute("aria-pressed", false);
      filter.setAttribute("aria-pressed", true);
      render(type);
    };
    $(".filters").append(filter);
  }
}
const form = $("form");
const brief = () =>
  form.elements.service.value + "\n\n" + form.elements.description.value.trim();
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
