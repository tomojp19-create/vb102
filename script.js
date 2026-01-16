document.addEventListener('DOMContentLoaded', () => {
    // Password Protection Logic
    const passwordOverlay = document.getElementById('password-overlay');
    const loginForm = document.getElementById('login-form');
    const passwordInput = document.getElementById('password-input');
    const errorMessage = document.getElementById('error-message');
    const appContainer = document.querySelector('.app-container');

    const VALID_PASSWORD = 'tou2';

    // Check if already authenticated
    if (localStorage.getItem('portal_auth') === 'true') {
        passwordOverlay.style.display = 'none';
        appContainer.style.display = 'flex';
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // 全角を半角に変換する処理を追加
        const toHalfWidth = (str) => {
            return str.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (s) => {
                return String.fromCharCode(s.charCodeAt(0) - 0xFEE0);
            });
        };
        const enteredPassword = toHalfWidth(passwordInput.value).trim().toLowerCase();

        if (enteredPassword === VALID_PASSWORD) {
            localStorage.setItem('portal_auth', 'true');
            passwordOverlay.style.opacity = '0';
            setTimeout(() => {
                passwordOverlay.style.display = 'none';
                appContainer.style.display = 'flex';
                appContainer.style.animation = 'fadeIn 0.5s ease-out';
            }, 300);
        } else {
            errorMessage.style.display = 'block';
            passwordInput.value = '';
            passwordInput.focus();
        }
    });

    // Navigation logic
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.page-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');

            // Update active nav item
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Show target section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });

            // On mobile, scroll to top when changing sections
            if (window.innerWidth <= 768) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
});
