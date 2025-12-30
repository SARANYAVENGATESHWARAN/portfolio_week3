/* TYPING EFFECT */
const text = "Hi, I'm Saranya Vengateshwaran";
let index = 0;

function typeText() {
  if (index < text.length) {
    document.querySelector(".typing").textContent += text.charAt(index);
    index++;
    setTimeout(typeText, 90);
  }
}
typeText();

/* SMOOTH SCROLL */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* SKILL ANIMATION */
const skillsSection = document.getElementById("skills");
const bars = document.querySelectorAll(".bar div");

window.addEventListener("scroll", () => {
  const sectionTop = skillsSection.getBoundingClientRect().top;
  if (sectionTop < window.innerHeight - 120) {
    bars.forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
  }
});

/* PROJECT CLICK */
document.querySelectorAll(".project").forEach(item => {
  item.addEventListener("click", () => {
    alert("Project details will be added soon!");
  });
});

/* BUTTON ACTIONS */
document.querySelector(".primary").addEventListener("click", () => {
  document.getElementById("projects")
    .scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".outline").addEventListener("click", () => {
  alert("Resume download will be available soon!");
});

/* LOCAL STORAGE */
let visits = localStorage.getItem("visits") || 0;
localStorage.setItem("visits", ++visits);
console.log("Portfolio Visits:", visits);
