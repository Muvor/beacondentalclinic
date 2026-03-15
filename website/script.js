// Basic carousel functionality
const carousel = document.querySelector('.carousel-inner');
const items = document.querySelectorAll('.carousel-item');
const prev = document.querySelector('.carousel-control.prev');
const next = document.querySelector('.carousel-control.next');
let index = 0;

function showSlide(i) {
    if (i < 0) index = items.length - 1;
    else if (i >= items.length) index = 0;
    else index = i;
    carousel.style.transform = `translateX(-${index * 100}%)`;
}

prev.addEventListener('click', () => showSlide(index - 1));
next.addEventListener('click', () => showSlide(index + 1));

// auto slide every 5 seconds
setInterval(() => showSlide(index + 1), 5000);
