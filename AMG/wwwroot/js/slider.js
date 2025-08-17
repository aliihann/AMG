// Hero Slider Functionality
// This script handles the slider on the homepage

// Variables
let currentSlideIndex = 1;
let slideInterval;
const slideDelay = 5000; // 5 seconds between auto slides

// Function to initialize the slider
function initSlider() {
    showSlide(currentSlideIndex);
    startSlideInterval();

    // Add event listeners to stop auto sliding when user interacts with controls
    const sliderControls = document.querySelector('.slider-controls');
    if (sliderControls) {
        sliderControls.addEventListener('mouseenter', stopSlideInterval);
        sliderControls.addEventListener('mouseleave', startSlideInterval);
    }
}

// Function to change slide with relative position
function changeSlide(n) {
    showSlide(currentSlideIndex += n);
}

// Function to set current slide directly
function currentSlide(n) {
    showSlide(currentSlideIndex = n);
}

// Function to show the slide
function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (!slides.length) return;

    // Loop back to first slide if we go past the end
    if (n > slides.length) {
        currentSlideIndex = 1;
    }

    // Loop to last slide if we go before the first
    if (n < 1) {
        currentSlideIndex = slides.length;
    }

    // Hide all slides first
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    // Show the current slide and activate the corresponding dot
    slides[currentSlideIndex - 1].classList.add('active');
    dots[currentSlideIndex - 1].classList.add('active');
}

// Function to start automatic sliding
function startSlideInterval() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, slideDelay);
}

// Function to stop automatic sliding
function stopSlideInterval() {
    clearInterval(slideInterval);
}

// Add fade-in animation effect for slide transition
function addSlideAnimation() {
    const slides = document.querySelectorAll('.slide');

    slides.forEach(slide => {
        slide.addEventListener('transitionend', function () {
            if (this.classList.contains('active')) {
                this.style.opacity = '1';
            } else {
                this.style.opacity = '0';
            }
        });
    });
}

// Initialize the slider on page load
document.addEventListener('DOMContentLoaded', function () {
    const slider = document.getElementById('hero-slider');

    // Only run the slider code if the slider exists on the page
    if (slider) {
        initSlider();
        addSlideAnimation();
    }
});
