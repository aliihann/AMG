// Enhanced Admin Product Management JavaScript
// Handles form interactions, theme switching, and animations

document.addEventListener('DOMContentLoaded', function () {
    initializeAdminForms();
    initializeImageUpload();
    initializeFormValidation();
    initializeAnimations();
});

// Initialize admin form functionality
function initializeAdminForms() {
    // Step-based form navigation for add product page
    const stepButtons = document.querySelectorAll('.next-step, .prev-step');
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressFill = document.querySelector('.progress-fill');
    let currentStep = 1;
    const totalSteps = 3;

    stepButtons.forEach(button => {
        button.addEventListener('click', function () {
            if (this.classList.contains('next-step')) {
                if (validateCurrentStep(currentStep)) {
                    nextStep();
                }
            } else {
                prevStep();
            }
        });
    });

    function nextStep() {
        if (currentStep < totalSteps) {
            currentStep++;
            updateStepDisplay();
            updateProgressBar();
        }
    }

    function prevStep() {
        if (currentStep > 1) {
            currentStep--;
            updateStepDisplay();
            updateProgressBar();
        }
    }

    function updateStepDisplay() {
        formSteps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 === currentStep);
        });

        progressSteps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 <= currentStep);
        });
    }

    function updateProgressBar() {
        const progressPercentage = (currentStep / totalSteps) * 100;
        if (progressFill) {
            progressFill.style.width = `${progressPercentage}%`;
        }
    }

    // Tab-based navigation for edit product page
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.querySelector(`[data-tab="${targetTab}"].tab-content`).classList.add('active');
        });
    });

    // Form submission handling
    const productForms = document.querySelectorAll('#addProductForm, #editProductForm');
    productForms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitButton = e.submitter;
            const action = submitButton.getAttribute('data-action');

            handleFormSubmission(form, action);
        });
    });

    // Save draft functionality
    const saveDraftButtons = document.querySelectorAll('.save-draft-button');
    saveDraftButtons.forEach(button => {
        button.addEventListener('click', function () {
            saveDraft();
        });
    });
}

// Initialize image upload functionality
function initializeImageUpload() {
    const uploadContainers = document.querySelectorAll('.image-upload-container');

    uploadContainers.forEach(container => {
        const fileInput = container.querySelector('.file-input');
        const uploadArea = container.querySelector('.upload-area');

        if (!fileInput || !uploadArea) return;

        // Click to upload
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });

        // Drag and drop functionality
        container.addEventListener('dragover', function (e) {
            e.preventDefault();
            container.classList.add('drag-over');
        });

        container.addEventListener('dragleave', function (e) {
            e.preventDefault();
            container.classList.remove('drag-over');
        });

        container.addEventListener('drop', function (e) {
            e.preventDefault();
            container.classList.remove('drag-over');

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFileUpload(container, files[0]);
            }
        });

        // File input change
        fileInput.addEventListener('change', function (e) {
            if (e.target.files.length > 0) {
                handleFileUpload(container, e.target.files[0]);
            }
        });

        // Image action buttons
        const editButtons = container.querySelectorAll('.edit-image');
        const deleteButtons = container.querySelectorAll('.delete-image');

        editButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                e.stopPropagation();
                fileInput.click();
            });
        });

        deleteButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                e.stopPropagation();
                removeImage(container);
            });
        });
    });
}

// Handle file upload and preview
function handleFileUpload(container, file) {
    if (!file.type.startsWith('image/')) {
        showNotification('Пожалуйста, выберите файл изображения', 'error');
        return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
        showNotification('Размер файла не должен превышать 5MB', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        const imagePreview = container.querySelector('.image-preview');

        if (imagePreview) {
            imagePreview.style.backgroundImage = `url(${e.target.result})`;
        } else {
            // Create new preview for containers without existing image
            const uploadArea = container.querySelector('.upload-area');
            uploadArea.innerHTML = `
                <div class="image-preview" style="background-image: url(${e.target.result})">
                    <div class="image-overlay">
                        <div class="image-actions">
                            <button type="button" class="image-action-btn edit-image">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M18.5 2.50023C18.8978 2.10243 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.10243 21.5 2.50023C21.8978 2.89804 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.10243 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                            <button type="button" class="image-action-btn delete-image">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }

        container.classList.add('with-image');

        // Re-initialize event listeners for new buttons
        initializeImageUpload();

        showNotification('Изображение успешно загружено', 'success');
    };

    reader.readAsDataURL(file);
}

// Remove image from container
function removeImage(container) {
    const imagePreview = container.querySelector('.image-preview');
    if (imagePreview) {
        imagePreview.remove();
    }

    container.classList.remove('with-image');

    // Reset upload area
    const uploadArea = container.querySelector('.upload-area');
    if (container.classList.contains('primary-image')) {
        uploadArea.innerHTML = `
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.2839 15.9161C13.6418 16.5583 12.8673 17 12 17C11.1327 17 10.3582 16.5583 9.71615 15.9161" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M9.75 9.75L12 12L14.25 9.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 12V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            <h4>Основное изображение</h4>
            <p>Перетащите файл сюда или нажмите для выбора</p>
            <span class="upload-hint">PNG, JPG до 5MB</span>
        `;
    } else {
        uploadArea.innerHTML = `
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Добавить изображение</span>
        `;
    }

    showNotification('Изображение удалено', 'info');
}

// Initialize form validation
function initializeFormValidation() {
    const formInputs = document.querySelectorAll('.form-input, .form-select, .form-textarea');

    formInputs.forEach(input => {
        input.addEventListener('blur', function () {
            validateField(this);
        });

        input.addEventListener('input', function () {
            if (this.parentElement.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

// Validate individual field
function validateField(field) {
    const formGroup = field.parentElement;
    const feedback = formGroup.querySelector('.input-feedback');
    let isValid = true;
    let message = '';

    // Remove existing classes
    formGroup.classList.remove('success', 'error');

    // Required field validation
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        message = 'Это поле обязательно для заполнения';
    }

    // Specific field validations
    if (field.value.trim()) {
        switch (field.type) {
            case 'email':
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(field.value)) {
                    isValid = false;
                    message = 'Введите корректный email адрес';
                }
                break;

            case 'number':
                if (isNaN(field.value) || parseFloat(field.value) < 0) {
                    isValid = false;
                    message = 'Введите корректное положительное число';
                }
                break;
        }

        // SKU validation
        if (field.name === 'product-sku') {
            const skuPattern = /^[A-Z0-9-]+$/;
            if (!skuPattern.test(field.value)) {
                isValid = false;
                message = 'Артикул должен содержать только заглавные буквы, цифры и дефисы';
            }
        }
    }

    // Apply validation result
    if (isValid) {
        formGroup.classList.add('success');
        feedback.textContent = '';
        feedback.classList.remove('show');
    } else {
        formGroup.classList.add('error');
        feedback.textContent = message;
        feedback.classList.add('show');
    }

    return isValid;
}

// Validate current step
function validateCurrentStep(step) {
    const currentStepElement = document.querySelector(`[data-step="${step}"].active`);
    if (!currentStepElement) return true;

    const requiredFields = currentStepElement.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    if (!isValid) {
        showNotification('Пожалуйста, заполните все обязательные поля', 'error');
    }

    return isValid;
}

// Handle form submission
function handleFormSubmission(form, action) {
    const submitButton = form.querySelector(`[data-action="${action}"]`);

    // Add loading state
    submitButton.classList.add('btn-loading');
    submitButton.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        submitButton.classList.remove('btn-loading');
        submitButton.disabled = false;

        const actionText = action === 'publish' ? 'опубликован' : 'сохранен как черновик';
        showNotification(`Товар успешно ${actionText}`, 'success');

        // Redirect after successful submission
        if (action === 'publish') {
            setTimeout(() => {
                window.location.href = 'admin-products.html';
            }, 1500);
        }
    }, 2000);
}

// Save draft function
function saveDraft() {
    showNotification('Черновик сохранен', 'info');
}

// Initialize animations
function initializeAnimations() {
    // Animate elements on page load
    const animatedElements = document.querySelectorAll('.admin-form-container, .admin-product-header');

    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Add hover animations to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline, .btn-danger');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
        });

        button.addEventListener('mouseleave', function () {
            if (!this.disabled) {
                this.style.transform = 'translateY(0)';
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">
                ${getNotificationIcon(type)}
            </div>
            <span class="notification-message">${message}</span>
            <button class="notification-close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    `;

    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        z-index: 10000;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-size: 14px;
        border-left: 4px solid;
    `;

    // Apply type-specific styles
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#d4edda';
            notification.style.color = '#155724';
            notification.style.borderColor = '#28a745';
            break;
        case 'error':
            notification.style.backgroundColor = '#f8d7da';
            notification.style.color = '#721c24';
            notification.style.borderColor = '#dc3545';
            break;
        case 'warning':
            notification.style.backgroundColor = '#fff3cd';
            notification.style.color = '#856404';
            notification.style.borderColor = '#ffc107';
            break;
        default:
            notification.style.backgroundColor = '#d1ecf1';
            notification.style.color = '#0c5460';
            notification.style.borderColor = '#17a2b8';
    }

    // Add content styles
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
    `;

    // Add close button functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.style.cssText = `
        background: none;
        border: none;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        opacity: 0.7;
        transition: opacity 0.3s ease;
    `;

    closeButton.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });

    closeButton.addEventListener('mouseenter', () => {
        closeButton.style.opacity = '1';
    });

    closeButton.addEventListener('mouseleave', () => {
        closeButton.style.opacity = '0.7';
    });

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 13L9 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        case 'error':
            return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        case 'warning':
            return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 9V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 17H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        default:
            return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
    }
}

// Additional utility functions for admin panel
function confirmDelete(itemName) {
    return confirm(`Вы уверены, что хотите удалить "${itemName}"? Это действие нельзя отменить.`);
}

function confirmArchive(itemName) {
    return confirm(`Вы уверены, что хотите переместить "${itemName}" в архив?`);
}

// Export functions for use in other scripts
window.adminEnhanced = {
    showNotification,
    confirmDelete,
    confirmArchive,
    validateField,
    handleFileUpload
};
