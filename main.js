// Renders PROJECTS (projects.js) into #grid.

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const child of children) if (child) node.append(child);
  return node;
}

// Muted previews play only while at least half visible, so 20+ clips never decode at once.
// The file is fetched on first sight (preload="none" until then). Skipped for "reduce motion" users:
// they see the poster and start the clip themselves.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const previewObserver = "IntersectionObserver" in window && !reduceMotion
  ? new IntersectionObserver(entries => {
      for (const { target: v, isIntersecting } of entries) {
        // A clip the viewer started with sound pauses when scrolled away and waits for them to press play again.
        if (v.dataset.withSound) { if (!isIntersecting) v.pause(); continue; }
        if (isIntersecting) {
          if (!v.src) v.src = v.dataset.src;
          v.play().catch(() => {});
        } else v.pause();
      }
    }, { threshold: 0.5 })
  : null;
function autoPreview(video) { if (previewObserver) previewObserver.observe(video); }

// YouTube is loaded only on click: a thumbnail first, the iframe after.
// Seven iframes on first load would make the page slow on phones.
function renderMedia(project) {
  const m = project.media;
  const box = el("div", { class: "media" });

  if (m.type === "video") {
    box.append(el("video", { src: m.src, poster: m.poster || "", muted: "", loop: "", playsinline: "", autoplay: "" }));
  } else if (m.type === "clip") {
    // Silent preview: the clip loops muted while it is on screen (see autoPreview). A click restarts it
    // with sound and controls, inside the same box. Portrait clips then get a button to enlarge and shrink.
    box.classList.add("clip");
    const v = el("video", { poster: m.poster, loop: "", playsinline: "", preload: "none", "aria-label": `${project.title} gameplay video` });
    v.muted = true;
    v.dataset.src = m.src;
    const play = el("button", { class: "play sound", "aria-label": `Play ${project.title} with sound`, text: "🔊 Sound" });
    box.append(v, play);
    v.addEventListener("click", () => { if (!v.dataset.withSound) play.click(); });
    // Resuming one with its own play control also pauses any other clip that has sound.
    v.addEventListener("play", () => {
      if (v.dataset.withSound) document.querySelectorAll("video[data-with-sound]").forEach(o => { if (o !== v) o.pause(); });
    });
    autoPreview(v);
    play.addEventListener("click", () => {
      // Only one clip with sound at a time.
      document.querySelectorAll("video[data-with-sound]").forEach(o => { if (o !== v) o.pause(); });
      if (!v.src) v.src = v.dataset.src;
      v.loop = false;
      v.controls = true;
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => {});
      v.dataset.withSound = "1";
      box.classList.add("playing");
      play.remove();
      if (m.portrait) {
        const size = el("button", { type: "button", class: "size-toggle", "aria-pressed": "false", text: "⤢ Enlarge" });
        size.addEventListener("click", () => {
          const big = box.classList.toggle("playing-portrait");
          size.setAttribute("aria-pressed", String(big));
          size.textContent = big ? "⤡ Shrink" : "⤢ Enlarge";
          if (!big) box.closest(".card").scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
        box.append(size);
      }
    });
    box.append(play);
  } else if (m.type === "image") {
    box.append(el("img", { src: m.src, alt: project.title, loading: "lazy" }));
  } else if (m.type === "youtube") {
    box.append(el("img", { src: `https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`, alt: `${project.title} video`, loading: "lazy" }));
    const play = el("button", { class: "play", "aria-label": `Play ${project.title} video`, text: "▶" });
    play.addEventListener("click", () => {
      box.replaceChildren(el("iframe", {
        src: `https://www.youtube-nocookie.com/embed/${m.id}?autoplay=1`,
        title: project.title,
        allow: "autoplay; encrypted-media; picture-in-picture",
        allowfullscreen: ""
      }));
    });
    box.append(play);
  } else {
    box.classList.add("empty");
    box.textContent = project.title;
  }
  return box;
}

// A highlighted result: big number + the screenshot that backs it up (opens in the lightbox) + the source link.
// Grid tiles use a one-line version instead (see renderCard).
function proofImg(p) {
  return el("img", { src: p.img, alt: `${p.stat} ${p.label}: ${p.source}`, loading: "lazy", tabindex: "0", title: "Click to enlarge" });
}
function renderProof(p) {
  return el("div", { class: "proof" }, [
    el("div", { class: "proof-stat" }, [el("strong", { text: p.stat }), el("span", { text: p.label })]),
    el("div", { class: "shots proof-shot" }, [proofImg(p)]),
    el("a", { href: p.url, target: "_blank", rel: "noopener", text: `${p.source} →` })
  ]);
}

// Tile picture area: slide 1 is the normal media (cover / video), then the screenshots side by side,
// then a text slide with the notes. Scrolls sideways (swipe, trackpad, or the arrow buttons).
// The featured card uses it without the proof and notes slides (those stay open in its text column).
function renderCarousel(project, media, { withProof = true, withNotes = true } = {}) {
  const track = el("div", { class: "track", tabindex: "0", "aria-label": `${project.title} pictures, scroll sideways` });
  track.append(el("div", { class: "slide slide-main" }, [media]));
  const shots = [...(withProof && project.proof ? [project.proof.img] : []), ...(project.shots || [])];
  shots.forEach((src, i) => track.append(el("div", { class: "slide slide-shot" }, [
    el("img", { class: "shot", src, alt: `${project.title} screenshot ${i + 1}`, loading: "lazy", tabindex: "0", title: "Click to enlarge" })
  ])));
  if (withNotes && project.facts.length) {
    track.append(el("div", { class: "slide slide-notes" }, [el("ul", {}, project.facts.map(f => el("li", { text: f })))]));
  }
  const wrap = el("div", { class: "carousel" }, [track]);
  if (track.children.length < 2) return wrap;

  const prev = el("button", { type: "button", class: "car-nav car-prev", "aria-label": "Previous", text: "‹" });
  const next = el("button", { type: "button", class: "car-nav car-next", "aria-label": "Next", text: "›" });
  const step = dir => track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: "smooth" });
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  // Hide the arrow that has nowhere to go.
  const sync = () => {
    prev.hidden = track.scrollLeft < 4;
    next.hidden = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  track.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);  // the featured card's slides appear only on phones
  requestAnimationFrame(sync);
  wrap.append(prev, next);
  return wrap;
}

function renderCard(project) {
  const facts = project.facts.length
    ? el("ul", {}, project.facts.map(f => el("li", { text: f })))
    : null;
  const links = project.links.length
    ? el("div", { class: "links" }, project.links.map(l => l.url.startsWith("#")
        ? el("a", { href: l.url, text: l.label + " ↑" })
        : el("a", { href: l.url, target: "_blank", rel: "noopener", text: l.label + " →" })))
    : null;

  const shotStrip = project.shots ? el("div", { class: "shots" }, project.shots.map((s, i) =>
    el("img", { src: s, alt: `${project.title} screenshot ${i + 1}`, loading: "lazy", tabindex: "0", title: "Click to enlarge" }))) : null;

  // Featured card: everything open (facts + screenshot strip + full proof box).
  // Grid tiles: the picture area becomes a sideways-scrolling carousel (cover/video, screenshots, a notes slide),
  // so every tile has the same height and nothing hides behind a "+ N notes" toggle.
  const tile = !project.featured;
  let proof = project.proof ? renderProof(project.proof) : null;
  let extra = [facts, shotStrip, links];
  let media = renderMedia(project);
  // Tiles stay minimal: no link rows, and a proof stat becomes a small number next to the title
  // (full label as tooltip). The proof screenshot is still the first slide in the carousel.
  let stat = null;
  if (tile) {
    proof = null;
    if (project.proof) {
      const p = project.proof;
      stat = el("span", { class: "title-stat", text: p.stat, title: `${p.stat} ${p.label}` });
    }
    media = renderCarousel(project, media);
    extra = [];
  } else {
    // On phones the featured card's screenshots slide in beside the video (CSS hides the strip below);
    // on wider screens CSS hides those slides and the strip stays.
    media = renderCarousel(project, media, { withProof: false, withNotes: false });
  }

  return el("article", { class: "card" + (project.featured ? " featured" : ""), id: project.id, "data-id": project.id }, [
    media,
    el("div", { class: "body" }, [
      el("h3", {}, [document.createTextNode(project.title), stat ? document.createTextNode(" ") : null, stat]),
      el("span", { class: "year", text: (tile && project.yearShort) || project.year || "" }),
      el("p", { text: project.short || project.tagline }),
      proof,
      el("div", { class: "chips", title: project.stack.join(" · ") },
        (tile ? project.stack.slice(0, 3) : project.stack).map(s => el("span", { text: s }))),
      ...extra
    ])
  ]);
}

// The featured card + the next BIG_TILES projects get the large 16:9 tiles; the rest go into a denser grid of portrait tiles
// (most of those games are portrait phone games, so their clips fill a 9:16 box).
const BIG_TILES = 6;
function render() {
  const cards = window.PROJECTS.map(renderCard);
  document.getElementById("grid").replaceChildren(...cards.slice(0, BIG_TILES + 1));
  document.getElementById("grid-tall").replaceChildren(...cards.slice(BIG_TILES + 1));
  document.getElementById("game-count").textContent = window.PROJECTS.length;
}

// Screenshot lightbox: click a thumbnail to see it large. Closes with ✕, Esc,
// a click outside the picture, or a swipe down on phones. Arrows / swipe left-right step through that card's shots.
function initLightbox() {
  const box = el("dialog", { class: "lightbox", "aria-label": "Screenshot" });
  const img = el("img", { alt: "" });
  const count = el("span", { class: "lb-count" });
  const close = el("button", { type: "button", class: "lb-close", "aria-label": "Close", text: "✕" });
  const prev = el("button", { type: "button", class: "lb-nav lb-prev", "aria-label": "Previous screenshot", text: "‹" });
  const next = el("button", { type: "button", class: "lb-nav lb-next", "aria-label": "Next screenshot", text: "›" });
  box.append(img, prev, next, close, count);
  document.body.append(box);

  let list = [], at = 0;
  function show(i) {
    at = (i + list.length) % list.length;
    img.src = list[at].src;
    img.alt = list[at].alt;
    count.textContent = `${at + 1} / ${list.length}`;
    prev.hidden = next.hidden = list.length < 2;
  }
  function open(thumb) {
    const car = thumb.closest(".carousel");
    list = [...(car ? car.querySelectorAll("img.shot") : thumb.parentElement.querySelectorAll("img"))];
    show(list.indexOf(thumb));
    box.showModal();
    document.body.classList.add("lb-open");
  }

  document.getElementById("projects").addEventListener("click", e => {
    const t = e.target.closest(".shots img, img.shot");
    if (t) open(t);
  });
  document.getElementById("projects").addEventListener("keydown", e => {
    const t = e.target.closest(".shots img, img.shot");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(t); }
  });

  // The "close" event fires a task later, so the scroll lock is also released right here.
  function hide() { box.close(); document.body.classList.remove("lb-open"); }
  close.addEventListener("click", hide);
  prev.addEventListener("click", () => show(at - 1));
  next.addEventListener("click", () => show(at + 1));
  box.addEventListener("click", e => { if (e.target === box) hide(); });
  box.addEventListener("close", () => { if (!box.open) document.body.classList.remove("lb-open"); });
  box.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });

  let sx = 0, sy = 0;
  box.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (dy > 80 && Math.abs(dy) > Math.abs(dx)) hide();
    else if (Math.abs(dx) > 50 && list.length > 1) show(at + (dx < 0 ? 1 : -1));
  });
}

function init() {
  initLightbox();
  render();
}

init();

// Experience span in the header: keeps "2021–<this year> · N years" current without edits.
(function () {
  const el = document.getElementById('years');
  if (!el) return;
  const since = Number(el.dataset.since);
  const now = new Date().getFullYear();
  el.textContent = `${since}–${now} · ${now - since} years`;
})();
