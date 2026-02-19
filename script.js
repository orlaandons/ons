document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let index = 0;
    let intervalo;

    if (slides.length === 0) return;

    // Mostrar slide
    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        slides[i].classList.add("active");

        if (dots[i]) {
            dots[i].classList.add("active");
        }
    }

    // Próximo slide
    function nextSlide() {
        index = (index + 1) % slides.length;
        showSlide(index);
    }

    // Slide anterior
    function prevSlide() {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    }

    // Iniciar automático
    function startAutoSlide() {
        intervalo = setInterval(nextSlide, 4000);
    }

    // Reiniciar automático
    function resetAutoSlide() {
        clearInterval(intervalo);
        startAutoSlide();
    }

    // Eventos botões
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            nextSlide();
            resetAutoSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            prevSlide();
            resetAutoSlide();
        });
    }

    // Bolinhas
    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            index = i;
            showSlide(index);
            resetAutoSlide();
        });
    });

    // Inicia
    startAutoSlide();

});
