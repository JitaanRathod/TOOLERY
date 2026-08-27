/**
 * Toolery Website - Main JavaScript File
 * Contains simple functionalities and form validations
 */

document.addEventListener('DOMContentLoaded', () => {
    highlightCurrentPage();
    addFadeInAnimation();
    initFormValidations();
    initButtonEffects();
});

function highlightCurrentPage() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('header nav a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentPath.includes(href) || (currentPath === '/' && href === 'index.html')) {
            link.style.color = '#5B4BFF';
            link.style.fontWeight = 'bold';
        }
    });
}

function addFadeInAnimation() {
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.transition = 'opacity 0.6s ease-in-out';
        void mainContent.offsetWidth; // Trigger reflow
        mainContent.style.opacity = '1';
    }
}

function initButtonEffects() {
    const buttons = document.querySelectorAll('.button');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.03)';
            btn.style.transition = 'transform 0.2s ease';
        });
        btn.addEventListener('mouseleave', () => btn.style.transform = 'scale(1)');
    });
}

function initFormValidations() {
    const pageTitle = document.querySelector('.form-box h1')?.textContent;
    const form = document.querySelector('form');
    
    if (form && pageTitle === 'Login') {
        form.addEventListener('submit', handleLoginValidation);
    } else if (form && pageTitle === 'Create Account') {
        form.addEventListener('submit', handleSignupValidation);
    }
}

function handleLoginValidation(e) {
    const email = this.querySelector('input[type="email"]');
    const pwd = this.querySelector('input[type="password"]');
    let isValid = true;
    
    if (!email.value || !email.value.includes('@')) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
    } else removeError(email);
    
    if (!pwd.value || pwd.value.length < 6) {
        showError(pwd, 'Password must be at least 6 characters.');
        isValid = false;
    } else removeError(pwd);
    
    if (!isValid) {
        e.preventDefault();
    } else {
        e.preventDefault();
        window.location.href = 'dashboard.html';
    }
}

function handleSignupValidation(e) {
    const inputs = this.querySelectorAll('input');
    const [name, email, pwd, confirmPwd] = inputs;
    let isValid = true;
    
    if (!name.value.trim()) {
        showError(name, 'Full name is required.');
        isValid = false;
    } else removeError(name);
    
    if (!email.value || !email.value.includes('@')) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
    } else removeError(email);
    
    if (!pwd.value || pwd.value.length < 8) {
        showError(pwd, 'Password must be at least 8 characters.');
        isValid = false;
    } else removeError(pwd);
    
    if (pwd.value !== confirmPwd.value) {
        showError(confirmPwd, 'Passwords do not match.');
        isValid = false;
    } else removeError(confirmPwd);
    
    if (!isValid) {
        e.preventDefault();
    } else {
        e.preventDefault();
        window.location.href = 'dashboard.html';
    }
}

function showError(inputElement, message) {
    removeError(inputElement);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.margin = '-5px 0 10px 0';
    errorDiv.textContent = message;
    
    inputElement.style.borderColor = '#e74c3c';
    inputElement.parentNode.insertBefore(errorDiv, inputElement.nextSibling);
}

function removeError(inputElement) {
    inputElement.style.borderColor = '';
    const next = inputElement.nextSibling;
    if (next && next.className === 'error-message') {
        next.remove();
    }
}
