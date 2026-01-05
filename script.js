class Slider {
  constructor() {
    this.currentIndex = 0;
    this.slides = document.querySelectorAll(".slide");
    this.track = document.getElementById("sliderTrack");
    this.prevBtn = document.getElementById("prevBtn");
    this.nextBtn = document.getElementById("nextBtn");
    this.pagination = document.getElementById("pagination");

    this.init();
  }

  init() {
    this.createPagination();
    this.bindEvents();
    this.updateSlider();
  }

  createPagination() {
    this.slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.className = "pagination-dot";
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", () => this.goToSlide(index));
      this.pagination.appendChild(dot);
    });
  }

  bindEvents() {
    this.prevBtn.addEventListener("click", () => this.prevSlide());
    this.nextBtn.addEventListener("click", () => this.nextSlide());

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") this.prevSlide();
      if (e.key === "ArrowRight") this.nextSlide();
    });

    let startX = 0;
    let endX = 0;

    this.track.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });

    this.track.addEventListener("touchend", (e) => {
      endX = e.changedTouches[0].clientX;
      this.handleSwipe();
    });
  }

  handleSwipe() {
    const diff = startX - endX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
    }
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateSlider();
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.updateSlider();
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.updateSlider();
  }

  updateSlider() {
    const translateX = -this.currentIndex * 100;
    this.track.style.transform = `translateX(${translateX}%)`;

    const dots = this.pagination.querySelectorAll(".pagination-dot");
    dots.forEach((dot, index) => {
      if (index === this.currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  startAutoPlay() {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new Slider();
});
