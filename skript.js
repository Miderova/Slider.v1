const images = [
    "img/slider1.png",
    "img/slider2.png",
    "img/slider3.png",
    "img/slider4.png",
    "img/slider5.png",
    "img/slider6.png",
    "img/slider7.png",
];

const slider = document.querySelector("[data-slider]");
const prevBtn = document.querySelector("[data-btn-prev]");
const nextBtn = document.querySelector("[data-btn-next]");

let currentIndex = 0;

const setupSlides = () => {
    images.forEach((imageUrl, index) => {
        const img = document.createElement("img");
        img.classList.add('image')
        img.src = imageUrl;
        img.dataset.index = index;
        img.alt = `slide ${index + 1}`

        slider.appendChild(img);
    })
    const firstClone = slider.firstElementChild.cloneNode(true);
    const lastClone = slider.lastElementChild.cloneNode(true);

    slider.appendChild(firstClone);
    slider.insertBefore(lastClone, slider.firstChild);
}

const initSlider = () => {
    const slideWidth = slider.firstElementChild.offsetWidth;
    slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;
}

const goToPrevSlide = () => {
    const slideWidth = slider.firstElementChild.offsetWidth;
    slider.style.transition = `none`;

    currentIndex--;
    slider.style.transition = `translate 0.5s ease-in-out`
    slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;

    slider.addEventListener(
        "transitionend",
        () => {
            if (currentIndex < 0 ) {
                currentIndex = images.length - 1;
                slider.style.transition = "none";
                slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;
            }
        },
        { once: true }
    )
}

const goToNextSlide = () => {
    const slideWidth = slider.firstElementChild.offsetWidth;

    currentIndex++;
    slider.style.transition = `translate 0.5s ease-in-out`
    slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;

    if (currentIndex >= images.length) {
        nextBtn.disabled = true;
    }

    slider.addEventListener(
        "transitionend",
        () => {
            if (currentIndex >= images.length) {
                currentIndex = 0;
                slider.style.transition = "none";
                slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;
                nextBtn.disabled = false;
            }
        },
        { once: true }
    )
}

nextBtn.addEventListener("click", goToNextSlide);

prevBtn.addEventListener("click", goToPrevSlide);

setupSlides();
initSlider();

window.addEventListener("resize", initSlider)