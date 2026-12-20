// Reels view: one project per screen, vertical swipe with scroll-snap.
// Phones open it on load; desktop opens it from the "Reels" button inside a phone frame.
// Uses the same PROJECTS data as the grid (projects.js).

(function () {
  const overlay = document.getElementById("reels");
  const scroller = overlay.querySelector(".reels-scroller");
  const isPhone = window.matchMedia("(max-width: 767px)");

  function make(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    }
    for (const c of children) if (c) node.append(c);
    return node;
  }

  // Media sources go into data-src first; they are attached only when a slide gets close,
  // so opening Reels does not download every video at once.
  function slideMedia(p) {
    const m = p.reel || p.media;
    const box = make("div", { class: "reel-media" });

    if (m.type === "video" || m.type === "clip") {
      if (m.type === "clip" && !m.portrait) box.classList.add("contain");
      box.append(make("video", { "data-src": m.src, "data-poster": m.type === "clip" ? ((p.shots && p.shots[0]) || "") : (m.poster || ""), muted: "", loop: "", playsinline: "", preload: "none" }));
    } else if (m.type === "images") {
      m.srcs.forEach((s, i) => box.append(make("img", { "data-src": s, alt: `${p.title} screenshot ${i + 1}`, class: i === 0 ? "on" : "" })));
    } else if (m.type === "image") {
      box.append(make("img", { "data-src": m.src, alt: p.title, class: "on" }));
    } else if (m.type === "youtube") {
      box.append(make("img", { "data-src": `https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`, alt: `${p.title} video`, class: "on" }));
    } else {
      box.classList.add("empty");
      box.append(make("span", { text: p.title }));
    }
    return box;
  }

  // One reel: page 1 is the video (or cover), then the screenshots, swiped sideways like a multi-photo post.
  // Dots show the page; a thin bar at the bottom shows and seeks the video; holding the video plays it at 2x.
  function slide(p) {
    const actions = [];
    if (p.media && p.media.type === "youtube") {
      actions.push(make("a", { href: `https://www.youtube.com/watch?v=${p.media.id}`, target: "_blank", rel: "noopener", class: "reel-btn", text: "▶ Watch" }));
    }
    for (const l of p.links.filter(l => !l.url.startsWith("#")).slice(0, 2)) {
      actions.push(make("a", { href: l.url, target: "_blank", rel: "noopener", class: "reel-btn", text: l.label }));
    }

    const shots = p.shots || [];
    const pages = make("div", { class: "reel-pages" }, [
      make("div", { class: "reel-page" }, [slideMedia(p)]),
      ...shots.map((s, i) => make("div", { class: "reel-page reel-shot" }, [
        make("img", { "data-src": s, alt: `${p.title} screenshot ${i + 1}`, draggable: "false" })
      ]))
    ]);
    const hasVideo = !!pages.querySelector("video");
    return make("section", { class: "reel", "data-id": p.id }, [
      pages,
      shots.length ? make("button", { type: "button", class: "reel-nav reel-prev", "aria-label": "Previous picture", text: "‹" }) : null,
      shots.length ? make("button", { type: "button", class: "reel-nav reel-next", "aria-label": "Next picture", text: "›" }) : null,
      shots.length ? make("div", { class: "reel-dots", "aria-hidden": "true" }, [null, ...shots].map((_, i) => make("span", { class: i === 0 ? "on" : "" }))) : null,
      hasVideo ? make("div", { class: "reel-speed", "aria-hidden": "true", text: "2x ▸▸" }) : null,
      hasVideo && window.SOUND ? make("button", { type: "button", class: "reel-sound", "aria-label": "Sound on", text: "🔇" }) : null,
      make("div", { class: "reel-info" }, [
        make("h3", { text: p.title }),
        make("p", { class: "reel-desc", text: p.tagline }),
        p.facts.length ? make("ul", { class: "reel-facts" }, p.facts.map(f => make("li", { text: f }))) : null,
        make("button", { type: "button", class: "reel-more", "aria-expanded": "false", text: "More" }),
        make("div", { class: "reel-chips" }, p.stack.slice(0, 5).map(s => make("span", { text: s }))),
        actions.length ? make("div", { class: "reel-actions" }, actions) : null
      ]),
      hasVideo ? make("div", { class: "reel-progress", "aria-hidden": "true" }, [
        make("span", { class: "reel-progress-track" }), make("span", { class: "reel-progress-fill" }), make("span", { class: "reel-progress-knob" })
      ]) : null
    ]);
  }

  // Sideways pages: keep the dots in step, pause the video while a screenshot is shown.
  function wirePages(reel) {
    const pages = reel.querySelector(".reel-pages");
    const dots = reel.querySelectorAll(".reel-dots span");
    const video = reel.querySelector("video");
    if (!dots.length) return;
    let at = 0;
    pages.addEventListener("scroll", () => {
      const i = Math.min(dots.length - 1, Math.round(pages.scrollLeft / pages.clientWidth));
      if (i === at) return;
      dots[at].classList.remove("on");
      dots[i].classList.add("on");
      at = i;
      reel.classList.toggle("on-shots", i > 0);
      if (video) {
        if (i > 0) video.pause();
        else if (reel.hasAttribute("data-visible")) playReel(video);
      }
    }, { passive: true });
    const step = dir => pages.scrollBy({ left: dir * pages.clientWidth, behavior: "smooth" });
    reel.querySelector(".reel-prev").addEventListener("click", () => step(-1));
    reel.querySelector(".reel-next").addEventListener("click", () => step(1));
  }

  // Hold the video to play it at 2x (like Instagram); a finger that moves is a swipe, not a hold.
  // The click that ends a hold must not also toggle the text.
  let swallowClick = false;
  function wireSpeed(reel) {
    const video = reel.querySelector("video");
    if (!video) return;
    const page = reel.querySelector(".reel-page");
    let timer = 0, sx = 0, sy = 0;
    const release = () => {
      clearTimeout(timer);
      timer = 0;
      if (reel.classList.contains("fast")) { video.playbackRate = 1; reel.classList.remove("fast"); }
    };
    page.addEventListener("pointerdown", e => {
      if (e.button > 0) return;
      swallowClick = false;
      sx = e.clientX; sy = e.clientY;
      timer = setTimeout(() => {
        timer = 0;
        video.playbackRate = 2;
        reel.classList.add("fast");
        swallowClick = true;
      }, 350);
    });
    page.addEventListener("pointermove", e => {
      if (timer && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) release();
    });
    for (const t of ["pointerup", "pointercancel", "pointerleave"]) page.addEventListener(t, release);
    page.addEventListener("contextmenu", e => e.preventDefault());  // a long press would open the save-video menu
  }

  // Sound, like Instagram: one setting for every reel, ON by default (unless SOUND in projects.js turns it all off).
  // Browsers refuse sound before the visitor has touched the page (phones open Reels on load), so the first
  // video may have to start muted ("blocked"); the visitor's first tap or click anywhere then turns sound on.
  // A tap on the video or the speaker button switches it off and on again.
  let soundOn = window.SOUND, blocked = false;
  function showSound() {
    const on = soundOn && !blocked;
    scroller.querySelectorAll(".reel-sound").forEach(b => {
      b.textContent = on ? "🔊" : "🔇";
      b.setAttribute("aria-label", on ? "Sound off" : "Sound on");
    });
  }
  function playReel(video) {
    video.muted = !soundOn || blocked;
    video.play().catch(() => {
      if (video.muted) return;
      blocked = true;
      showSound();
      video.muted = true;
      video.play().catch(() => {});
    });
  }
  function currentVideo() {
    const reel = scroller.querySelector(".reel[data-visible]:not(.on-shots)");
    return reel && reel.querySelector("video");
  }
  function unlock(video = currentVideo()) {
    if (!blocked) return false;
    blocked = false;
    soundOn = true;
    showSound();
    if (video) playReel(video);
    return true;
  }
  function toggleSound(reel) {
    const video = reel.classList.contains("on-shots") ? null : reel.querySelector("video");
    if (!unlock(video)) {
      soundOn = !soundOn;
      showSound();
      if (video) playReel(video);
    }
    reel.classList.remove("sound-flash");
    void reel.offsetWidth;  // restart the flash animation
    reel.classList.add("sound-flash");
  }

  // Progress bar: fills as the video plays; tap or drag it to jump.
  function wireSeek(reel) {
    const video = reel.querySelector("video");
    const bar = reel.querySelector(".reel-progress");
    if (!video || !bar) return;
    const fill = bar.querySelector(".reel-progress-fill");
    const knob = bar.querySelector(".reel-progress-knob");
    const paint = () => {
      if (!video.duration) return;
      const f = video.currentTime / video.duration;
      fill.style.transform = `scaleX(${f})`;
      knob.style.left = `calc(12px + (100% - 24px) * ${f})`;
    };
    video.addEventListener("timeupdate", paint);
    const seekTo = e => {
      const r = bar.getBoundingClientRect();  // the line has a 12px inset on each side
      const f = Math.min(1, Math.max(0, (e.clientX - r.left - 12) / (r.width - 24)));
      if (video.duration) { video.currentTime = f * video.duration; paint(); }
    };
    bar.addEventListener("pointerdown", e => { bar.setPointerCapture(e.pointerId); reel.classList.add("seeking"); seekTo(e); });
    bar.addEventListener("pointermove", e => { if (bar.hasPointerCapture(e.pointerId)) seekTo(e); });
    for (const t of ["pointerup", "pointercancel"]) bar.addEventListener(t, () => reel.classList.remove("seeking"));
    bar.addEventListener("click", e => e.stopPropagation());
  }

  function endSlide() {
    return make("section", { class: "reel reel-end" }, [
      make("div", { class: "reel-info" }, [
        make("h3", { text: "That's the reel." }),
        make("p", { text: "The full portfolio has every project in more detail." }),
        make("div", { class: "reel-actions" }, [
          make("a", { href: "#projects", class: "reel-btn primary", "data-close": "", text: "Full portfolio" }),
          make("a", { href: "mailto:alitaqhiyev@gmail.com", class: "reel-btn", text: "Email" })
        ])
      ])
    ]);
  }

  function attachSources(reelEl) {
    reelEl.querySelectorAll("[data-src]").forEach(n => {
      if (n.dataset.poster) n.poster = n.dataset.poster;
      if (n.tagName === "VIDEO") n.muted = true; // the attribute alone is not enough for autoplay in every browser
      n.src = n.dataset.src;
      n.removeAttribute("data-src");
    });
  }

  // Image slideshows step every 2.5 s while their slide is on screen.
  const timers = new Map();
  function startSlideshow(reelEl) {
    const imgs = reelEl.querySelectorAll(".reel-media img");
    if (imgs.length < 2 || timers.has(reelEl)) return;
    let i = 0;
    timers.set(reelEl, setInterval(() => {
      imgs[i].classList.remove("on");
      i = (i + 1) % imgs.length;
      imgs[i].classList.add("on");
    }, 2500));
  }
  function stopSlideshow(reelEl) {
    clearInterval(timers.get(reelEl));
    timers.delete(reelEl);
  }

  // Preload the slide before and after the visible one; play only the visible one.
  const nearObserver = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) attachSources(e.target);
  }, { root: scroller, rootMargin: "100% 0px" });

  const visibleObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      const video = e.target.querySelector("video");
      e.target.toggleAttribute("data-visible", e.isIntersecting);
      if (e.isIntersecting) {
        attachSources(e.target); // a fast jump can make a slide visible before the near-observer ran
        if (video && !e.target.classList.contains("on-shots")) playReel(video);
        startSlideshow(e.target);
      } else {
        if (video) video.pause();
        stopSlideshow(e.target);
      }
    }
  }, { root: scroller, threshold: 0.6 });

  function build() {
    scroller.replaceChildren(...window.PROJECTS.map(slide), endSlide());
    scroller.querySelectorAll(".reel").forEach(r => {
      wirePages(r);
      wireSpeed(r);
      wireSeek(r);
      nearObserver.observe(r);
      visibleObserver.observe(r);
    });
  }

  // First-visit hint: shows the gestures for a few seconds, then never again on this device.
  const hint = make("div", { class: "reels-hint", "aria-hidden": "true" }, [
    make("p", {}, [make("b", { text: "Hold" }), document.createTextNode(" for 2x speed")]),
    make("p", {}, [make("b", { text: "Tap" }), document.createTextNode(window.SOUND ? " for sound on / off" : " to hide the text")]),
    make("p", {}, [make("b", { text: "Swipe ←" }), document.createTextNode(" for screenshots")]),
    make("p", {}, [make("b", { text: "Swipe ↑" }), document.createTextNode(" for the next game")])
  ]);
  overlay.querySelector(".reels-frame").append(hint);
  let hintTimer = 0;
  function hideHint() {
    clearTimeout(hintTimer);
    hint.classList.remove("show");
    try { localStorage.setItem("reelsHintSeen", "1"); } catch (_) {}
  }
  function showHint() {
    let seen = false;
    try { seen = localStorage.getItem("reelsHintSeen") === "1"; } catch (_) {}
    if (seen) return;
    hint.classList.add("show");
    hintTimer = setTimeout(hideHint, 5000);
    overlay.addEventListener("pointerdown", hideHint, { once: true });
  }

  function open() {
    overlay.hidden = false;
    document.body.classList.add("reels-open");
    scroller.scrollTop = 0;
    scroller.focus();
    showHint();
  }

  function close() {
    overlay.hidden = true;
    document.body.classList.remove("reels-open");
    if (document.fullscreenElement) document.exitFullscreen();
    scroller.querySelectorAll("video").forEach(v => v.pause());
    timers.forEach((_, el) => stopSlideshow(el));
  }

  // Keyboard on desktop: arrows / PageUp / PageDown move one slide, Esc closes.
  overlay.addEventListener("keydown", e => {
    if (e.key === "Escape") return close();
    // Left / right: step through the visible reel's pictures.
    const side = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    const pages = side && scroller.querySelector(".reel[data-visible] .reel-pages");
    if (pages) { e.preventDefault(); pages.scrollBy({ left: side * pages.clientWidth, behavior: "smooth" }); return; }
    const step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      scroller.scrollBy({ top: step * scroller.clientHeight, behavior: "smooth" });
    }
  });
  overlay.addEventListener("click", e => {
    if (e.target === overlay || e.target.closest("[data-close]")) close();
  });
  overlay.querySelector(".reels-close").addEventListener("click", close);
  // First tap anywhere else in Reels (a button, "More", the text) also lifts the browser's sound block.
  overlay.addEventListener("click", e => { if (!e.target.closest(".reel-pages, .reel-sound")) unlock(); }, true);

  // Text controls: "More" expands one slide's description; "Hide text" clears every slide
  // so only the video is left; tapping the video does the same. Full screen where the browser allows it.
  const frame = overlay.querySelector(".reels-frame");
  const textBtn = overlay.querySelector("[data-toggle-text]");
  const fsBtn = overlay.querySelector("[data-fullscreen]");

  function setClean(on) {
    frame.classList.toggle("clean", on);
    textBtn.setAttribute("aria-pressed", String(on));
    textBtn.textContent = on ? "Show text" : "Hide text";
  }
  textBtn.addEventListener("click", () => setClean(!frame.classList.contains("clean")));

  scroller.addEventListener("click", e => {
    const more = e.target.closest(".reel-more");
    if (more) {
      const reel = more.closest(".reel");
      const open = reel.classList.toggle("expanded");
      more.setAttribute("aria-expanded", String(open));
      more.textContent = open ? "Less" : "More";
      return;
    }
    if (swallowClick) { swallowClick = false; return; }
    const reel = e.target.closest(".reel");
    if (e.target.closest(".reel-sound")) return toggleSound(reel);
    // Tap on the video: sound on / off. Tap on a screenshot, or anywhere when SOUND is off: hide / show the text.
    if (e.target.closest(".reel-pages")) {
      if (window.SOUND && reel.querySelector("video") && !reel.classList.contains("on-shots")) toggleSound(reel);
      else setClean(!frame.classList.contains("clean"));
    }
  });

  if (overlay.requestFullscreen) {
    fsBtn.hidden = false;
    fsBtn.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else overlay.requestFullscreen().catch(() => {});
    });
    document.addEventListener("fullscreenchange", () => {
      fsBtn.textContent = document.fullscreenElement ? "Exit full screen" : "⛶ Full screen";
    });
  }
  overlay.addEventListener("keydown", e => {
    if (e.key === "h" || e.key === "H") setClean(!frame.classList.contains("clean"));
    if ((e.key === "f" || e.key === "F") && !fsBtn.hidden) fsBtn.click();
  });
  document.querySelectorAll("[data-open-reels]").forEach(b => b.addEventListener("click", open));

  build();
  showSound();
  if (isPhone.matches) open();
})();
