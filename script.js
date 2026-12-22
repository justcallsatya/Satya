document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelectorAll(".screen");
  const nextButtons = document.querySelectorAll("[data-next]");
  const ambientLayer = document.getElementById("ambient-layer");
  const celebrationLayer = document.getElementById("celebration-layer");

  const music = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  let musicStarted = false;
  let musicAvailable = true;

  if (music) {
    music.volume = 0.28;
    music.addEventListener("error", () => {
      musicAvailable = false;
      musicIcon.textContent = "🔇";
    });
  }

  function tryStartMusic() {
    if (!music || !musicAvailable || musicStarted) return;
    music
      .play()
      .then(() => {
        musicStarted = true;
        musicIcon.textContent = "🔊";
      })
      .catch(() => {
        // Missing file or browser restriction — handled gracefully
        musicIcon.textContent = "🔇";
      });
  }

  musicToggle.addEventListener("click", () => {
    if (!music || !musicAvailable) return;
    if (music.paused) {
      music
        .play()
        .then(() => {
          musicStarted = true;
          musicIcon.textContent = "🔊";
        })
        .catch(() => {
          musicIcon.textContent = "🔇";
        });
    } else {
      music.pause();
      musicIcon.textContent = "🔇";
    }
  });

  // Page Transition Helper
  function showScreen(targetId) {
    screens.forEach((screen) => {
      if (screen.id === targetId) {
        screen.classList.add("active");
      } else {
        screen.classList.remove("active");
      }
    });
  }

  // Handle NEXT buttons
  nextButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tryStartMusic();
      const targetId = btn.getAttribute("data-next");
      if (targetId) showScreen(targetId);
    });
  });

  // Ambient Floating Hearts / 🥹 Emojis
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function spawnAmbientItem() {
    if (prefersReducedMotion) return;
    const activeScreen = document.querySelector(".screen.active");
    const mode = activeScreen?.dataset.float || "heart";
    const pool =
      mode === "tears"
        ? ["🥹", "💗", "🥺", "💕"]
        : ["❤️", "💗", "💓", "💕", "💖"];

    const el = document.createElement("span");
    el.className = "floating-item";
    el.textContent = pool[Math.floor(Math.random() * pool.length)];
    el.style.left = `${Math.random() * 94 + 3}%`;
    el.style.fontSize = `${Math.random() * 14 + 14}px`;
    el.style.animationDuration = `${Math.random() * 3 + 5}s`;

    ambientLayer.appendChild(el);
    setTimeout(() => el.remove(), 8200);
  }

  if (!prefersReducedMotion) {
    setInterval(spawnAmbientItem, 900);
  }

  // =========================================================
  // PAGE 7: NO & YES BUTTON INTERACTIONS
  // =========================================================
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const resetNoBtn = document.getElementById("reset-no-btn");
  const noFeedback = document.getElementById("no-feedback");

  let noClickCount = 0;
  const maxNoClicks = 5;
  const noMessages = [
    "Are you sure? 🥺",
    "Please think again... 💗",
    "I'm really sorry, Shubhashree! 🥹",
    "One more chance? ❤️",
    "Please give onemore chance Please say yes 🥺🥹."
  ];

  noBtn.addEventListener("click", () => {
    tryStartMusic();
    noClickCount += 1;

    const scale = Math.max(0.42, 1 - noClickCount * 0.14);
    noBtn.style.setProperty("--no-scale", scale.toString());
    noBtn.style.transform = `scale(${scale})`;

    noBtn.classList.remove("playful-shake");
    void noBtn.offsetWidth;
    noBtn.classList.add("playful-shake");

    noFeedback.textContent =
      noMessages[Math.min(noClickCount - 1, noMessages.length - 1)];

    if (noClickCount >= maxNoClicks) {
      setTimeout(() => {
        noBtn.classList.add("hidden");
        resetNoBtn.classList.remove("hidden");
      }, 320);
    }
  });

  resetNoBtn.addEventListener("click", () => {
    noClickCount = 0;
    noBtn.style.setProperty("--no-scale", "1");
    noBtn.style.transform = "scale(1)";
    noBtn.classList.remove("hidden");
    resetNoBtn.classList.add("hidden");
    noFeedback.textContent = "";
  });

  // 3-Second Balloon & Heart Celebration on YES
  let celebrationRunning = false;

  yesBtn.addEventListener("click", () => {
    tryStartMusic();
    if (celebrationRunning) return;
    celebrationRunning = true;

    const colors = ["#ff6b9d", "#ff4d6d", "#ffd166", "#c792ea", "#6bcb77", "#4d96ff"];

    if (!prefersReducedMotion) {
      // Launch balloons
      for (let i = 0; i < 16; i++) {
        const balloon = document.createElement("div");
        balloon.className = "balloon";
        balloon.style.left = `${Math.random() * 92 + 4}%`;
        balloon.style.backgroundColor = colors[i % colors.length];
        balloon.style.animationDuration = `${2.2 + Math.random() * 0.9}s`;
        balloon.style.animationDelay = `${Math.random() * 0.6}s`;
        celebrationLayer.appendChild(balloon);
      }

      // Launch hearts
      for (let i = 0; i < 20; i++) {
        const heart = document.createElement("span");
        heart.className = "floating-item";
        heart.textContent = i % 2 === 0 ? "❤️" : "💖";
        heart.style.left = `${Math.random() * 94 + 3}%`;
        heart.style.fontSize = `${Math.random() * 16 + 18}px`;
        heart.style.animationDuration = `${1.8 + Math.random() * 1.1}s`;
        heart.style.animationDelay = `${Math.random() * 0.5}s`;
        celebrationLayer.appendChild(heart);
      }
    }

    // Transition smoothly to Instagram screen after exactly 3 seconds
    setTimeout(() => {
      celebrationLayer.innerHTML = "";
      showScreen("page-instagram");
      celebrationRunning = false;
    }, 3000);
  });

  // =========================================================
  // FINAL PAGE: INSTAGRAM CONFIRMATION
  // =========================================================
  const instaTriggers = document.querySelectorAll(".js-insta-trigger");
  instaTriggers.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const confirmed = window.confirm("I am really sorry I don't want to hurt you 🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥰🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺");
      if (confirmed) {
        window.open(link.href, "_blank", "noopener,noreferrer");
      }
    });
  });
});
