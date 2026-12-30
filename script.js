"use strict";

const quizStages = [
  {
    question: "Место нашего первого свидания",
    answers: ["каток"],
    hint: "Там было скользко, но весело.",
    button: "Проверить ответ"
  },
  {
    question: "Как я тебя называю, если ты на меня обижаешься?",
    answers: ["дуся"],
    hint: "Подсказка: ласковое имя на букву «Д».",
    button: "Проверить ответ"
  },
  {
    question: "Кто мой самый любимый исполнитель?",
    answers: ["пятерка", "5opka", "5орка", "5опка"],
    hint: "Подсказка: его сценическое имя начинается с цифры 5.",
    button: "Открыть подарок"
  }
];
let currentQuizStage = 0;
let quizTransitionRunning = false;
const photoCaptions = Array.from({ length: 20 }, (_, index) => `Момент №${index + 1}`);
let photoFrameInstance = 0;

const reasons = [
  "за твою доброту", "за искренность", "за чувство юмора", "за твою улыбку", "за заботу",
  "за нежность", "за смелость", "за терпение", "за честность", "за любопытство",
  "за твой смех", "за поддержку", "за теплоту", "за внимательность", "за мягкость",
  "за характер", "за ум", "за любознательность", "за открытость", "за душевность",
  "за твои идеи", "за оптимизм", "за спокойствие", "за энергию", "за ласковый голос",
  "за маленькие радости", "за умение слушать", "за чуткость", "за самостоятельность", "за вдохновение",
  "за твои истории", "за чувство такта", "за заботливые слова", "за непосредственность", "за внутренний свет",
  "за решительность", "за мечты", "за старания", "за твою уникальность", "за искренние эмоции",
  "за щедрость души", "за внимательный взгляд", "за добрые поступки", "за уют рядом", "за лёгкость общения",
  "за твою мудрость", "за фантазию", "за терпимость", "за то, как ты радуешься", "за умение удивлять",
  "за нежные сообщения", "за твою силу", "за твои увлечения", "за заботу о близких", "за твои принципы",
  "за тёплое сердце", "за умение мечтать", "за хорошие советы", "за твою деликатность", "за искру в глазах",
  "за спокойную уверенность", "за доброжелательность", "за живой интерес ко всему", "за оригинальность", "за твой голос",
  "за то, что ты настоящая", "за умение быть собой", "за красивые мысли", "за душевные разговоры", "за твою отзывчивость",
  "за лёгкий нрав", "за любопытный ум", "за маленькие сюрпризы", "за твою нежность", "за умение прощать",
  "за чувство справедливости", "за твою наблюдательность", "за смех над глупостями", "за твою теплоту", "за то, как ты стараешься",
  "за твою фантазию", "за честность с собой", "за добрые глаза", "за твой неповторимый стиль", "за уют рядом с тобой",
  "за наши разговоры", "за совместные планы", "за новые впечатления", "за возможность учиться друг у друга", "за то, что ты есть",
  "за твоё доверие", "за твою поддержку", "за каждый общий день", "за твои маленькие привычки", "за то, что ты — это ты",
  "за твою улыбку утром", "за наши смешные моменты", "за тепло твоих слов", "за твою заботу", "за то, что рядом"
];

const form = document.getElementById("answer-form");
const answer = document.getElementById("answer");
const feedback = document.getElementById("feedback");
const lockScreen = document.getElementById("lock-screen");
const memoryScreen = document.getElementById("memory-screen");
const photoSequence = document.getElementById("photo-sequence");
const photoSequenceCopy = document.getElementById("photo-sequence-copy");
const grid = document.getElementById("reasons-grid");

const questionCard = document.getElementById("question-card");
const questionText = document.getElementById("question-text");
const hintText = document.getElementById("hint-text");
const submitLabel = document.getElementById("submit-label");
const giftWrap = document.querySelector(".gift-wrap");
const firstKey = document.getElementById("stage-key-one");

function normalizeAnswer(value) {
  return value
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase("ru-RU")
    .replaceAll("ё", "е")
    .replace(/[\s.,!?;:'"`’‘()\[\]{}_-]+/g, "");
}

function showQuizStage(stageIndex) {
  const stage = quizStages[stageIndex];
  questionCard.classList.add("is-switching");
  window.setTimeout(() => {
    currentQuizStage = stageIndex;
    questionText.textContent = stage.question;
    hintText.textContent = stage.hint;
    submitLabel.textContent = stage.button;
    answer.value = "";
    answer.disabled = false;
    form.querySelector("button[type='submit']").disabled = false;
    feedback.textContent = "";
    feedback.classList.remove("good");
    questionCard.classList.remove("is-switching");
    answer.focus({ preventScroll: true });
    quizTransitionRunning = false;
  }, 300);
}

function finishUnlockSequence() {
  feedback.textContent = "Ключ повернулся. Подарок открывается…";
  firstKey.classList.add("key-unlocking");
  giftWrap.classList.add("lock-unlocking");

  // The original gift lid lifts straight upward; the box itself never changes shape.
  window.setTimeout(() => {
    giftWrap.classList.add("gift-opening");
  }, 620);
  window.setTimeout(() => {
    lockScreen.classList.add("is-opening");
  }, 1500);
  window.setTimeout(() => {
    lockScreen.classList.add("hidden");
    memoryScreen.classList.remove("hidden");
    memoryScreen.classList.add("is-arriving");
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => memoryScreen.classList.add("is-visible"));
    });
  }, 2500);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (quizTransitionRunning) return;

  const value = normalizeAnswer(answer.value);
  const stage = quizStages[currentQuizStage];
  const isCorrect = stage.answers.some((candidate) => normalizeAnswer(candidate) === value);

  if (!isCorrect) {
    feedback.textContent = currentQuizStage === 0
      ? "Кажется, это не то место. Попробуй ещё раз ♡"
      : currentQuizStage === 1
        ? "Почти! Вспомни, как я тебя называю ♡"
        : "Не угадала. Подумай ещё немного ♡";
    answer.focus();
    answer.select();
    return;
  }

  quizTransitionRunning = true;
  answer.disabled = true;
  form.querySelector("button[type='submit']").disabled = true;
  feedback.classList.add("good");

  if (currentQuizStage === 0) {
    feedback.textContent = "Первый замочек щёлкнул. Появился ключ! ♡";
    firstKey.classList.add("key-reveal");
    window.setTimeout(() => showQuizStage(1), 1050);
    return;
  }

  if (currentQuizStage === 1) {
    feedback.textContent = "Второй ответ верный. Ключ уже у замка! Осталась последняя загадка ♡";
    window.setTimeout(() => showQuizStage(2), 650);
    return;
  }

  feedback.textContent = "Три загадки разгаданы! ♡";
  finishUnlockSequence();
});

function photoPlaceholder(number) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="360" height="480" viewBox="0 0 360 480">
      <rect width="360" height="480" fill="#eadde0"/>
      <rect x="14" y="14" width="332" height="452" fill="#fff8ef" stroke="#ad8796" stroke-width="5"/>
      <path d="M180 190c-35-42-92 10 0 78 92-68 35-120 0-78Z" fill="#e6bac5"/>
      <text x="180" y="330" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#876d7d">ДОБАВЬ ФОТО</text>
      <text x="180" y="365" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#b88798">${number} / 20</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function makePhotoCards(target, firstNumber, lastNumber) {
  const fragment = document.createDocumentFragment();
  for (let number = firstNumber; number <= lastNumber; number += 1) {
    const card = document.createElement("figure");
    card.className = "photo-card";

    const image = document.createElement("img");
    image.src = `assets/photos/photo-${String(number).padStart(2, "0")}.jpg`;
    image.alt = photoCaptions[number - 1];
    image.loading = number <= 2 ? "eager" : "lazy";
    image.decoding = "async";
    image.onerror = () => {
      image.onerror = null;
      image.src = photoPlaceholder(number);
    };

    const frameKey = `${number}-${photoFrameInstance++}`;
    const holidayFrame = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    holidayFrame.setAttribute("class", "photo-holiday-frame");
    holidayFrame.setAttribute("viewBox", "0 0 360 480");
    holidayFrame.setAttribute("aria-hidden", "true");
    holidayFrame.innerHTML = `
      <defs>
        <linearGradient id="ornament-ruby-${frameKey}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff5dd"/><stop offset=".22" stop-color="#ff5361"/><stop offset=".58" stop-color="#d6002d"/><stop offset="1" stop-color="#67001b"/>
        </linearGradient>
        <linearGradient id="ornament-sapphire-${frameKey}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e8ffff"/><stop offset=".23" stop-color="#39dcff"/><stop offset=".58" stop-color="#0757d8"/><stop offset="1" stop-color="#061b63"/>
        </linearGradient>
        <linearGradient id="ornament-gold-${frameKey}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fffedb"/><stop offset=".25" stop-color="#ffe548"/><stop offset=".6" stop-color="#ff9900"/><stop offset="1" stop-color="#8d3000"/>
        </linearGradient>
        <linearGradient id="ornament-amethyst-${frameKey}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffeaff"/><stop offset=".25" stop-color="#f34bd2"/><stop offset=".6" stop-color="#a000b5"/><stop offset="1" stop-color="#39004d"/>
        </linearGradient>
        <linearGradient id="ornament-emerald-${frameKey}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#edffd7"/><stop offset=".25" stop-color="#51d879"/><stop offset=".62" stop-color="#087b43"/><stop offset="1" stop-color="#003c2b"/>
        </linearGradient>
        <g id="fir-spray-${frameKey}" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path class="pine-wood" d="M0 0 C27 -5 56 -19 91 -39"/>
          <path class="pine-twig pine-deep" d="M12 -3Q2 -17 -9 -29 M12 -3Q25 -18 36 -31 M28 -9Q17 -26 7 -43 M28 -9Q44 -27 59 -39 M46 -18Q33 -37 27 -53 M46 -18Q64 -36 79 -48 M65 -29Q54 -48 49 -63 M65 -29Q83 -45 98 -55"/>
          <path class="pine-needle pine-deep" d="M10 -4L-1 -22 M10 -4L-13 -10 M12 -4L0 -29 M16 -5L22 -24 M16 -5L35 -18 M26 -9L10 -31 M26 -9L4 -17 M29 -10L17 -39 M32 -11L43 -30 M32 -11L55 -25 M43 -16L25 -39 M43 -16L20 -25 M47 -18L35 -48 M50 -19L64 -38 M50 -19L79 -31 M61 -27L43 -49 M61 -27L39 -36 M65 -29L58 -58 M69 -31L84 -48 M69 -31L100 -43"/>
          <path class="pine-needle pine-mid" d="M8 -2L-5 -14 M13 -4L-7 -4 M18 -6L8 -26 M20 -7L34 -24 M24 -8L1 -24 M30 -10L17 -34 M35 -12L48 -29 M39 -14L62 -28 M43 -17L29 -43 M48 -19L66 -42 M53 -22L82 -35 M58 -25L43 -51 M64 -29L77 -52 M70 -32L96 -49"/>
          <path class="pine-needle pine-light" d="M5 -1L-7 -12 M15 -4L2 -20 M22 -7L12 -28 M31 -11L24 -32 M38 -14L29 -35 M46 -18L39 -42 M54 -23L51 -47 M62 -28L59 -52 M72 -33L70 -55 M17 -5L29 -19 M27 -9L42 -22 M39 -14L55 -28 M51 -21L69 -35 M63 -28L83 -42 M74 -34L92 -47"/>
          <path class="pine-needle pine-bright" d="M2 -1L-8 -8 M12 -3L1 -14 M21 -7L12 -19 M29 -10L22 -24 M38 -14L33 -27 M47 -19L43 -34 M57 -25L55 -39 M68 -31L67 -44 M78 -35L82 -48 M20 -6L30 -15 M33 -12L45 -22 M46 -18L61 -28 M59 -25L75 -35 M72 -33L89 -43"/>
          <path class="pine-frond" d="M4 -2Q-8 -13 -15 -20Q-2 -17 4 -2Z M15 -5Q4 -19 3 -31Q17 -20 15 -5Z M15 -5Q29 -21 43 -24Q31 -10 15 -5Z M27 -9Q13 -26 14 -39Q29 -24 27 -9Z M29 -10Q46 -27 60 -29Q46 -14 29 -10Z M44 -17Q31 -35 34 -48Q48 -32 44 -17Z M47 -18Q65 -35 80 -37Q63 -22 47 -18Z M64 -28Q54 -46 59 -58Q70 -42 64 -28Z M67 -30Q84 -45 100 -46Q84 -33 67 -30Z"/>
          <path class="pine-frond-highlight" d="M4 -2Q-5 -11 -10 -15 M15 -5Q8 -17 7 -25 M15 -5Q27 -17 36 -19 M27 -9Q19 -22 18 -33 M29 -10Q42 -22 53 -25 M44 -17Q37 -31 38 -41 M47 -18Q61 -30 72 -32 M64 -28Q59 -42 62 -51 M67 -30Q82 -40 93 -41"/>
        </g>
      </defs>
      <g class="photo-pine">
        <!-- Глубокий нижний слой хвои и древесная основа -->
        <path class="pine-wood-main" d="M-12 468C62 446 112 451 177 459S301 475 372 454"/>
        <path class="pine-wood-main pine-wood-back" d="M-8 453C61 435 122 443 180 450S298 455 368 443"/>
        <use href="#fir-spray-${frameKey}" transform="translate(-38 458) rotate(-3) scale(1.02)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(13 463) rotate(-4) scale(1.05)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(64 461) rotate(-2) scale(1.04)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(115 464) rotate(-4) scale(1.08)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(166 461) rotate(-2) scale(1.08)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(217 464) rotate(-4) scale(1.08)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(268 461) rotate(-2) scale(1.06)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(319 463) rotate(-4) scale(1.04)"/>
        <!-- Второй ярус веточек добавляет ширину и объём -->
        <use href="#fir-spray-${frameKey}" transform="translate(-15 476) rotate(7) scale(.88)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(40 478) rotate(5) scale(.9)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(96 477) rotate(7) scale(.9)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(152 479) rotate(5) scale(.92)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(208 477) rotate(7) scale(.92)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(264 479) rotate(5) scale(.9)"/>
        <use href="#fir-spray-${frameKey}" transform="translate(320 477) rotate(7) scale(.88)"/>
        <!-- Отдельные светлые кончики хвои -->
        <path class="pine-tip" d="M4 424l-9-13m14 19l-2-17m22 13l-12-15m35 18l-7-19m24 13l-12-15m35 21l-4-20m25 15l-12-17m34 19l-6-20m26 17l-13-17m38 20l-5-20m26 17l-12-18m36 17l-6-18m26 19l-13-17m34 14l-6-17m29 15l-13-17m36 10l-6-15"/>
      </g>
      <g class="photo-baubles">
        <g transform="translate(42 435)" class="bauble bauble-ruby">
          <path class="bauble-string" d="M0-36V-17"/><path class="bauble-loop" d="M-4-18q0-7 4-7t4 7"/><path class="bauble-cap" d="M-6-16h12v6l-2 2h-8l-2-2z"/>
          <circle r="14" fill="url(#ornament-ruby-${frameKey})" class="bauble-shell"/><circle r="10.5" class="bauble-ring"/>
          <path class="bauble-pattern" d="M0-8v16M-8 0h16M-6-6L6 6M6-6L-6 6"/><path class="bauble-star" d="M0-6l1.8 4.2L6 0 1.8 1.8 0 6-1.8 1.8-6 0-1.8-1.8z"/>
          <path class="bauble-shine" d="M-8-5q3-6 9-6"/><ellipse cx="-7" cy="-5" rx="2" ry="3.5" class="bauble-glint"/>
        </g>
        <g transform="translate(111 425)" class="bauble bauble-sapphire">
          <path class="bauble-string" d="M0-35V-16"/><path class="bauble-loop" d="M-4-17q0-7 4-7t4 7"/><path class="bauble-cap" d="M-6-15h12v6l-2 2h-8l-2-2z"/>
          <circle r="13" fill="url(#ornament-sapphire-${frameKey})" class="bauble-shell"/><circle r="9.5" class="bauble-ring"/>
          <path class="bauble-pattern" d="M0-9V9M-9 0H9M-6.5-6.5l13 13M6.5-6.5l-13 13 M0-12l-2 4h4zM12 0l-4-2v4zM0 12l2-4h-4z"/>
          <circle r="2.5" class="bauble-center"/><path class="bauble-shine" d="M-8-5q3-6 9-6"/><ellipse cx="-7" cy="-5" rx="2" ry="3.5" class="bauble-glint"/>
        </g>
        <g transform="translate(181 435)" class="bauble bauble-gold">
          <path class="bauble-string" d="M0-36V-17"/><path class="bauble-loop" d="M-4-18q0-7 4-7t4 7"/><path class="bauble-cap" d="M-6-16h12v6l-2 2h-8l-2-2z"/>
          <circle r="14" fill="url(#ornament-gold-${frameKey})" class="bauble-shell"/><circle r="10.5" class="bauble-ring"/>
          <path class="bauble-pattern" d="M-8-5Q0 0-8 7M8-5Q0 0 8 7M-10-2H10M-10 3H10"/><path class="bauble-star" d="M0-8l2 5 5 3-5 2-2 5-2-5-5-2 5-3z"/>
          <path class="bauble-shine" d="M-8-5q3-6 9-6"/><ellipse cx="-7" cy="-5" rx="2" ry="3.5" class="bauble-glint"/>
        </g>
        <g transform="translate(251 425)" class="bauble bauble-amethyst">
          <path class="bauble-string" d="M0-35V-16"/><path class="bauble-loop" d="M-4-17q0-7 4-7t4 7"/><path class="bauble-cap" d="M-6-15h12v6l-2 2h-8l-2-2z"/>
          <circle r="13" fill="url(#ornament-amethyst-${frameKey})" class="bauble-shell"/><circle r="9.5" class="bauble-ring"/>
          <path class="bauble-pattern" d="M0-9L3-3 9 0 3 3 0 9-3 3-9 0-3-3zM0-12v24M-12 0h24"/>
          <circle r="2.3" class="bauble-center"/><path class="bauble-shine" d="M-8-5q3-6 9-6"/><ellipse cx="-7" cy="-5" rx="2" ry="3.5" class="bauble-glint"/>
        </g>
        <g transform="translate(320 435)" class="bauble bauble-emerald">
          <path class="bauble-string" d="M0-36V-17"/><path class="bauble-loop" d="M-4-18q0-7 4-7t4 7"/><path class="bauble-cap" d="M-6-16h12v6l-2 2h-8l-2-2z"/>
          <circle r="14" fill="url(#ornament-emerald-${frameKey})" class="bauble-shell"/><circle r="10.5" class="bauble-ring"/>
          <path class="bauble-pattern" d="M0-9v18M-9 0H9M-6-6L6 6M6-6L-6 6"/><path class="bauble-star" d="M0-6l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>
          <path class="bauble-shine" d="M-8-5q3-6 9-6"/><ellipse cx="-7" cy="-5" rx="2" ry="3.5" class="bauble-glint"/>
        </g>
      </g>`;

    const caption = document.createElement("figcaption");
    caption.textContent = photoCaptions[number - 1];
    card.append(image, holidayFrame, caption);
    fragment.append(card);
  }
  target.append(fragment);
}

// Верхняя лента: фото 01–10. Дубликат нужен для бесшовного движения.
makePhotoCards(document.getElementById("memory-photo-sequence"), 1, 10);
makePhotoCards(document.getElementById("memory-photo-sequence-copy"), 1, 10);

// Нижняя лента: другие фото 11–20. Дубликат нужен для бесшовного движения.
makePhotoCards(photoSequence, 11, 20);
makePhotoCards(photoSequenceCopy, 11, 20);


function buildReasons() {
  const fragment = document.createDocumentFragment();
  reasons.forEach((reason, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "reason-tile";
    tile.setAttribute("aria-label", `Окошко ${index + 1}. Нажмите, чтобы открыть`);
    tile.setAttribute("aria-pressed", "false");

    const inner = document.createElement("span");
    inner.className = "reason-inner";
    const front = document.createElement("span");
    front.className = "reason-front";
    front.textContent = String(index + 1).padStart(2, "0");
    const back = document.createElement("span");
    back.className = "reason-back";
    back.textContent = reason;
    inner.append(front, back);
    tile.append(inner);

    tile.addEventListener("click", () => {
      const isOpening = !tile.classList.contains("opened");
      tile.classList.toggle("opened", isOpening);
      tile.setAttribute("aria-pressed", String(isOpening));
      tile.setAttribute(
        "aria-label",
        isOpening
          ? `Окошко ${index + 1}: ${reason}. Нажмите, чтобы закрыть`
          : `Окошко ${index + 1}. Нажмите, чтобы открыть`
      );
    });
    fragment.append(tile);
  });
  grid.append(fragment);
}

function buildFinalChoices() {
  const layout = document.getElementById("choice-layout");
  const status = document.getElementById("choice-status");
  const cards = Array.from(layout.querySelectorAll(".choice-card"));
  const leftGroup = layout.querySelector(".choice-left");
  const rightGroup = layout.querySelector(".choice-right");
  const flipped = new Set();
  let selectedGroup = null;

  function updateStatus() {
    if (flipped.size < cards.length) {
      status.textContent = "Открой все три карточки, чтобы сделать выбор.";
      return;
    }
    if (!selectedGroup) {
      status.textContent = "Теперь можно сделать выбор.";
      return;
    }
    status.textContent = selectedGroup === "left"
      ? "Выбран первый вариант. Выбор можно изменить."
      : "Выбрана пара. Выбор можно изменить.";
  }

  function applySelection(groupName) {
    selectedGroup = groupName;
    layout.classList.add("has-selection");
    leftGroup.classList.toggle("selected-group", groupName === "left");
    rightGroup.classList.toggle("selected-group", groupName === "right");

    cards.forEach((card) => {
      const belongsToSelection = groupName === "left"
        ? card.dataset.choice === "left"
        : card.dataset.choice.startsWith("right-");
      card.classList.toggle("selected", belongsToSelection);
      card.setAttribute("aria-pressed", String(belongsToSelection));
      if (groupName === "right" && card.dataset.choice.startsWith("right-")) {
        card.setAttribute("aria-label", "Правая карточка. Выбрана вместе со второй правой карточкой.");
      } else if (card.dataset.choice === "left") {
        card.setAttribute("aria-label", "Левая карточка. Это отдельный вариант выбора.");
      } else {
        card.setAttribute("aria-label", "Правая карточка. Выберите обе правые карточки вместе.");
      }
    });
    updateStatus();
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      if (!layout.classList.contains("ready")) {
        const wasFlipped = card.classList.toggle("flipped");
        card.setAttribute("aria-pressed", String(wasFlipped));
        if (wasFlipped) flipped.add(card.dataset.choice);
        else flipped.delete(card.dataset.choice);

        if (flipped.size === cards.length) {
          layout.classList.add("ready");
          cards.forEach((item) => item.setAttribute("aria-label", `${item.dataset.choice}: открыта. Теперь можно сделать выбор.`));
        }
        updateStatus();
        return;
      }

      applySelection(card.dataset.choice === "left" ? "left" : "right");
    });
  });
  updateStatus();
}

buildReasons();
buildFinalChoices();
