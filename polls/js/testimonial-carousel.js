document.querySelectorAll(".testimonial-carousel").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll(".testimonial-slide"));
    const count = carousel.querySelector(".testimonial-count");
    let activeSlide = 0;

    function showSlide(nextSlide) {
        slides[activeSlide].hidden = true;
        activeSlide = (nextSlide + slides.length) % slides.length;
        slides[activeSlide].hidden = false;
        count.textContent = `${activeSlide + 1} / ${slides.length}`;
    }

    carousel.querySelector(".testimonial-previous").addEventListener("click", () => {
        showSlide(activeSlide - 1);
    });

    carousel.querySelector(".testimonial-next").addEventListener("click", () => {
        showSlide(activeSlide + 1);
    });

    setInterval(() => {
        showSlide(activeSlide + 1);
    }, 5000);
});