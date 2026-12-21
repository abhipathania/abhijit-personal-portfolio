// Update the copyright year automatically.
document.getElementById("current-year").textContent = new Date().getFullYear();

// Rotate a few words in the hero heading.
const changingWord = document.getElementById("changing-word");
const words = ["technology", "web development", "AI & machine learning", "creative ideas"];
let wordIndex = 0;
if (changingWord) {
  window.setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;
    changingWord.style.opacity = "0";
    window.setTimeout(() => {
      changingWord.textContent = words[wordIndex];
      changingWord.style.opacity = "1";
    }, 220);
  }, 2400);
  changingWord.style.transition = "opacity .22s ease";
}

// Reveal sections gently as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Show a back-to-top control after scrolling.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 450);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Close the mobile navigation after a link is selected.
document.querySelectorAll("#portfolioNav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("portfolioNav");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
