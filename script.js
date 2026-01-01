const tapScreen = document.getElementById("tapScreen");
const container = document.querySelector(".container");
const music = document.getElementById("bgMusic");
const reveals = document.querySelectorAll(".reveal, .editable-letter");
const slides = document.querySelectorAll(".slide");
const photoBox = document.querySelector(".photo-container");

let currentSlide = 0;

// Start experience
tapScreen.addEventListener("click", () => {
  tapScreen.style.display = "none";
  container.classList.remove("hidden");
  music.play();

  setTimeout(() => {
    photoBox.classList.add("show");
    startSlideshow();
  }, 500);

  revealText();
});

// Reveal text
function revealText() {
  reveals.forEach((el, i) => {
    setTimeout(() => { el.classList.add("show"); }, i * 900);
  });
}

// Slideshow
function startSlideshow() {
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }, 3000);
}

// Heart fireworks
document.addEventListener("click", (e) => {
  const heart = document.createElement("div");
  heart.className = "firework";
  heart.textContent = "💖";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
});

// Open letter page
function openLetter() {
  window.location.href = "letter.html";
}

