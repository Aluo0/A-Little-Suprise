/* demo-napis — interaksi kecil, tanpa framework. */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  const main = document.getElementById("main");

  /* ------------------------------------------------------------------
     Loading screen — sekitar 4 detik, lalu pelan-pelan menghilang.
     ------------------------------------------------------------------ */
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loader-bar");
  const percent = document.getElementById("loader-percent");
  const stages = Array.from(document.querySelectorAll(".loader__stage"));

  let stageIndex = 0;

  function setStage(index) {
    if (index === stageIndex) return;
    stageIndex = index;

    stages.forEach((stage, i) => {
      stage.classList.toggle("is-active", i === index);
      stage.setAttribute("aria-hidden", String(i !== index));
    });
  }

  const unlockScreen = document.getElementById("unlock-screen");
  const unlockButton = document.getElementById("unlock-button");
  const bgm = document.getElementById("bgm");

  function showUnlockScreen() {
    if (main) main.inert = true;
    document.documentElement.classList.add("is-locked");
    body.classList.add("is-locked");
    if (unlockScreen) unlockScreen.hidden = false;
  }

  function finishLoading() {
    document.documentElement.classList.remove("is-loading");

    if (!loader) {
      showUnlockScreen();
      return;
    }

    loader.classList.add("is-done");
    loader.setAttribute("aria-hidden", "true");

    window.setTimeout(() => {
      loader.hidden = true;
      showUnlockScreen();
    }, 850);
  }

  if (loader && bar && percent) {
    const duration = 4000;
    const startedAt = performance.now();

    if (main) main.inert = true;
    stages.forEach((stage, i) => stage.setAttribute("aria-hidden", String(i !== 0)));

    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const rounded = Math.round(progress * 100);

      bar.style.transform = `scaleX(${progress})`;
      percent.textContent = String(rounded);

      if (progress < 0.28) setStage(0);
      else if (progress < 0.56) setStage(1);
      else if (progress < 0.82) setStage(2);
      else setStage(3);

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(finishLoading, 220);
      }
    };

    window.requestAnimationFrame(tick);
  } else {
    finishLoading();
  }

  /* ------------------------------------------------------------------
     Unlock — tap gembok untuk masuk; BGM mulai dari interaksi pengguna.
     ------------------------------------------------------------------ */
  let isUnlocking = false;

  if (unlockButton && unlockScreen) {
    unlockButton.addEventListener("click", () => {
      if (isUnlocking) return;
      isUnlocking = true;

      // Browser mengizinkan playback karena ini berjalan langsung dari tap.
      if (bgm) {
        bgm.volume = 0.32;
        const playback = bgm.play();
        if (playback && typeof playback.catch === "function") playback.catch(() => {});
      }

      unlockButton.classList.add("is-opening");
      unlockButton.disabled = true;
      unlockScreen.classList.add("is-unlocking");

      window.setTimeout(() => {
        unlockScreen.hidden = true;
        document.documentElement.classList.remove("is-locked");
        body.classList.remove("is-locked");
        body.classList.add("is-ready");
        if (main) main.inert = false;
      }, prefersReducedMotion ? 80 : 760);
    });
  }

  /* ------------------------------------------------------------------
     Buka surat — animasi amplop, tampilkan section surat, lalu fokus.
     ------------------------------------------------------------------ */
  const openButton = document.getElementById("open-letter");
  const hero = document.getElementById("hero");
  const letter = document.getElementById("letter");
  const letterTitle = document.getElementById("letter-title");
  let isOpening = false;

  if (openButton && hero && letter) {
    openButton.addEventListener("click", () => {
      if (isOpening) return;
      isOpening = true;

      openButton.classList.add("is-opening");
      openButton.setAttribute("aria-expanded", "true");
      hero.classList.add("is-opened");

      window.setTimeout(() => {
        letter.hidden = false;
        openButton.hidden = true; // sembunyikan dulu agar tinggi hero tidak menggeser target scroll
        void letter.offsetWidth; // paksa reflow supaya animasi masuk dijalankan
        letter.classList.add("is-visible");

        const top = letter.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, top - 8),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });

        letterTitle?.focus({ preventScroll: true });
      }, 560);
    });
  }

  /* ------------------------------------------------------------------
     Reveal saat scroll — hanya kalau browser mendukung & motion aman.
     ------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
  } else {
    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          instance.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------
     Jawaban di bagian penutup. Dua-duanya tetap bisa diklik.
     ------------------------------------------------------------------ */
  const answerNodes = new Map(
    Array.from(document.querySelectorAll("[data-answer-text]")).map((node) => [
      node.dataset.answerText,
      node,
    ])
  );

  function showAnswer(key) {
    answerNodes.forEach((node, nodeKey) => {
      node.hidden = nodeKey !== key;
    });
  }

  function celebrate() {
    if (prefersReducedMotion || typeof window.confetti !== "function") return;

    const colors = ["#f8c8d4", "#fff5e1", "#d4a5a5", "#e8b4a0", "#8e4f5a"];
    const shared = {
      colors,
      disableForReducedMotion: true,
      gravity: 0.9,
      scalar: 0.9,
      ticks: 220,
      zIndex: 120,
    };

    window.confetti({
      ...shared,
      particleCount: 80,
      spread: 65,
      angle: 60,
      startVelocity: 36,
      origin: { x: 0.16, y: 0.72 },
    });

    window.confetti({
      ...shared,
      particleCount: 80,
      spread: 65,
      angle: 120,
      startVelocity: 36,
      origin: { x: 0.84, y: 0.72 },
    });

    window.setTimeout(() => {
      window.confetti({
        ...shared,
        particleCount: 45,
        spread: 100,
        startVelocity: 28,
        origin: { x: 0.5, y: 0.58 },
      });
    }, 180);
  }

  document.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.answer;
      if (!key) return;

      showAnswer(key);
      if (key === "yes") celebrate();
    });
  });
})();
