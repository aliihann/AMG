// Функция для оценки надежности пароля
function checkPasswordStrength(password) {
    // Никакого пароля - нет силы
    if (!password) {
        return {
            score: 0,
            text: 'Введите пароль'
        };
    }

    let score = 0;
    let feedback = '';

    // Проверка длины пароля
    if (password.length >= 8) {
        score += 1;
    }
    if (password.length >= 12) {
        score += 1;
    }

    // Проверка наличия разных типов символов
    if (/[a-z]/.test(password)) {
        score += 1;
    }
    if (/[A-Z]/.test(password)) {
        score += 1;
    }
    if (/[0-9]/.test(password)) {
        score += 1;
    }
    if (/[^a-zA-Z0-9]/.test(password)) {
        score += 1;
    }

    // Оценка сложности по количеству баллов
    if (score <= 2) {
        feedback = 'Слабый пароль';
        strengthClass = 'weak';
    } else if (score <= 4) {
        feedback = 'Средний пароль';
        strengthClass = 'medium';
    } else if (score <= 5) {
        feedback = 'Хороший пароль';
        strengthClass = 'strong';
    } else {
        feedback = 'Отличный пароль';
        strengthClass = 'very-strong';
    }

    return {
        score: Math.min(score, 4), // Максимум 4 сегмента
        text: feedback,
        strengthClass: strengthClass
    };
}

// Обновление индикатора надежности пароля
function updatePasswordStrength(password) {
    const strengthResult = checkPasswordStrength(password);
    const strengthMeter = document.querySelector('.strength-meter');
    const strengthText = document.querySelector('.strength-text');
    const segments = strengthMeter.querySelectorAll('.strength-segment');

    // Сбросить все классы у текста и сегментов
    strengthText.className = 'strength-text';
    segments.forEach(segment => {
        segment.className = 'strength-segment';
    });

    if (password) {
        // Добавить класс к тексту
        strengthText.classList.add(strengthResult.strengthClass);

        // Установить текст обратной связи
        strengthText.textContent = strengthResult.text;

        // Анимировать сегменты
        segments.forEach((segment, index) => {
            if (index < strengthResult.score) {
                segment.classList.add(strengthResult.strengthClass);
                // Добавить анимацию
                segment.style.transform = 'scaleY(1.2)';
                setTimeout(() => {
                    segment.style.transform = 'scaleY(1)';
                }, 200);
            }
        });
    } else {
        // Сбросить текст
        strengthText.textContent = 'Надежность пароля';
    }
}

// Инициализация индикатора надежности пароля
document.addEventListener('DOMContentLoaded', function () {
    const passwordInput = document.getElementById('password');

    if (passwordInput) {
        passwordInput.addEventListener('input', function () {
            updatePasswordStrength(this.value);
        });

        // Проверить пароль при загрузке страницы (если поле уже заполнено)
        updatePasswordStrength(passwordInput.value);
    }
});