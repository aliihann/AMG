// Анимации и интерактивность для сайта Mercedes Premium

document.addEventListener('DOMContentLoaded', function () {
    // Инициализация анимированных счетчиков
    initCounters();

    // Добавление эффектов при скролле для элементов
    initScrollEffects();

    // Инициализация слайдера отзывов
    initTestimonialsSlider();

    // Анимация появления изображений
    initImageAnimations();

    // Параллакс-эффект при движении мыши
    initParallaxEffect();
});

// Анимированные счетчики статистики
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    // Проверяем, есть ли счетчики на странице
    if (!counters.length) return;

    // Функция для анимации счетчика от 0 до конечного значения
    function animateCounter(counter, endValue) {
        let startValue = 0;
        let duration = 2000; // 2 секунды
        let startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            let progress = timestamp - startTime;
            let percentage = Math.min(progress / duration, 1);

            // Используем функцию easeOutQuart для более плавного завершения анимации
            let easing = 1 - Math.pow(1 - percentage, 4);
            let currentValue = Math.floor(easing * endValue);

            counter.textContent = currentValue;

            if (percentage < 1) {
                window.requestAnimationFrame(step);
            } else {
                counter.textContent = endValue;
            }
        }

        window.requestAnimationFrame(step);
    }

    // Проверка видимости элемента в области просмотра
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= window.innerHeight &&
            rect.bottom >= 0
        );
    }

    // Запуск анимации при скролле
    function checkCounters() {
        counters.forEach(counter => {
            if (isElementInViewport(counter) && !counter.classList.contains('animated')) {
                const endValue = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, endValue);
                counter.classList.add('animated');
            }
        });
    }

    // Проверяем при загрузке и при скролле
    checkCounters();
    window.addEventListener('scroll', checkCounters);
}

// Эффекты появления при скролле
function initScrollEffects() {
    const elementsToAnimate = document.querySelectorAll('.feature-card, .advantage-item, .hero-title, .hero-description, .hero-cta, .section-title, .section-subtitle, .stat-item');

    // Проверка видимости элемента в области просмотра
    function isElementInViewport(el, offset = 100) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= window.innerHeight - offset &&
            rect.bottom >= 0
        );
    }

    // Добавляем класс для анимации при скролле
    function checkElements() {
        elementsToAnimate.forEach(element => {
            if (isElementInViewport(element) && !element.classList.contains('animated')) {
                element.classList.add('animated');
                element.style.opacity = 1;
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Устанавливаем начальное состояние для анимации
    elementsToAnimate.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Проверяем при загрузке и при скролле
    checkElements();
    window.addEventListener('scroll', checkElements);
}

// Слайдер отзывов
function initTestimonialsSlider() {
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');

    if (!testimonialSlides.length || !testimonialDots.length) return;

    let currentSlide = 0;
    let slideInterval;

    // Показать слайд по индексу
    function showSlide(index) {
        // Скрываем все слайды
        testimonialSlides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.display = 'none';
        });

        // Убираем активный класс у всех точек
        testimonialDots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Показываем нужный слайд и отмечаем соответствующую точку
        testimonialSlides[index].classList.add('active');
        testimonialSlides[index].style.display = 'block';
        testimonialDots[index].classList.add('active');

        currentSlide = index;
    }

    // Автоматическое переключение слайдов
    function startSlideInterval() {
        slideInterval = setInterval(() => {
            let nextSlide = (currentSlide + 1) % testimonialSlides.length;
            showSlide(nextSlide);
        }, 5000); // переключение каждые 5 секунд
    }

    // Добавляем обработчики событий для точек
    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            showSlide(index);
            startSlideInterval();
        });
    });

    // Показываем первый слайд и запускаем автоматическое переключение
    showSlide(0);
    startSlideInterval();
}

// Анимация появления изображений при наведении
function initImageAnimations() {
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const overlay = card.querySelector('.feature-card-overlay');
            const text = card.querySelector('.feature-card-text');

            if (overlay) {
                overlay.style.height = '100%';
            }

            if (text) {
                text.style.opacity = 1;
                text.style.transform = 'translateY(0)';
            }
        });

        card.addEventListener('mouseleave', () => {
            const overlay = card.querySelector('.feature-card-overlay');
            const text = card.querySelector('.feature-card-text');

            if (overlay) {
                overlay.style.height = 'auto';
            }

            if (text) {
                text.style.opacity = 0;
                text.style.transform = 'translateY(20px)';
            }
        });
    });
}

// Эффект параллакса при движении мыши
function initParallaxEffect() {
    const parallaxSections = document.querySelectorAll('.parallax-section');

    if (!parallaxSections.length) return;

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        parallaxSections.forEach(section => {
            const rect = section.getBoundingClientRect();

            // Проверяем, находится ли секция в области видимости
            if (
                rect.bottom >= 0 &&
                rect.top <= window.innerHeight
            ) {
                const parallaxContent = section.querySelector('.parallax-content');

                if (parallaxContent) {
                    // Создаем эффект движения в противоположном направлении от курсора
                    const moveX = (mouseX - 0.5) * 20;
                    const moveY = (mouseY - 0.5) * 20;

                    parallaxContent.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
                }
            }
        });
    });
}