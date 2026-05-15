// script.js

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Funksioni për ndërrimin e temës
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Ndryshon ikonën sipas temës
    if (body.classList.contains('dark-mode')) {
        icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        icon.classList.replace('fa-moon', 'fa-sun');
    }
    
    // Ruan preferencën në memorien e browser-it
    localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Ngarkon preferencën e ruajtur kur hapet faqja
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.remove('dark-mode');
    icon.classList.replace('fa-moon', 'fa-sun');
} else {
    // Default mbetet Dark Mode siç e kemi në HTML
    body.classList.add('dark-mode');
}
