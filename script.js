const $ = id => document.getElementById(id);
document.querySelectorAll(".name").forEach(e => e.textContent = CONFIG.herName);

// Snow
const cv = $("snow"), cx = cv.getContext("2d");
const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
size(); addEventListener("resize", size);
const flakes = Array.from({length: 110}, () => ({x: Math.random(), y: Math.random(), r: Math.random() * 2.5 + .8}));
(function snow(t) {
  cx.clearRect(0, 0, cv.width, cv.height);
  cx.fillStyle = "#fffc";
  for (const f of flakes) {
    f.y = (f.y + f.r / 2500) % 1;
    cx.beginPath();
    cx.arc(f.x * cv.width + Math.sin((t || 0) / 1000 + f.r * 9) * 12, f.y * cv.height, f.r, 0, 7);
    cx.fill();
  }
  requestAnimationFrame(snow);
})();

// Music box: "Jingle Bells" (public domain), made in the browser
let audio, timer;
const F = {C:523, D:587, E:659, F:698, G:784};
const tune = "E E E - E E E - E G C D E - - - F F F F F E E E E D D E D - G -".split(" ");
function play() {
  audio = audio || new AudioContext();
  audio.resume();
  let i = 0;
  timer = setInterval(() => {
    const f = F[tune[i++ % tune.length]];
    if (!f) return;
    const o = audio.createOscillator(), g = audio.createGain(), now = audio.currentTime;
    o.frequency.value = f;
    g.gain.setValueAtTime(.12, now);
    g.gain.exponentialRampToValueAtTime(.001, now + .6);
    o.connect(g).connect(audio.destination);
    o.start(now); o.stop(now + .6);
  }, 280);
}
$("music").onclick = () => {
  if (timer) { clearInterval(timer); timer = null; } else play();
  $("music").textContent = timer ? "Pause music" : "Play music";
};

function hearts(n) {
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = ["❤️","💖","✨","💕"][i % 4];
    h.style.left = Math.random() * 95 + "vw";
    h.style.fontSize = 1 + Math.random() * 2 + "rem";
    h.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.append(h);
    setTimeout(() => h.remove(), 6000);
  }
}

$("gift").onclick = () => {
  $("gift").disabled = true;
  $("gift").classList.add("open");
  play(); hearts(30);
  setTimeout(() => { $("intro").hidden = true; $("main").hidden = false; $("music").hidden = false; }, 1400);
};

// Tree
const spots = [[50,24],[42,38],[59,42],[34,56],[54,59],[70,72],[28,77],[48,78],[62,85],[18,85]];
let lit = 0;
const total = Math.min(CONFIG.reasons.length, spots.length);
CONFIG.reasons.slice(0, total).forEach((text, i) => {
  const b = document.createElement("button");
  b.className = "orb";
  b.setAttribute("aria-label", "Light " + (i + 1));
  b.style.left = spots[i][0] + "%";
  b.style.top = spots[i][1] + "%";
  b.onclick = () => {
    $("reason").textContent = text;
    if (b.classList.contains("on")) return;
    b.classList.add("on");
    if (++lit === total) finish();
    else $("hint").textContent = (total - lit) + " more to light up";
  };
  $("tree").append(b);
});

function finish() {
  $("star").classList.add("on");
  $("hint").textContent = "You lit up the whole tree, like you light up my life. Scroll down.";
  $("end").hidden = false;
  hearts(40);
  CONFIG.photos.forEach(([src, text]) => {
    const fig = document.createElement("figure"), img = new Image(), cap = document.createElement("figcaption");
    img.src = src; img.alt = text; cap.textContent = text;
    img.onerror = () => fig.remove();
    fig.append(img, cap);
    $("photos").append(fig);
  });
  $("sign").textContent = CONFIG.sign;
  new IntersectionObserver(([e], ob) => {
    if (!e.isIntersecting) return;
    ob.disconnect();
    let i = 0;
    const type = setInterval(() => {
      $("letter").textContent = CONFIG.letter.slice(0, ++i);
      if (i >= CONFIG.letter.length) clearInterval(type);
    }, 35);
  }, {threshold: .15}).observe($("letter"));
}

$("hug").onclick = () => {
  hearts(60);
  $("hugged").textContent = "Hug received. Now come and collect the real one 🤗";
};
