// ========= Настройки =========
const PERSON_NAME = ""; // поменяй имя тут
const EASTER_TOTAL = 12;        // сколько приколов спрятано

// ========= База =========
const $ = (sel) => document.querySelector(sel);
const nameEl = $("#name");
const counterEl = $("#counter");
const toastEl = $("#toast");
const statusEl = $("#status");
const photoEl = document.querySelector(".photo");

nameEl.textContent = PERSON_NAME;

let found = new Set();
const foundOne = (key, msg) => {
  if (found.has(key)) return;
  found.add(key);
  counterEl.textContent = String(found.size);
  showToast(msg);

  if (found.size === EASTER_TOTAL) {
    showToast("ОФИЦИАЛЬНО: ты нашёл все приколы. Теперь ты главный по празднику 🧠🎉");
    statusEl.textContent = "все приколы найдены";
  }
};

window.foundOne = foundOne;

const showToast = (text) => {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
};

// ========= 0) консольный прикол =========
console.log(
  "%cСекретная зона активирована.",
  "font-weight:700; font-size:14px;"
);
console.log("Подсказка: попробуй ввести: birthday()");
window.birthday = () => {
  window.foundOne?.("console", "Консольный босс найден. Ты реально полез в F12");
  return "С ДР! (и да, ты хакер на минималках)";
};

// ========= 1) конфетти (кнопка) =========
$("#btnConfetti").addEventListener("click", () => {
  foundOne("confetti", "Праздник включён! (почти) 🎉");

  // мини-конфетти без библиотек
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("span");
    p.className = "p";
    p.style.left = Math.random() * 100 + "vw";
    p.style.top = "-10px";
    p.style.transform = `rotate(${Math.random()*360}deg)`;
    p.style.opacity = String(0.6 + Math.random() * 0.4);
    p.style.fontSize = (12 + Math.random() * 18) + "px";
    p.textContent = ["🎉","✨","🎂","🧁","🥳"][Math.floor(Math.random()*5)];
    document.body.appendChild(p);

    const fall = 900 + Math.random() * 900;
    p.animate(
      [
        { transform: p.style.transform, offset: 0 },
        { transform: `translateY(${fall}px) rotate(${Math.random()*720}deg)`, offset: 1 }
      ],
      { duration: 1200 + Math.random() * 900, easing: "cubic-bezier(.2,.8,.2,1)" }
    );

    setTimeout(() => p.remove(), 2200);
  }
});

// стили для конфетти-эмодзи через JS (чтобы не плодить CSS)
const style = document.createElement("style");
style.textContent = `
  .p{ position:fixed; z-index:9999; pointer-events:none; }
`;
document.head.appendChild(style);

// ========= 2) "секретный тост" (второй батон) =========
$("#btnToast").addEventListener("click", () => {
  foundOne("toastbtn", "Тост: чтобы хуй стоял и деньги были, габен давал только ножи, а онлик был на 5к зрителей (и это не про онлайн)");
});

// ========= 3) пасхалка при наведении на фотку =========
photoEl.addEventListener("mouseenter", () => {
  foundOne("hoverphoto", "Ооо, навёлся! Фото стало на 3% легендарнее.");
});

// ========= 4) пасхалка по двойному клику по фотке =========
photoEl.addEventListener("dblclick", () => {
  foundOne("dblclick", "Двойной клик! Ты активировал режим «уважение +10». 🫡");
});

// ========= 5) пасхалка по “секретному коду” (Konami-like) =========
const code = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let pos = 0;
window.addEventListener("keydown", (e) => {
  const k = e.key;
  const target = code[pos];

  if (k === target) {
    pos++;
    if (pos === code.length) {
      pos = 0;
      foundOne("konami", "Секретный код введён! Только ты явно не сам до этого додумался.");
      document.title = "🎂🎂🎂";
      statusEl.textContent = "секретный режим";
    }
  } else {
    pos = 0;
  }
});

// ========= 7) пасхалка по клику на «•» в футере =========
document.querySelector(".dot").addEventListener("click", () => {
  foundOne("dot", "Если ты заметил эту точку, то ты явно глазастый.");
});

// ========= 8) пасхалка: секретный текст в title + подсказка =========
document.querySelector(".badge").addEventListener("click", () => {
  foundOne("badge", "Нахуй ты кликнул?");
});

const randomHints = [
  "Подсказка: ты уже близко… но не туда смотришь",
  "Если ты читаешь это — ты слишком внимательный.",
  "Разработчик хотел спрятать прикол. У него получилось.",
  "Нажимать можно не только на кнопки.",
  "Да, даже на странные вещи.",
  "А ты пробовал просто подождать?..",
  "Этот сайт смотрит на тебя.",
  "Случайная подсказка №" + Math.floor(Math.random()*1000)
];

setTimeout(() => {
  showToast(randomHints[Math.floor(Math.random() * randomHints.length)]);
  foundOne("random_hint", "Случайная подсказка поймана");
}, 7000);

let idleTimer;
const idleMessages = [
  "Ты завис. Сайт тоже.",
  "Можно что-нибудь нажать, я разрешаю.",
  "Мы оба знаем, что ты ждёшь подвох.",
  "Не бойся. Это просто сайт. Наверное.",
];

const resetIdle = () => {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    showToast(idleMessages[Math.floor(Math.random()*idleMessages.length)]);
    foundOne("idle", "Ты слишком долго ничего не делал");
  }, 10000);
};

["mousemove","keydown","click","scroll"].forEach(e =>
  window.addEventListener(e, resetIdle)
);
resetIdle();

window.addEventListener("beforeunload", (e) => {
  foundOne("leave", "Побег засчитан, но прикол найден ");
  e.preventDefault();
  e.returnValue = "";
});

setTimeout(() => {
  const fakeError = document.createElement("div");
  fakeError.style.position = "fixed";
  fakeError.style.bottom = "20px";
  fakeError.style.right = "20px";
  fakeError.style.background = "#fff";
  fakeError.style.border = "1px solid #ddd";
  fakeError.style.padding = "12px 14px";
  fakeError.style.borderRadius = "12px";
  fakeError.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
  fakeError.style.fontSize = "14px";
  fakeError.textContent = "⚠ Ошибка: слишком крутой именинник";

  fakeError.onclick = () => {
    foundOne("fake_error", "Ты кликнул на ошибку. Молодец");
    fakeError.remove();
  };

  document.body.appendChild(fakeError);
}, 12000);

document.addEventListener("selectionchange", () => {
  const text = window.getSelection().toString();
  if (text.length > 5) {
    foundOne("selection", "Ты начал выделять текст… зачем?");
  }
});

console.log("%cСТОП", "font-size:32px; font-weight:900; color:red;");
console.log("%cЕсли ты здесь — значит ты либо разработчик, либо очень любопытный.", "font-size:14px;");
console.log("Попробуй: unlockBirthday()");

window.unlockBirthday = () => {
  document.body.style.filter = "hue-rotate(180deg)";
  window.foundOne?.("unlock", "Ты сломал реальность. Цвета поплыли");
  return "Поздравляю. Обратно не вернём.";
};

// ===================== КВЕСТ-ПАНЕЛЬ (ДОБАВКА СНИЗУ ФАЙЛА) =====================
(() => {
  const foundCountEl = document.getElementById("foundCount");
  const totalCountEl = document.getElementById("totalCount");
  const leftCountEl  = document.getElementById("leftCount");
  const progressBarEl = document.getElementById("progressBar");
  const hintBoxEl = document.getElementById("hintBox");

  const btnHint = document.getElementById("btnHint");
  const btnMapToggle = document.getElementById("btnMapToggle");
  const mapPanel = document.getElementById("mapPanel");
  const mapList = document.getElementById("mapList");
  const btnMapClose = document.getElementById("btnMapClose");

  const finalOverlay = document.getElementById("finalOverlay");
  const btnCloseFinal = document.getElementById("btnCloseFinal");
  const btnReplay = document.getElementById("btnReplay");

  if (!foundCountEl || !totalCountEl || !leftCountEl || !progressBarEl || !hintBoxEl || !mapList) {
    // Если ты не вставил HTML-блоки — просто молча выходим, чтобы ничего не ломалось
    return;
  }

  // Карта приколов — ключи должны совпадать с твоими foundOne("ключ", ...)
  const QUEST_MAP = [
    ["confetti",    { tag:"Кнопка",  hint:"Нажми «Сделать праздник»" }],
    ["toastbtn",    { tag:"Кнопка",  hint:"Нажми «Тост (секретный)»" }],
    ["hoverphoto",  { tag:"Фото",    hint:"Наведи мышь на фото" }],
    ["dblclick",    { tag:"Фото",    hint:"Двойной клик по фото" }],
    ["konami",      { tag:"Клавиши", hint:"Секретный код: ↑↑↓↓←→←→ b a" }],
    ["dot",         { tag:"Футер",   hint:"Нажми на точку • внизу" }],
    ["badge",       { tag:"Бейдж",   hint:"Нажми на маленький 🎂 на фото" }],

    ["random_hint", { tag:"Время",   hint:"Подожди ~7 секунд" }],
    ["idle",        { tag:"Тишина",  hint:"Ничего не делай ~10 секунд" }],
    ["leave",       { tag:"Выход",   hint:"Попробуй обновить/закрыть вкладку 😄" }],
    ["fake_error",  { tag:"Ошибка",  hint:"Подожди ~12 секунд, кликни по «ошибке»" }],
    ["selection",   { tag:"Текст",   hint:"Выдели мышкой кусок текста" }],
  ];

  // ⚠️ Показываем “сколько всего” как минимум корректно по твоей EASTER_TOTAL
  // Если у тебя EASTER_TOTAL отличается от реального числа ключей — лучше синхронизировать.
  totalCountEl.textContent = String(typeof EASTER_TOTAL === "number" ? EASTER_TOTAL : QUEST_MAP.length);

  function renderMap() {
    mapList.innerHTML = "";
    for (const [key, meta] of QUEST_MAP) {
      const li = document.createElement("li");
      li.className = "map-item" + (found?.has(key) ? " done" : "");
      li.innerHTML = `
        <span class="tag">${meta.tag}</span>
        <span>${found?.has(key) ? "Найдено ✅" : meta.hint}</span>
      `;
      mapList.appendChild(li);
    }
  }

  function updateUI() {
    const total = (typeof EASTER_TOTAL === "number" ? EASTER_TOTAL : QUEST_MAP.length);
    const cnt = found?.size ?? 0;
    const left = Math.max(0, total - cnt);

    foundCountEl.textContent = String(cnt);
    leftCountEl.textContent = String(left);

    progressBarEl.style.width = (total ? (cnt / total) * 100 : 0) + "%";
    renderMap();

    // Финальный экран (если total совпадает с реальным количеством приколов)
    if (cnt === total) {
      setTimeout(() => { finalOverlay.hidden = false; }, 350);
    }
  }

  // Подсказки “по кругу”
  let hintIndex = -1;
  function giveHint() {
    const todo = QUEST_MAP.filter(([k]) => !found?.has(k));
    if (todo.length === 0) {
      hintBoxEl.textContent = "Подсказка: ты уже всё нашёл. Иди празднуй 🎉";
      return;
    }
    hintIndex = (hintIndex + 1) % todo.length;
    hintBoxEl.textContent = "Подсказка: " + todo[hintIndex][1].hint;
  }

  btnHint?.addEventListener("click", giveHint);
  btnMapToggle?.addEventListener("click", () => {
    mapPanel.hidden = !mapPanel.hidden;
    if (!mapPanel.hidden) renderMap();
  });
  btnMapClose?.addEventListener("click", () => { mapPanel.hidden = true; });

  btnCloseFinal?.addEventListener("click", () => { finalOverlay.hidden = true; });
  btnReplay?.addEventListener("click", () => {
    // перезапуск — не ломаем твой код, просто очищаем Set и UI
    found = new Set();
    counterEl && (counterEl.textContent = "0");
    statusEl && (statusEl.textContent = "готов к розыгрышам");
    document.title = "С ДР";
    document.body.style.filter = "";
    finalOverlay.hidden = true;
    hintBoxEl.textContent = "По новой";
    updateUI();
  });

  // ВАЖНО: ничего не заменяем — просто “подписываемся” на твой foundOne
  const originalFoundOne = foundOne;
  if (typeof originalFoundOne === "function") {
    window.foundOne = function(key, msg) {
      originalFoundOne(key, msg);
      updateUI();
    };
  }

  // первый рендер
  updateUI();
})();
