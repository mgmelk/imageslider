const nextEl = document.querySelector(".slider-control.next");
const prevEl = document.querySelector(".slider-control.prev");
const images = document.querySelectorAll(".image-container img");
let currentImage = 0;

// Initialize: show only the first image
images.forEach((img, idx) => {
  img.classList.toggle("active", idx === 0);
});

nextEl.addEventListener("click", () => {
  images[currentImage].classList.remove("active");
  currentImage = (currentImage + 1) % images.length;
  images[currentImage].classList.add("active");
});

prevEl.addEventListener("click", () => {
  images[currentImage].classList.remove("active");
  currentImage = (currentImage - 1 + images.length) % images.length;
  images[currentImage].classList.add("active");
});
