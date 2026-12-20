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

// Covers and screenshots are fetched only when their card comes near the screen, and screenshots only after the page
// itself has loaded. Asking for every picture at once (about 200 files) could stall the whole page.
function loadPictures(card) {
  const video = card.querySelector("video[data-poster]");
  if (video) { video.poster = video.dataset.poster; video.removeAttribute("data-poster"); }
  pageLoaded.then(() => card.querySelectorAll("img[data-src]").forEach(img => {
    img.src = img.dataset.src;
    img.removeAttribute("data-src");
  }));
}
const pageLoaded = new Promise(done => {
  if (document.readyState === "complete") done();
  else window.addEventListener("load", done, { once: true });
});
const pictureObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { pictureObserver.unobserve(e.target); loadPictures(e.target); }
    }, { rootMargin: "300px 0px" })
  : null;
function lazyPictures(card) { if (pictureObserver) pictureObserver.observe(card); else loadPictures(card); }

// YouTube is loaded only on click: a thumbnail first, the iframe after.
// Seven iframes on first load would make the page slow on phones.
function renderMedia(project) {
  const m = project.media;
  const box = el("div", { class: "media" });

  if (m.type === "video") {
    box.append(el("video", { src: m.src, poster: m.poster || "", muted: "", loop: "", playsinline: "", autoplay: "" }));
  } else if (m.type === "clip") {
    // Silent preview: the clip loops muted while it is on screen (see autoPreview). A click restarts it
    // with controls, and with sound if SOUND (projects.js) is on, inside the same box.
    box.classList.add("clip");
    const v = el("video", { "data-poster": m.poster, loop: "", playsinline: "", preload: "none", "aria-label": `${project.title} gameplay video` });
    v.muted = true;
    v.dataset.src = m.src;
    const play = el("button", { class: "play sound", "aria-label": `Play ${project.title}${window.SOUND ? " with sound" : ""}`, text: window.SOUND ? "🔊 Sound" : "▶ Play" });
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
      v.muted = !window.SOUND;
      if (!window.SOUND) v.addEventListener("volumechange", () => { if (!v.muted) v.muted = true; });
      v.currentTime = 0;
      v.play().catch(() => {});
      v.dataset.withSound = "1";
      box.classList.add("playing");
      play.remove();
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

// Tile picture area: slide 1 is the normal media (cover / video), then the screenshots side by side,
// then a text slide with the notes. Scrolls sideways (swipe, trackpad, or the arrow buttons).
function renderCarousel(project, media) {
  const track = el("div", { class: "track", tabindex: "0", "aria-label": `${project.title} pictures, scroll sideways` });
  track.append(el("div", { class: "slide slide-main" }, [media]));
  const shots = [...(project.proof ? [project.proof.img] : []), ...(project.shots || [])];
  shots.forEach((src, i) => track.append(el("div", { class: "slide slide-shot" }, [
    el("img", { class: "shot", "data-src": src, alt: `${project.title} screenshot ${i + 1}`, tabindex: "0", title: "Click to enlarge" })
  ])));
  if (project.facts.length) {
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
  track.addEventListener("load", sync, true);  // pictures arriving later change the width
  window.addEventListener("resize", sync);
  requestAnimationFrame(sync);
  wrap.append(prev, next);
  return wrap;
}

// One tile: carousel, title, year, one or two lines of text, three technologies.
// A proof stat is a small number next to the title (full label as tooltip); its screenshot is the first slide.
function renderCard(project) {
  const p = project.proof;
  const stat = p ? el("span", { class: "title-stat", text: p.stat, title: `${p.stat} ${p.label}` }) : null;
  return el("article", { class: "card", id: project.id, "data-id": project.id }, [
    renderCarousel(project, renderMedia(project)),
    el("div", { class: "body" }, [
      el("h3", {}, [document.createTextNode(project.title), stat ? document.createTextNode(" ") : null, stat]),
      el("span", { class: "year", text: project.yearShort || project.year || "" }),
      el("p", { text: project.short || project.tagline }),
      el("div", { class: "chips", title: project.stack.join(" · ") }, project.stack.slice(0, 3).map(s => el("span", { text: s })))
    ])
  ]);
}

// Landscape games get the big 16:9 tiles on top, phone games the denser 9:16 grid below.
function render() {
  const wide = p => p.media.portrait === false;
  document.getElementById("grid").replaceChildren(...window.PROJECTS.filter(wide).map(renderCard));
  document.getElementById("grid-tall").replaceChildren(...window.PROJECTS.filter(p => !wide(p)).map(renderCard));
  document.querySelectorAll("#projects .card").forEach(lazyPictures);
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
    list = [...thumb.closest(".carousel").querySelectorAll("img.shot")];
    show(list.indexOf(thumb));
    box.showModal();
    document.body.classList.add("lb-open");
  }

  document.getElementById("projects").addEventListener("click", e => {
    const t = e.target.closest("img.shot");
    if (t) open(t);
  });
  document.getElementById("projects").addEventListener("keydown", e => {
    const t = e.target.closest("img.shot");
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
