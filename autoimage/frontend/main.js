const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---- Real work photos (assets/images/gallery). Order matches the bento layout in styles.css ----
const G = "assets/images/gallery/";
const GALLERY = [
  { src: G + "car_audio/car_audio_1.png",   cap: "Custom audio build", pos: "50% 55%" },
  { src: G + "car_audio/pioneer_2.jpeg",    cap: "Head units",         pos: "50% 45%" },
  { src: G + "rims/rims_3.png",             cap: "Custom wheels",      pos: "50% 55%" },
  { src: G + "remote_start/control_1.jpeg", cap: "Remote start",       pos: "55% 70%" },
  { src: G + "rims/rims_2.jpeg",            cap: "Chrome wheels",      pos: "50% 62%" },
  { src: G + "car_audio/subwoofer_3.jpeg",  cap: "Subwoofers",         pos: "50% 38%" },
];
// A different angular shape for every gallery tile
const SHAPES = [
  "polygon(0 0,92% 0,100% 12%,100% 100%,8% 100%,0 88%)", "polygon(0 0,100% 0,100% 100%,18% 100%,0 70%)",
  "polygon(12% 0,100% 0,88% 100%,0 100%)", "polygon(0 0,100% 0,100% 88%,0 100%)",
  "polygon(0 0,100% 0,100% 85%,60% 100%,0 100%)", "polygon(5% 0,95% 0,100% 50%,95% 100%,5% 100%,0 50%)",
];

// ---- Site content (static site: edit phone, email, hours and services here) ----
const DEFAULTS = {
  biz: {
    name: "Auto Image", address: "1301 Banksville Rd, Pittsburgh, PA", phone: "", email: "", hours: [],
    instagram: "https://www.instagram.com/autoimage.pa", facebook: "https://www.facebook.com/autoimagepitt",
    highlights: [
      { title: "MECP certified", text: "Our technicians hold MECP certification." },
      { title: "Lifetime labor warranty", text: "Our labor is backed by a lifetime warranty." },
      { title: "Every upgrade, one shop", text: "Tint, wrap, audio, wheels and more in Pittsburgh." },
    ],
  },
  services: [
    ["Window tint", "Film for heat, glare and privacy."], ["Vinyl wrap", "Color change and custom finishes."],
    ["Remote start", "Start your car from the key fob or phone."], ["Car audio", "Speakers, subs, amps and head units."],
    ["Wheels & tires", "New wheels and tires, fitted right."], ["Detailing", "Deep clean and finish care, inside and out."],
    ["Backup cameras", "See what is behind you."], ["Security systems", "Alarms and anti-theft protection."],
    ["OEM integration", "Upgrades that work with your factory system."], ["Lighting accessories", "Interior and exterior lighting."],
  ].map(([name, text]) => ({ name, text })),
  gallery: [],
};

// Each service links to its detail page (several services share one page). Matches by keyword so API names can differ.
const PAGE_RULES = [
  [/tint/, "tint-wrap.html#tint"], [/wrap|vinyl/, "tint-wrap.html#wrap"],
  [/remote/, "remote-start-security.html#remote-start"], [/security|alarm/, "remote-start-security.html#security"],
  [/oem|integration/, "car-audio.html#oem"], [/audio|sound|stereo|speaker/, "car-audio.html#audio"],
  [/wheel|tire|rim/, "wheels-tires.html"], [/detail/, "detailing.html"],
  [/camera/, "cameras-lighting.html#cameras"], [/light/, "cameras-lighting.html#lighting"],
];
const pageFor = (name) => { const n = String(name).toLowerCase(); const r = PAGE_RULES.find(([re]) => re.test(n)); return r && r[1]; };

// Tint preview: lower visible light % = darker film
const vlt = $("#vlt"), film = $("#film"), out = $("#vltOut");
function setTint() { film.style.opacity = ((100 - vlt.value) / 100) * 0.95; out.textContent = vlt.value + "%"; }
vlt.addEventListener("input", setTint);
setTint();

// Navbar: solid on scroll + mobile menu
const nav = $("#navbar"), toggle = $("#navToggle"), links = $("#navLinks");
const onScroll = () => nav.classList.toggle("is-solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => { if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", false); } });

// Scroll reveal: fade/rise elements in as they enter the viewport
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
  : null;
function reveal(els) {
  els.forEach((el, i) => {
    if (!el.classList.contains("reveal")) { el.classList.add("reveal"); el.style.setProperty("--d", (i % 4) * 0.08 + "s"); }
    io ? io.observe(el) : el.classList.add("in");
  });
}
reveal([...document.querySelectorAll(".reveal")]);

async function load() { return DEFAULTS; }

async function init() {
  const { biz, services, gallery } = await load();
  const hl = biz.highlights || DEFAULTS.biz.highlights;

  $("#services-list").innerHTML = services.map((s, i) => {
    const href = pageFor(s.name);
    return `<li><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${href ? `<a href="${href}">${esc(s.name)}</a>` : esc(s.name)}</h3><p>${esc(s.text)}</p>${href ? `<a class="btn more-btn" href="${href}">View details</a>` : ""}</li>`;
  }).join("");
  $("#service").insertAdjacentHTML("beforeend", services.map((s) => `<option>${esc(s.name)}</option>`).join(""));
  $("#trust").innerHTML = hl.map((h) => `<div><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join("");

  const items = gallery.length ? gallery.map((src) => ({ src, cap: "Auto Image project" })) : GALLERY;
  $("#gallery").innerHTML = items.map((g, i) =>
    `<figure class="frame" style="--p:${SHAPES[i % SHAPES.length]}${g.pos ? `;--pos:${esc(g.pos)}` : ""}"><div class="tile"><img src="${esc(g.src)}" alt="${esc(g.cap)}" loading="lazy"><figcaption>${esc(g.cap)}</figcaption></div></figure>`).join("");
  $("#social").innerHTML = `<a href="${esc(biz.instagram)}" target="_blank" rel="noopener">@autoimage.pa on Instagram</a> · <a href="${esc(biz.facebook)}" target="_blank" rel="noopener">Facebook</a>`;

  const info = [`<h3>${esc(biz.name)}</h3><p>${esc(biz.address)}</p>`];
  if (biz.phone) info.push(`<p><a href="tel:${esc(biz.phone)}">${esc(biz.phone)}</a></p>`);
  if (biz.email) info.push(`<p><a href="mailto:${esc(biz.email)}">${esc(biz.email)}</a></p>`);
  if ((biz.hours || []).length) info.push(`<p>${biz.hours.map(esc).join("<br>")}</p>`);
  // Address card + embedded map; together they match the height of the form
  const mapSrc = "https://www.google.com/maps?q=" + encodeURIComponent(biz.address) + "&output=embed";
  $("#info").innerHTML = `<div class="info-card">${info.join("")}</div>`
    + `<div class="glow info-map"><div class="frame" style="--p:polygon(0 0,100% 0,100% calc(100% - 40px),calc(100% - 40px) 100%,0 100%)">`
    + `<iframe src="${mapSrc}" title="Map: ${esc(biz.address)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div></div>`;
  $("#foot").textContent = `${biz.name}, ${biz.address}`;

  reveal([...document.querySelectorAll(".head, .svc-img, .services li, .about-img, .trust div, .gallery figure, .band-in, .contact-grid > *")]);
}

// Contact form: validated here, then sent to Netlify Forms (form name "contacto", see index.html)
$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const st = $("#status"), f = e.target;
  const v = (n) => f.elements[n].value.trim();
  const errors = [];
  if (v("name").length < 2) errors.push("Please enter your name.");
  if (v("email") && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) errors.push("Enter a valid email.");
  if (!v("email") && !v("phone")) errors.push("Add an email or phone so we can reply.");
  if (v("message").length < 5) errors.push("Tell us your vehicle and what you want done.");
  if (errors.length) { st.className = "err"; st.textContent = errors.join(" "); return; }

  st.className = ""; st.textContent = "Sending…";
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(f)).toString(),
    });
    if (!res.ok) throw new Error(res.status);
    st.textContent = "Request sent. We’ll get back to you soon."; f.reset();
  } catch { st.className = "err"; st.textContent = "Couldn’t send. Check your connection and try again."; }
});
init();
