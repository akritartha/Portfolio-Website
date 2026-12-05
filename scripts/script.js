function toggleMode(){
    if(document.getElementById("toggle").textContent=="☀"){
        document.getElementById("toggle").textContent="⏾";
        document.documentElement.setAttribute("data-theme","light");
    }
    else{
        document.getElementById("toggle").textContent="☀";
        document.documentElement.removeAttribute("data-theme","light");
    }
}

// ========================================
// SCROLL INDICATOR SYSTEM
// Switch between different designs easily
// ========================================

const ScrollIndicators = {
  init() {
    this.rail = document.querySelector(".scroll-rail");
    this.indicator = document.getElementById("scrollIndicator");

    if (!this.rail || !this.indicator) return;

    // Detect which type is active
    this.detectType();
    this.setupIndicator();
    this.updateScroll();

    // Listen for scroll
    window.addEventListener("scroll", () => this.updateScroll(), { passive: true });
    window.addEventListener("resize", () => this.updateScroll());
  },

  detectType() {
    const classes = this.indicator.className.split(" ");
    this.type = classes.find(c => c !== "scroll-indicator") || "rocket";
  },

  setupIndicator() {
    // Clear existing content
    this.indicator.innerHTML = "";

    // Setup based on type
    switch (this.type) {
      case "rocket":
        this.setupRocket();
        break;
      case "orb":
        this.setupOrb();
        break;
      case "ninja":
        this.setupNinja();
        break;
      case "brackets":
        this.setupBrackets();
        break;
      case "arcade":
        this.setupArcade();
        break;
      case "equalizer":
        this.setupEqualizer();
        break;
      case "shapes":
        this.setupShapes();
        break;
      case "pokeball":
        this.setupPokeball();
        break;
      case "circle-progress":
        this.setupCircleProgress();
        break;
      case "neon-trail":
        this.setupNeonTrail();
        break;
    }
  },

  setupRocket() {
    this.indicator.innerHTML = `
      <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Rocket body -->
        <path d="M30 5 L35 25 L35 45 L30 50 L25 45 L25 25 Z" fill="currentColor"/>
        <!-- Nose cone -->
        <path d="M30 5 L35 15 L30 10 L25 15 Z" fill="currentColor" opacity="0.8"/>
        <!-- Window -->
        <circle cx="30" cy="25" r="4" fill="var(--color-bg)" stroke="currentColor" stroke-width="1"/>
        <!-- Fins -->
        <path d="M25 35 L20 45 L25 42 Z" fill="currentColor" opacity="0.7"/>
        <path d="M35 35 L40 45 L35 42 Z" fill="currentColor" opacity="0.7"/>
        <!-- Flame -->
        <g class="flame">
          <path d="M27 50 L25 60 L27 70 L30 65 L33 70 L35 60 L33 50 Z"
                fill="#ff6b35" opacity="0.9"/>
          <path d="M28 55 L27 62 L30 60 L33 62 L32 55 Z"
                fill="#ffd93d" opacity="0.8"/>
        </g>
      </svg>
    `;
  },

  setupOrb() {
    const orbHTML = '<div class="core"></div>';
    // Add particle elements
    let particles = '';
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const tx = Math.cos(angle) * 30;
      const ty = Math.sin(angle) * 30;
      particles += `<div class="particle" style="--tx: ${tx}px; --ty: ${ty}px; animation-delay: ${i * 0.2}s;"></div>`;
    }
    this.indicator.innerHTML = orbHTML + particles;
  },

  setupNinja() {
    this.indicator.innerHTML = `
      <svg viewBox="0 0 50 50" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <!-- Head -->
        <circle cx="25" cy="12" r="7" fill="currentColor"/>
        <!-- Mask -->
        <rect x="20" y="10" width="10" height="4" fill="var(--color-bg)"/>
        <!-- Eyes -->
        <circle cx="22" cy="11" r="1.5" fill="var(--color-bg)"/>
        <circle cx="28" cy="11" r="1.5" fill="var(--color-bg)"/>
        <!-- Body -->
        <rect x="20" y="19" width="10" height="15" rx="2" fill="currentColor"/>
        <!-- Arms -->
        <rect x="12" y="22" width="8" height="4" rx="2" fill="currentColor" transform="rotate(-30 16 24)"/>
        <rect x="30" y="22" width="8" height="4" rx="2" fill="currentColor" transform="rotate(30 34 24)"/>
        <!-- Legs -->
        <rect x="20" y="34" width="4" height="12" rx="2" fill="currentColor"/>
        <rect x="26" y="34" width="4" height="12" rx="2" fill="currentColor"/>
      </svg>
    `;
  },

  setupBrackets() {
    this.indicator.innerHTML = `
      <span class="bracket">{</span>
      <span class="percentage">0%</span>
      <span class="bracket">}</span>
    `;
  },

  setupArcade() {
    this.indicator.innerHTML = `
      <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
        <!-- Space Invader style -->
        <g fill="currentColor">
          <rect x="15" y="8" width="4" height="4"/>
          <rect x="31" y="8" width="4" height="4"/>
          <rect x="11" y="12" width="4" height="4"/>
          <rect x="15" y="12" width="4" height="4"/>
          <rect x="19" y="12" width="12" height="4"/>
          <rect x="31" y="12" width="4" height="4"/>
          <rect x="35" y="12" width="4" height="4"/>
          <rect x="7" y="16" width="36" height="4"/>
          <rect x="11" y="20" width="4" height="4"/>
          <rect x="15" y="20" width="4" height="8"/>
          <rect x="19" y="20" width="4" height="4"/>
          <rect x="27" y="20" width="4" height="4"/>
          <rect x="31" y="20" width="4" height="8"/>
          <rect x="35" y="20" width="4" height="4"/>
          <rect x="19" y="24" width="4" height="4"/>
          <rect x="27" y="24" width="4" height="4"/>
          <rect x="11" y="28" width="4" height="4"/>
          <rect x="19" y="28" width="4" height="4"/>
          <rect x="27" y="28" width="4" height="4"/>
          <rect x="35" y="28" width="4" height="4"/>
          <rect x="15" y="32" width="4" height="4"/>
          <rect x="31" y="32" width="4" height="4"/>
        </g>
      </svg>
    `;
  },

  setupEqualizer() {
    this.indicator.innerHTML = `
      <div class="bar"></div>
      <div class="bar"></div>
      <div class="bar"></div>
      <div class="bar"></div>
      <div class="bar"></div>
    `;
  },

  setupShapes() {
    this.indicator.innerHTML = '<div class="shape"></div>';
  },

  setupPokeball() {
    this.indicator.innerHTML = `
      <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
        <!-- Top half (red) -->
        <path d="M25 5 A20 20 0 0 1 45 25 L5 25 A20 20 0 0 1 25 5" fill="#ff0000"/>
        <!-- Bottom half (white) -->
        <path d="M25 45 A20 20 0 0 1 5 25 L45 25 A20 20 0 0 1 25 45" fill="#ffffff"/>
        <!-- Middle band (black) -->
        <rect x="5" y="23" width="40" height="4" fill="#000000"/>
        <!-- Center circle (white) -->
        <circle cx="25" cy="25" r="8" fill="#ffffff" stroke="#000000" stroke-width="2"/>
        <!-- Center dot (black) -->
        <circle cx="25" cy="25" r="4" fill="#000000"/>
      </svg>
    `;
  },

  setupCircleProgress() {
    const radius = 24;
    const circumference = 2 * Math.PI * radius;

    this.indicator.innerHTML = `
      <svg viewBox="0 0 60 60">
        <circle class="progress-bg" cx="30" cy="30" r="${radius}"/>
        <circle class="progress-ring" cx="30" cy="30" r="${radius}"
                stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"/>
        <text class="percentage-text" x="30" y="30" transform="rotate(90 30 30)">0%</text>
      </svg>
    `;

    this.progressRing = this.indicator.querySelector(".progress-ring");
    this.progressText = this.indicator.querySelector(".percentage-text");
    this.circumference = circumference;
  },

  setupNeonTrail() {
    this.indicator.innerHTML = `
      <div class="trail"></div>
      <div class="dot"></div>
    `;
  },

  updateScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    const percentage = Math.round(progress * 100);

    // Update position (except for neon-trail which is different)
    if (this.type !== "neon-trail") {
      const travel = this.rail.clientHeight - this.indicator.clientHeight;
      const y = (1 - progress) * travel;
      this.indicator.style.setProperty("--scroll-y", `${y}px`);
    }

    // Type-specific updates
    switch (this.type) {
      case "brackets":
        const percentageEl = this.indicator.querySelector(".percentage");
        if (percentageEl) percentageEl.textContent = `${percentage}%`;
        break;

      case "shapes":
        this.updateShape(progress);
        break;

      case "circle-progress":
        this.updateCircleProgress(progress, percentage);
        break;

      case "neon-trail":
        this.updateNeonTrail(progress);
        break;
    }
  },

  updateShape(progress) {
    const shape = this.indicator.querySelector(".shape");
    if (!shape) return;

    if (progress < 0.33) {
      // Circle
      shape.style.borderRadius = "50%";
      shape.style.transform = "rotate(0deg)";
    } else if (progress < 0.66) {
      // Triangle
      shape.style.borderRadius = "0";
      const rotation = (progress - 0.33) * 360;
      shape.style.transform = `rotate(${rotation}deg)`;
      shape.style.clipPath = "polygon(50% 0%, 0% 100%, 100% 100%)";
    } else {
      // Square
      shape.style.borderRadius = "8px";
      const rotation = (progress - 0.66) * 360;
      shape.style.transform = `rotate(${rotation}deg)`;
      shape.style.clipPath = "none";
    }
  },

  updateCircleProgress(progress, percentage) {
    if (!this.progressRing || !this.progressText) return;

    const offset = this.circumference - progress * this.circumference;
    this.progressRing.style.strokeDashoffset = offset;
    this.progressText.textContent = `${percentage}%`;
  },

  updateNeonTrail(progress) {
    const trail = this.indicator.querySelector(".trail");
    if (!trail) return;

    const height = progress * 100;
    trail.style.setProperty("--trail-height", `${height}%`);
  }
};

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => ScrollIndicators.init());
} else {
  ScrollIndicators.init();
}