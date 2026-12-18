// Service pages: navbar (solid on scroll, mobile menu) and scroll reveal. Mirrors main.js without the homepage-only parts.
const $ = (s) => document.querySelector(s);
const nav = $("#navbar"), toggle = $("#navToggle"), links = $("#navLinks");

const onScroll = () => nav.classList.toggle("is-solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }
});

const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
  : null;

document.querySelectorAll(".reveal, .head, .service-options article, .service-card, .service-steps li, .service-faq details, .svc-gallery figure, .svc-photo, .band-in, .service-note").forEach((el, i) => {
  if (!el.classList.contains("reveal")) { el.classList.add("reveal"); el.style.setProperty("--d", (i % 4) * 0.08 + "s"); }
  io ? io.observe(el) : el.classList.add("in");
});
