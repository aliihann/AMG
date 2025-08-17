// Theme switching functionality
// This script handles the switch between light and dark themes

// Variables to store theme preferences
const THEME_STORAGE_KEY = 'mercedes-premium-theme';
const DARK_THEME = 'dark-theme';
const LIGHT_THEME = 'light-theme';

// Function to load the current theme
function loadTheme() {
    // Try to get the stored theme from localStorage
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    // Check if the user has a preference in localStorage
    if (storedTheme) {
        applyTheme(storedTheme);
        return;
    }

    // If no localStorage preference, check for system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme(DARK_THEME);
    } else {
        applyTheme(LIGHT_THEME);
    }
}

// Function to apply the theme to the body and store it
function applyTheme(theme) {
    document.body.className = theme;

    // Apply appropriate stylesheet
    const themeStyleLink = document.getElementById('theme-style');
    if (theme === DARK_THEME) {
        themeStyleLink.href = 'css/dark.css';
    } else {
        themeStyleLink.href = '';
    }

    // Store the theme preference
    localStorage.setItem(THEME_STORAGE_KEY, theme);
}

// Function to toggle between themes
function toggleTheme() {
    if (document.body.className === LIGHT_THEME) {
        applyTheme(DARK_THEME);
    } else {
        applyTheme(LIGHT_THEME);
    }
}

// Function to toggle mobile menu
function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('active');
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function () {
    // Load the theme
    loadTheme();

    // Initialize theme switch checkbox based on current theme
    const themeCheckbox = document.getElementById('checkbox');
    if (themeCheckbox) {
        // Set the checkbox state based on current theme
        themeCheckbox.checked = document.body.className === DARK_THEME;

        // Add theme switch functionality
        themeCheckbox.addEventListener('change', toggleTheme);
    }

    // Add mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    // Add functionality to password visibility toggles
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function () {
            const input = this.parentElement.querySelector('input');
            if (input.type === 'password') {
                input.type = 'text';
                this.setAttribute('aria-label', 'Скрыть пароль');
            } else {
                input.type = 'password';
                this.setAttribute('aria-label', 'Показать пароль');
            }
        });
    });
});

//// Theme switching functionality
//// This script handles the switch between light and dark themes

//// Variables to store theme preferences
//const THEME_STORAGE_KEY = 'mercedes-premium-theme';
//const DARK_THEME = 'dark-theme';
//const LIGHT_THEME = 'light-theme';

//// Function to load the current theme
//function loadTheme() {
//    // Try to get the stored theme from localStorage
//    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

//    // Check if the user has a preference in localStorage
//    if (storedTheme) {
//        applyTheme(storedTheme);
//        return;
//    }

//    // If no localStorage preference, check for system preference
//    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
//        applyTheme(DARK_THEME);
//    } else {
//        applyTheme(LIGHT_THEME);
//    }
//}

//// Function to apply the theme to the body and store it
//function applyTheme(theme) {
//    document.body.className = theme;

//    // Apply appropriate stylesheet
//    const themeStyleLink = document.getElementById('theme-style');
//    if (theme === DARK_THEME) {
//        themeStyleLink.href = 'css/dark.css';
//    } else {
//        themeStyleLink.href = '';
//    }

//    // Store the theme preference
//    localStorage.setItem(THEME_STORAGE_KEY, theme);
//}

//// Function to toggle between themes
//function toggleTheme() {
//    if (document.body.className === LIGHT_THEME) {
//        applyTheme(DARK_THEME);
//    } else {
//        applyTheme(LIGHT_THEME);
//    }
//}

//// Function to toggle mobile menu
//function toggleMobileMenu() {
//    const nav = document.querySelector('nav');
//    nav.classList.toggle('active');
//}

//// Initialize theme on page load
//document.addEventListener('DOMContentLoaded', function () {
//    // Load the theme
//    loadTheme();

//    // Initialize theme switch checkbox based on current theme
//    const themeCheckbox = document.getElementById('checkbox');
//    if (themeCheckbox) {
//        // Set the checkbox state based on current theme
//        themeCheckbox.checked = document.body.className === DARK_THEME;

//        // Add theme switch functionality
//        themeCheckbox.addEventListener('change', toggleTheme);
//    }

//    // Add mobile menu toggle functionality
//    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
//    if (mobileMenuToggle) {
//        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
//    }

//    // Add functionality to password visibility toggles
//    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
//    togglePasswordButtons.forEach(button => {
//        button.addEventListener('click', function () {
//            const input = this.parentElement.querySelector('input');
//            if (input.type === 'password') {
//                input.type = 'text';
//                this.setAttribute('aria-label', 'Скрыть пароль');
//            } else {
//                input.type = 'password';
//                this.setAttribute('aria-label', 'Показать пароль');
//            }
//        });
//    });
//});


//// Theme switching functionality
//// This script handles the switch between light and dark themes

//// Variables to store theme preferences
//const THEME_STORAGE_KEY = 'mercedes-premium-theme';
//const DARK_THEME = 'dark-theme';
//const LIGHT_THEME = 'light-theme';

//// Function to load the current theme
//function loadTheme() {
//    // Try to get the stored theme from localStorage
//    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

//    // Check if the user has a preference in localStorage
//    if (storedTheme) {
//        applyTheme(storedTheme);
//        return;
//    }

//    // If no localStorage preference, check for system preference
//    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
//        applyTheme(DARK_THEME);
//    } else {
//        applyTheme(LIGHT_THEME);
//    }
//}

//// Function to apply the theme to the body and store it
//function applyTheme(theme) {
//    document.body.className = theme;

//    // Apply appropriate stylesheet
//    const themeStyleLink = document.getElementById('theme-style');
//    if (themeStyleLink) {
//        if (theme === DARK_THEME) {
//            themeStyleLink.href = 'css/dark.css';
//        } else {
//            themeStyleLink.href = '';
//        }
//    }

//    // Store the theme preference
//    localStorage.setItem(THEME_STORAGE_KEY, theme);
//}

//// Function to toggle between themes
//function toggleTheme() {
//    if (document.body.className === LIGHT_THEME) {
//        applyTheme(DARK_THEME);
//    } else {
//        applyTheme(LIGHT_THEME);
//    }
//}

//// Function to toggle mobile menu
//function toggleMobileMenu() {
//    const nav = document.querySelector('nav');
//    if (nav) {
//        nav.classList.toggle('active');
//    }
//}

//// Initialize theme on page load
//document.addEventListener('DOMContentLoaded', function () {
//    // Load the theme
//    loadTheme();

//    // Initialize theme switch checkbox based on current theme
//    const themeCheckbox = document.getElementById('checkbox');
//    if (themeCheckbox) {
//        // Set the checkbox state based on current theme
//        themeCheckbox.checked = document.body.className === DARK_THEME;

//        // Add theme switch functionality
//        themeCheckbox.addEventListener('change', toggleTheme);
//    }

//    // Add click handler for theme switch div
//    const themeSwitch = document.querySelector('.theme-switch');
//    if (themeSwitch && !themeCheckbox) {
//        themeSwitch.addEventListener('click', toggleTheme);
//    }

//    // Add mobile menu toggle functionality
//    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
//    if (mobileMenuToggle) {
//        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
//    }
//});