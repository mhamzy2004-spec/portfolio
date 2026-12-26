"use strict";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const nav = $("nav"),
  menu = $("#menu"),
  dialog = $("dialog");
function toggle(on) {
  nav.classList.toggle("open", on);
  menu.setAttribute("aria-expanded", on);
  menu.textContent = on ? "×" : "☰";
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
const items = [
  [
    "Web",
    "HifzMate",
    "C# · Blazor · PostgreSQL",
    "Plan daily Quran memorization, review past ayahs and practice Tajweed.",
    "Our team built HifzMate with ASP.NET Core Blazor and PostgreSQL. Learners choose a daily goal, listen to one of seven reciters and rate their recall to plan the next review. They can compare similar passages side by side and replay a recording with AI-assisted feedback on individual words.",
  ],
  [
    "Mobile",
    "Voice Reminder",
    "Flutter · Hive · Firebase",
    "Record a voice note and hear it when an alarm goes off.",
    "I built recording and playback in Dart, stored reminder data locally with Hive and scheduled Android alarms. I tested the reminders on a physical device, including permission handling.",
  ],
  [
    "Data & AI",
    "Sales Performance",
    "Power BI · Data analysis",
    "An interactive dashboard tracking $9.60M in sales and $3.83M in profit.",
    "I organized sales and profit measures in Power BI so users could compare revenue with earnings. The figures describe the dataset analyzed.",
  ],
  [
    "Web",
    "Adaptive Quiz Generator",
    "Flask · MySQL · Random Forest",
    "A quiz that adjusts difficulty as a student answers questions.",
    "I built the sign-in, quiz and results flows in Flask. Student performance informs the next question’s difficulty, and a leaderboard summarizes scores.",
  ],
  [
    "Mobile",
    "Medication Assistant",
    "Flutter · FastAPI · PostgreSQL",
    "In progress · My final-year project for prescription capture and medication reminders.",
    "I’m building a mobile workflow for capturing prescriptions, tracking scheduled doses and notifying caregivers. Prescription text extraction and pill recognition are planned features.",
  ],
  [
    "Data & AI",
    "Hate Speech Detection",
    "Python · NLP · scikit-learn",
    "Text classification with logistic regression and random forests.",
    "I represented text with TF-IDF features and trained two classifiers to detect offensive language.",
  ],
  [
    "Mobile",
    "College Management",
    "Flutter · Node.js · MySQL",
    "A mobile student portal with role-based sign-in.",
    "I connected Flutter forms to an Express backend using JWT authentication to support multiple user portals.",
  ],
  [
    "Web",
    "Recipe Recommender",
    "Flask · TF-IDF · KNN",
    "Find recipes using ingredients already in the kitchen.",
    "I processed ingredient lists with TextBlob and ranked recipes by similarity to user input using nearest-neighbor search.",
  ],
  [
    "Data & AI",
    "Retail Analytics",
    "Excel · Reporting",
    "An Excel dashboard built from more than 8,500 retail records.",
    "I processed transaction records and summarized retail performance in a dashboard.",
  ],
  [
    "Data & AI",
    "Revenue Trends",
    "SQL · Analytics",
    "Querying sales records to track changes in revenue.",
    "I optimized SQL queries for revenue trend analysis and organized the results by time period.",
  ],
  [
    "Data & AI",
    "Titanic Survival",
    "Python · pandas · scikit-learn",
    "Analyzing survival patterns across 800+ passenger records.",
    "I handled missing values, engineered features and fit a logistic regression model to predict survival.",
  ],
  [
    "Data & AI",
    "Stock Price Predictor",
    "Streamlit · LSTM",
    "An interactive time-series experiment with historical stock prices.",
    "The Streamlit app plots AAPL closing prices and feeds the latest 60 observations into an LSTM model to generate seven predictions. This is a model demonstration, not investment advice.",
  ],
];
items.push([
  "Web",
  "Velour Bot",
  "Python · Flask",
  "A local chat tester for a retail Instagram bot.",
  "The test interface sends questions to a Flask route and displays rule-based responses about pricing, sizes and delivery. This demonstration runs locally without messaging Instagram users.",
]);
const hifzScreens = "https://raw.githubusercontent.com/mhamzy2004-spec/HifzMate-Showcase/main/";
const galleries = {
  HifzMate: [
    "HifzMate-Showcase",
    [hifzScreens + "welcome", "Start a reading session, plan or quiz"],
    [hifzScreens + "dashboard", "Daily plan · Goals, reminders and progress"],
    [hifzScreens + "reader", "Quran reader · Translation and reciter controls"],
    [hifzScreens + "compare", "Compare similar ayahs word by word"],
    [hifzScreens + "tread", "Tajweed · Color-coded rules"],
    [hifzScreens + "tvoice", "Practice · Replay and word-level feedback"],
    [hifzScreens + "mobile", "Mobile reader · Listen alongside the text"],
    [hifzScreens + "revision", "Mobile revision · Rate recall for each passage"],
  ],
  RetailMind: [
    "RetailMind",
    ["retail0", "Sales overview and demand forecast"],
    [
      "retail1",
      "Forecast lab · Comparing next-day predictions with actual sales",
    ],
    ["retail2", "Inventory · Product-level reorder estimates"],
    ["retail3", "Customers · Segments by purchase behavior"],
    ["retail4", "Market basket · Products frequently bought together"],
  ],
  "Adaptive Quiz Generator": [
    "AdaptiveQuiz",
    ["quiz0", "Student sign-in"],
    ["quiz1", "Quiz introduction · Sample DBMS session"],
    ["quiz2", "Timed quiz · Sample questions from the project dataset"],
  ],
  "Stock Price Predictor": [
    "Stock-Price-Prediction-AI",
    ["stock0", "AAPL · Historical closing prices"],
    ["stock1", "Seven-day LSTM output · Experimental forecast"],
  ],
  "Velour Bot": [
    "velour-instagram-bot",
    ["velour", "Local test interface · Sample pricing and sizing conversation"],
  ],
};
items.sort((a, b) => Number(!!galleries[b[1]]) - Number(!!galleries[a[1]]));
const detail = $("#detail");
let changeFrame;
function show(item) {
  const name = item ? item[1] : "RetailMind";
  $("#title").textContent = name;
  $("#kind").textContent = item ? item[0] : "Data & AI · Case study";
  changeFrame = null;
  detail.replaceChildren();
  const gallery = galleries[name];
  if (gallery) {
    const [repo, ...shots] = gallery;
    const box = document.createElement("div");
    box.className = "gallery";
    box.innerHTML =
      '<a class="zoom" target="_blank" rel="noopener"><img></a><div class="shotnav"><button aria-label="Previous screenshot">←</button><span aria-live="polite"></span><button aria-label="Next screenshot">→</button></div><div class="strip"></div><div class="source"><a class="full" target="_blank" rel="noopener">Full size</a><a href="https://github.com/mhamzy2004-spec/' +
      repo +
      '">GitHub</a></div>';
    let i = 0;
    const zoom = box.querySelector(".zoom"),
      strip = box.querySelector(".strip");
    shots.forEach(([src, alt], j) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", alt);
      b.innerHTML = '<img alt="" src="' + src + '.png">';
      b.onclick = () => select(j);
      strip.append(b);
    });
    function select(index) {
      i = (index + shots.length) % shots.length;
      const [src, alt] = shots[i];
      zoom.href = box.querySelector(".full").href = src + ".png";
      zoom.firstChild.src = zoom.href;
      zoom.firstChild.alt = alt;
      box.querySelector(".shotnav span").textContent =
        (shots.length > 1 ? i + 1 + " / " + shots.length + " · " : "") + alt;
      Array.from(strip.children).forEach((b, j) =>
        b.setAttribute("aria-pressed", i === j),
      );
    }
    changeFrame = (delta) => select(i + delta);
    const [prev, next] = box.querySelectorAll(".shotnav button");
    prev.onclick = () => changeFrame(-1);
    next.onclick = () => changeFrame(1);
    if (shots.length === 1) strip.hidden = prev.hidden = next.hidden = true;
    select(0);
    detail.append(box);
  }
  const copy = document.createElement("div");
  copy.innerHTML = item
    ? "<p>" + item[4] + '</p><div class="tags">' + item[2] + "</div>"
    : "<h3>Testing five models</h3><p>I cleaned 386,984 transaction lines from UCI Online Retail, retaining 376,271. On a 30-day holdout, the neural network reduced next-day RMSE by 1.6% against the same weekday a week earlier. Random forest had the lowest mean absolute error.</p><h3>From sales to stock</h3><p>The inventory tool uses 28 days of sales, delivery time and buffer days to estimate demand, then subtracts available stock.</p>";
  detail.append(copy);
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.addEventListener("keydown", (e) => {
  if (changeFrame && ["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    changeFrame(e.key === "ArrowRight" ? 1 : -1);
  }
});
$("#case").onclick = $(".screen").onclick = () => show(null);
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
};
let expanded = false,
  filter = "All";
function render() {
  const list = items.filter(
    (x) =>
      filter === "All" ||
      x[0] === filter ||
      (filter === "Data & AI" && ["Adaptive Quiz Generator", "HifzMate"].includes(x[1])),
  );
  $("#feature").hidden = !["All", "Data & AI"].includes(filter);
  $("#grid").replaceChildren();
  for (const item of list.slice(
    0,
    expanded || filter !== "All" ? list.length : 3,
  )) {
    const btn = document.createElement("button");
    btn.innerHTML =
      "<small>" +
      item[0] +
      '</small><b><svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg></b><span class="project">' +
      item[1] +
      '</span><span class="brief">' +
      item[3] +
      '</span><span class="tags">' +
      item[2] +
      "</span>";
    if (galleries[item[1]]) {
      const [, first, ...rest] = galleries[item[1]];
      const cover = document.createElement("span");
      cover.className = "cover";
      cover.innerHTML =
        '<img loading="lazy" alt="" src="' +
        first[0] +
        '.png"><span>' +
        (rest.length + 1) +
        (rest.length ? " screens" : " screen") +
        "</span>";
      btn.prepend(cover);
    }
    btn.onclick = () => show(item);
    $("#grid").append(btn);
  }
  $("#more").hidden = filter !== "All";
  $("#more").textContent = expanded
    ? "Show fewer projects ↑"
    : "Show all projects ↓";
  $("#more").setAttribute("aria-expanded", expanded);
}
all(".filters button").forEach(
  (b) =>
    (b.onclick = () => {
      filter = b.textContent;
      expanded = false;
      all(".filters button").forEach((x) =>
        x.setAttribute("aria-pressed", x === b),
      );
      render();
    }),
);
$("#more").onclick = () => {
  expanded = !expanded;
  render();
  if (!expanded) $("#grid").scrollIntoView({ block: "start" });
};
render();
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      if (!reduce.matches)
        e.target.animate(
          [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 530, easing: "ease-out" },
        );
      observer.unobserve(e.target);
    }),
  );
  all(".block,footer").forEach((el) => observer.observe(el));
}
const canvas = $("canvas"),
  ctx = canvas.getContext("2d"),
  motion = $("#motion");
const { sin, cos, PI } = Math,
  tau = 2 * PI;
const curve = (t) => [
  (2 + cos(3 * t)) * cos(2 * t),
  (2 + cos(3 * t)) * sin(2 * t),
  1.22 * sin(3 * t),
];
// Sample a tube in the local normal plane of the trefoil.
function mesh() {
  const points = [];
  for (let i = 0; i < 320; i++) {
    const t = (i * tau) / 320,
      [x, y, z] = curve(t),
      [u, v, w] = curve(t + 0.001);
    const len = Math.hypot(u - x, v - y, w - z),
      a = (u - x) / len,
      b = (v - y) / len,
      c = (w - z) / len,
      d = Math.hypot(a, b);
    for (let j = 0; j < 52; j++) {
      const h = (tau * j) / 52 + t * 2,
        m = 0.56 * cos(h),
        n = 0.56 * sin(h);
      points.push([
        x + (m * b + n * a * c) / d,
        y + (-m * a + n * b * c) / d,
        z - n * d,
        j % 13 === 0,
      ]);
    }
  }
  return points;
}
const dots = mesh(),
  colors = Array.from(
    { length: 100 },
    (_, i) =>
      "rgba(" +
      Math.floor(36 + 1.7 * i) +
      "," +
      Math.floor(80 + 1.73 * i) +
      ",255," +
      (0.36 + i * 0.006) +
      ")",
  );
let yaw = 0.3,
  pitch = -0.32,
  playing = !reduce.matches,
  frame = 0,
  drag = null,
  visible = true,
  last = 0;
function draw() {
  const W = canvas.width,
    k = W / 8.15,
    A = cos(yaw),
    B = sin(yaw),
    C = cos(pitch),
    D = sin(pitch);
  ctx.clearRect(0, 0, W, W);
  ctx.globalCompositeOperation = "lighter";
  for (const [x, y, z, line] of dots) {
    const X = x * A - y * B,
      Y = x * B + y * A,
      Z = Y * D + z * C,
      depth = Math.min(99, Math.max(0, Math.floor(44 + Z * 18))),
      r = ((line ? 2.05 : 1.32 + depth * 0.007) * W) / 620;
    ctx.fillStyle = colors[line ? Math.min(99, depth + 20) : depth];
    ctx.fillRect(0.5 * W + X * k, 0.5 * W - (Y * C - z * D) * k, r, r);
  }
}
function resize() {
  const w = Math.min(
    1250,
    Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
  );
  canvas.width = canvas.height = w;
  draw();
}
function tick(now) {
  if (now - last > 39) {
    yaw += Math.min(now - last, 55) * 0.00014;
    last = now;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(frame);
  motion.textContent = playing ? "Pause" : "Play";
  motion.setAttribute(
    "aria-label",
    playing ? "Pause animation" : "Play animation",
  );
  if (playing && visible && !drag && !document.hidden)
    frame = requestAnimationFrame(tick);
}
motion.onclick = () => {
  playing = !playing;
  sync();
};
canvas.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY];
  canvas.setPointerCapture(e.pointerId);
  sync();
};
canvas.onpointermove = (e) => {
  if (!drag) return;
  yaw += (e.clientX - drag[0]) * 0.009;
  pitch = Math.max(
    -1.25,
    Math.min(1.25, pitch + (e.clientY - drag[1]) * 0.009),
  );
  drag = [e.clientX, e.clientY];
  draw();
};
canvas.onlostpointercapture = () => {
  drag = null;
  sync();
};
window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", sync);
reduce.addEventListener("change", () => {
  playing = !reduce.matches;
  sync();
});
if ("IntersectionObserver" in window)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  }).observe(canvas);
resize();
sync();

const themeButton = $("#tone");
function setTheme(dark) {
  document.documentElement.classList.toggle("night", dark);
  themeButton.setAttribute(
    "aria-label",
    dark ? "Activate light theme" : "Activate dark theme",
  );
  themeButton.innerHTML = dark
    ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>';
  document.querySelector('meta[name="theme-color"]').content = dark
    ? "#10172b"
    : "#faf8f1";
}
try {
  setTheme(localStorage.getItem("mh-theme") === "dark");
} catch {}
themeButton.onclick = () => {
  const dark = !document.documentElement.classList.contains("night");
  setTheme(dark);
  try {
    localStorage.setItem("mh-theme", dark ? "dark" : "light");
  } catch {}
};
all("#skills .row div").forEach((el) => {
  const list = el.innerText.split("·");
  el.replaceChildren();
  for (const skill of list) {
    const pill = document.createElement("span");
    pill.textContent = skill.trim();
    el.append(pill);
  }
});
const sectionLinks = all("nav a");
function highlight() {
  const current = sectionLinks
    .filter(
      (link) => $(link.hash).getBoundingClientRect().top < innerHeight * 0.36,
    )
    .pop();
  sectionLinks.forEach((link) =>
    link.classList.toggle("active", link === current),
  );
}
window.addEventListener("scroll", highlight, { passive: true });
highlight();
const art = $(".art");
art.addEventListener("pointermove", (e) => {
  if (reduce.matches || e.pointerType !== "mouse") return;
  const r = art.getBoundingClientRect();
  art.style.setProperty(
    "--mx",
    ((e.clientX - r.left) / r.width - 0.5) * 16 + "px",
  );
  art.style.setProperty(
    "--my",
    ((e.clientY - r.top) / r.height - 0.5) * 16 + "px",
  );
});
art.onpointerleave = () => {
  art.style.setProperty("--mx", "0px");
  art.style.setProperty("--my", "0px");
};
