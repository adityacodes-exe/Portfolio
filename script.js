const loader = document.querySelector(".loader");
const count = document.querySelector(".loader__count");
let progress = 0;

const loading = setInterval(() => {
  progress += Math.ceil(Math.random() * 13);
  if (progress >= 77) {
    progress = 77;
    clearInterval(loading);
    setTimeout(() => loader.classList.add("done"), 220);
  }
  count.textContent = String(progress).padStart(2, "0");
}, 55);

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const toggleMenu = () => {
  const open = menu.classList.toggle("open");
  menuButton.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-hidden", !open);
  document.body.style.overflow = open ? "hidden" : "";
};
menuButton.addEventListener("click", toggleMenu);
menu.querySelectorAll("a").forEach(link => link.addEventListener("click", toggleMenu));

const observer = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.16 }
);
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const cursor = document.querySelector(".cursor");
window.addEventListener("mousemove", event => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});
document.querySelectorAll("[data-cursor]").forEach(item => {
  item.addEventListener("mouseenter", () => {
    cursor.querySelector("span").textContent = item.dataset.cursor;
    cursor.classList.add("active");
  });
  item.addEventListener("mouseleave", () => cursor.classList.remove("active"));
});

const floaters = [...document.querySelectorAll("[data-speed]")];
window.addEventListener("mousemove", event => {
  if (window.innerWidth < 760) return;
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;
  floaters.forEach(card => {
    const speed = Number(card.dataset.speed);
    card.style.setProperty("--mx", `${x * 22 * speed}px`);
    card.style.setProperty("--my", `${y * 18 * speed}px`);
  });
});

const hero = document.querySelector(".hero");
const expandingCard = document.querySelector(".float-card--five");
const heroCopy = document.querySelector(".hero__copy");
const scrollCue = document.querySelector(".scroll-cue");
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = value => 1 - Math.pow(1 - value, 3);

let ticking = false;
const updateHeroAnimation = () => {
  const y = window.scrollY;
  const heroRange = Math.max(1, hero.offsetHeight - window.innerHeight);
  const rawProgress = clamp(y / heroRange);
  const expansion = easeOut(clamp((rawProgress - 0.08) / 0.7));
  const fade = clamp(rawProgress / 0.28);

  expandingCard.style.setProperty("--expand", expansion.toFixed(4));
  heroCopy.style.opacity = 1 - fade;
  heroCopy.style.transform = `translateY(${-fade * 45}px) scale(${1 - fade * 0.04})`;
  scrollCue.style.opacity = 1 - clamp(rawProgress / 0.13);
  hero.classList.toggle("is-expanding", rawProgress > 0.08);

  floaters.forEach(card => {
    const speed = Number(card.dataset.speed);
    card.style.setProperty("--drift", `${y * speed * 0.05}px`);
    card.style.opacity = 1 - clamp(rawProgress / 0.32);
  });
  ticking = false;
};

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(updateHeroAnimation);
    ticking = true;
  }
}, { passive: true });

window.addEventListener("resize", updateHeroAnimation);
updateHeroAnimation();
