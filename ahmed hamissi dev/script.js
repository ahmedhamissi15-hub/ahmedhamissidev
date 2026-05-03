const typingTarget = document.getElementById("typing-text");
const typingWords = ["Building.", "Breaking.", "Securing."];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const currentWord = typingWords[wordIndex];
  typingTarget.textContent = currentWord.slice(0, charIndex);

  if (!deleting && charIndex < currentWord.length) {
    charIndex += 1;
  } else if (deleting && charIndex > 0) {
    charIndex -= 1;
  } else if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    setTimeout(typeLoop, 950);
    return;
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
  }

  const speed = deleting ? 60 : 120;
  setTimeout(typeLoop, speed);
}
typeLoop();

const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);
revealEls.forEach((el) => observer.observe(el));

const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("ah_theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "Light Mode";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("ah_theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const closeModalBtn = document.getElementById("close-modal");

const projectData = {
  portfolio: {
    title: "Modern Portfolio Site",
    description:
      "A fast, animated portfolio website focused on clean design, responsive layout, and strong personal branding for developer visibility."
  },
  "hacker-ui": {
    title: "Hacking Simulation UI",
    description:
      "A cyber-themed interface that simulates terminal workflows, scanner logs, and command interaction for educational demos and content creation."
  },
  "web-app": {
    title: "Secure Web App Prototype",
    description:
      "A vanilla JavaScript prototype with structured form validation, secure coding basics, and lightweight UX patterns for practical web projects."
  }
};

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.project;
    modalTitle.textContent = projectData[key].title;
    modalDescription.textContent = projectData[key].description;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

const commands = {
  help: "Available commands: help, about, skills, contact, clear, hack",
  about: "Ahmed Hamissi, 18, junior developer exploring software and ethical hacking.",
  skills: "Python (advanced), Bash (intermediate), HTML/CSS/JavaScript (intermediate).",
  contact: "Email: Hamissiahmed79@gmail.com | Phone: +213782796445",
  clear: "__CLEAR__",
  hack: "__HACK__"
};

function appendTerminalLine(text, className = "") {
  const line = document.createElement("p");
  line.textContent = text;
  if (className) line.classList.add(className);
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalInput.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const raw = terminalInput.value.trim();
  if (!raw) return;

  appendTerminalLine(`ahmed@portfolio:~$ ${raw}`, "green");
  const key = raw.toLowerCase();
  const response = commands[key] || "Command not found. Type help.";

  if (response === "__CLEAR__") {
    terminalOutput.innerHTML = "";
  } else if (response === "__HACK__") {
    appendTerminalLine("Easter egg activated: access simulation mode.", "green");
    triggerHackEffect();
  } else {
    appendTerminalLine(response);
  }

  terminalInput.value = "";
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = original;
      }, 1200);
    } catch {
      btn.textContent = "Failed";
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 1200);
    }
  });
});

const cursorGlow = document.createElement("div");
cursorGlow.className = "cursor-glow";
document.body.appendChild(cursorGlow);
window.addEventListener("pointermove", (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

function triggerHackEffect() {
  document.body.classList.add("hack-pulse");
  setTimeout(() => document.body.classList.remove("hack-pulse"), 1200);
}

// Lightweight matrix rain background.
const canvas = document.getElementById("matrix-canvas");
const ctx = canvas.getContext("2d");
let width;
let height;
let cols;
let drops;
const chars = "01<>[]{}$#*+";

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  cols = Math.floor(width / 18);
  drops = Array(cols).fill(1);
}

function drawMatrix() {
  ctx.fillStyle = document.body.classList.contains("dark")
    ? "rgba(7, 11, 9, 0.08)"
    : "rgba(247, 249, 248, 0.12)";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#00ff88";
  ctx.font = "14px JetBrains Mono";

  for (let i = 0; i < drops.length; i += 1) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * 18, drops[i] * 18);
    if (drops[i] * 18 > height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i] += 0.45;
  }
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
setInterval(drawMatrix, 56);

// Optional typing sound on command entry.
function playKeySound() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.type = "square";
  osc.frequency.setValueAtTime(230, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.04);
}

terminalInput.addEventListener("input", () => {
  if (document.hidden) return;
  playKeySound();
});
