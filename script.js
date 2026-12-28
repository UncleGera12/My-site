"use strict";

const correctAnswer = "каток";
const photoCaptions = Array.from({ length: 20 }, (_, index) => `Момент №${index + 1}`);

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
const openedCount = document.getElementById("opened-count");
const opened = new Set();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = answer.value.trim().toLocaleLowerCase("ru-RU").replaceAll("ё", "е");

  if (value === correctAnswer) {
    feedback.textContent = "Замочек щёлкнул. Это для тебя ♡";
    feedback.classList.add("good");
    window.setTimeout(() => {
      lockScreen.classList.add("hidden");
      memoryScreen.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  } else {
    feedback.textContent = "Кажется, это не то место. Попробуй ещё раз ♡";
    answer.focus();
    answer.select();
  }
});

function photoPlaceholder(number) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="360" height="480" viewBox="0 0 360 480">
      <rect width="360" height="480" fill="#eadde0"/>
      <rect x="14" y="14" width="332" height="452" rx="8" fill="#fff8ef" stroke="#ad8796" stroke-width="5"/>
      <path d="M180 190c-35-42-92 10 0 78 92-68 35-120 0-78Z" fill="#e6bac5"/>
      <text x="180" y="330" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#876d7d">ДОБАВЬ ФОТО</text>
      <text x="180" y="365" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#b88798">${number} / 20</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function makePhotoCards(target, firstNumber, lastNumber) {
  for (let number = firstNumber; number <= lastNumber; number += 1) {
    const card = document.createElement("figure");
    card.className = "photo-card";

    const image = document.createElement("img");
    image.src = `assets/photos/photo-${String(number).padStart(2, "0")}.jpg`;
    image.alt = photoCaptions[number - 1];
    image.loading = "eager";
    image.onerror = () => {
      image.onerror = null;
      image.src = photoPlaceholder(number);
    };

    const caption = document.createElement("figcaption");
    caption.textContent = photoCaptions[number - 1];
    card.append(image, caption);
    target.append(card);
  }
}

// Верхняя лента: фото 01–10. Дубликат нужен для бесшовного движения.
makePhotoCards(document.getElementById("memory-photo-sequence"), 1, 10);
makePhotoCards(document.getElementById("memory-photo-sequence-copy"), 1, 10);

// Нижняя лента: другие фото 11–20. Дубликат нужен для бесшовного движения.
makePhotoCards(photoSequence, 11, 20);
makePhotoCards(photoSequenceCopy, 11, 20);

function updateOpenedCount() {
  openedCount.textContent = `Открыто: ${opened.size} из 100`;
}

function buildReasons() {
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
        isOpening ? `Окошко ${index + 1}: ${reason}. Нажмите, чтобы закрыть` : `Окошко ${index + 1}. Нажмите, чтобы открыть`
      );

      if (isOpening) opened.add(index);
      else opened.delete(index);
      updateOpenedCount();
    });

    grid.append(tile);
  });
}

function buildBonusCards() {
  const bonusGrid = document.getElementById("bonus-grid");
  for (let index = 1; index <= 5; index += 1) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "flip-card";
    card.setAttribute("aria-label", `Секретная карточка ${index}. Нажмите, чтобы перевернуть`);
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `
      <span class="flip-inner">
        <span class="flip-front" aria-hidden="true">✦<small>секрет №${index}</small></span>
        <span class="flip-back">говно</span>
      </span>`;

    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", String(flipped));
      card.setAttribute("aria-label", `Секретная карточка ${index}: ${flipped ? "говно" : "закрыта"}. Нажмите, чтобы ${flipped ? "закрыть" : "перевернуть"}`);
    });
    bonusGrid.append(card);
  }
}

buildReasons();
buildBonusCards();
