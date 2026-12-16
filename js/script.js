const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const typeLine = document.querySelector(".type-line");
if (typeLine && document.documentElement.classList.contains("motion")) {
  const fullName = typeLine.textContent;
  let typed = 0;
  typeLine.textContent = "";
  const typeNext = () => {
    typed += 1;
    typeLine.textContent = fullName.slice(0, typed);
    if (typed < fullName.length) window.setTimeout(typeNext, 85);
  };
  window.setTimeout(typeNext, 350);
}

const focusWord = document.getElementById("focus-word");
if (focusWord && !reduceMotion) {
  const words = ["Playwright", "API", "mobile", "desktop", "performance"];
  let index = 0;
  window.setInterval(() => {
    focusWord.classList.add("is-fading");
    window.setTimeout(() => {
      index = (index + 1) % words.length;
      focusWord.textContent = words[index];
      focusWord.classList.remove("is-fading");
    }, 320);
  }, 2200);
}

const quotes = document.getElementById("quotes");
if (quotes && window.bootstrap && !reduceMotion) {
  window.bootstrap.Carousel.getOrCreateInstance(quotes, {
    interval: 6500,
    ride: "carousel",
    pause: "hover",
    wrap: true,
  });
}

const counters = document.querySelectorAll(".count-up");
if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const started = performance.now();
    const duration = 900;
    const step = (now) => {
      const progress = Math.min(1, (now - started) / duration);
      el.textContent = String(Math.round(target * progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      seen.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => {
    el.textContent = "0";
    seen.observe(el);
  });
}

const params = new URLSearchParams(window.location.search);

if (params.get("sent") === "1") {
  const form = document.getElementById("contact-form");
  const thanks = document.getElementById("thanks");
  if (form) form.hidden = true;
  if (thanks) thanks.hidden = false;
}

document.querySelectorAll("#site-menu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("site-menu");
    if (menu && menu.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
