const targetDate = new Date("2027-04-08T12:00:00");

function updateCountdown() {
  const now = new Date();
  const remaining = Math.max(0, targetDate - now);
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining / 3600000) % 24);
  const minutes = Math.floor((remaining / 60000) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(3, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
  observer.observe(element);
});

document.querySelector(".hero-content").classList.add("visible");

const soundToggle = document.querySelector(".sound-toggle");
soundToggle.addEventListener("click", () => {
  soundToggle.classList.toggle("paused");
  const isPaused = soundToggle.classList.contains("paused");
  soundToggle.querySelector(".sound-label").textContent = isPaused ? "Off" : "Music";
  soundToggle.setAttribute("aria-pressed", String(isPaused));
});
