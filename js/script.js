// Navigasi mobile
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
}

// Animasi elemen ketika masuk ke layar
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Kuis singkat pada halaman Discovery
const quizButtons = document.querySelectorAll(".quiz-options button");
const feedback = document.querySelector(".quiz-feedback");

quizButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!feedback) return;
    const isCorrect = button.dataset.answer === "correct";
    feedback.textContent = isCorrect
      ? "Benar! Mars dikenal sebagai Planet Merah."
      : "Belum tepat. Coba lagi — petunjuknya, planet ini berwarna kemerahan.";
    feedback.className = `quiz-feedback ${isCorrect ? "correct" : "wrong"}`;
  });
});
