// VitePress Style JS
const html = document.documentElement;
const themeSwitch = document.getElementById('themeSwitch');
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');

// Theme
const savedTheme = localStorage.getItem('theme') || 'auto';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (savedTheme === 'dark' || (savedTheme === 'auto' && prefersDark)) {
    html.classList.add('dark');
}

themeSwitch?.addEventListener('click', () => {
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
});

// Mobile menu
menuBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('active');
});

backdrop?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
});

// Active outline link
const outlineLinks = document.querySelectorAll('.outline-nav a');
const headings = document.querySelectorAll('.vp-doc h2[id]');

function updateOutline() {
    const scrollPos = window.scrollY + 100;
    headings.forEach(h => {
        if (scrollPos >= h.offsetTop) {
            outlineLinks.forEach(l => l.classList.remove('active'));
            const active = document.querySelector(`.outline-nav a[href="#${h.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateOutline, { passive: true });

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        html.classList.toggle('dark');
    }
});