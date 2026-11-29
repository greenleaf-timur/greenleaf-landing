// Interactive Bot Scenarios
const scenarios = {
  start: {
    user: "Как начать с минимальными вложениями?",
    bot: "Вступительного взноса нет. Партнёром становятся через регистрацию и первый заказ продукции для себя — по партнёрской цене <strong>−50 %</strong> от розницы."
  },
  product: {
    user: "Нужен шампунь и капсулы для стирки",
    bot: "Подобрал позиции из каталога (538 товаров): показываю фото, описание, клиентскую и партнёрскую цену <strong>−50 %</strong>. Можно открыть карточку в Mini App."
  },
  ai: {
    user: "Как работает ваша онлайн-система и ИИ?",
    bot: "Бот и Mini App принимают входящий интерес 24/7, отвечают на вопросы с помощью ИИ и передают заявки в Google Таблицу для созвона в Zoom или WhatsApp."
  }
};

const chips = document.querySelectorAll(".bw-chip");
const userEl = document.getElementById("chatUserText");
const botEl = document.getElementById("chatBotText");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const item = scenarios[chip.dataset.scenario];
    if (!item || !userEl || !botEl) return;

    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    userEl.textContent = item.user;
    botEl.innerHTML = item.bot;
  });
});

// Product Category Filter
const filterBtns = document.querySelectorAll(".fp-btn");
const productCards = document.querySelectorAll(".product-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    productCards.forEach((card) => {
      if (filter === "all" || card.dataset.cat === filter) {
        card.removeAttribute("hidden");
      } else {
        card.setAttribute("hidden", "");
      }
    });
  });
});

// Mobile Drawer
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

if (hamburgerBtn && mobileDrawer) {
  hamburgerBtn.addEventListener("click", () => {
    const isHidden = mobileDrawer.hasAttribute("hidden");
    if (isHidden) {
      mobileDrawer.removeAttribute("hidden");
      hamburgerBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileDrawer.setAttribute("hidden", "");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.setAttribute("hidden", "");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Плавное появление блоков при прокрутке (30.11)
(function () {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var sel = ".section .section-head, .section .kicker, .section .section-title, .section .section-desc, .product-card, .fact-card, .ai-card, .scenario-card, .fg-main, .fg-subcard, .faq-item, .final-cta-card";
  var els = Array.prototype.slice.call(document.querySelectorAll(sel));
  if (!els.length) return;
  document.documentElement.classList.add("js-reveal");
  var groups = new Map();
  els.forEach(function (el) {
    el.classList.add("reveal");
    var parent = el.parentElement;
    var i = groups.get(parent) || 0;
    el.style.transitionDelay = (Math.min(i, 5) * 80) + "ms";
    groups.set(parent, i + 1);
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(function (el) { io.observe(el); });
})();
