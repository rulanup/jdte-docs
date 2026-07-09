// ===== Theme Toggle =====
const html = document.documentElement;
const themeBtn = document.querySelector('.theme-btn');

const savedTheme = localStorage.getItem('theme') || 'auto';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (savedTheme === 'auto' && prefersDark)) {
    html.classList.add('dark');
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        html.classList.toggle('dark');
        localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    });
}

// ===== Code Toggle =====
document.querySelectorAll('.code-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const content = btn.closest('.code-block').querySelector('.code-content');
        const isExpanded = content.classList.contains('expanded');
        
        content.classList.toggle('expanded');
        btn.classList.toggle('expanded');
        btn.querySelector('.toggle-text').textContent = isExpanded ? '显示代码' : '隐藏代码';
    });
});

// ===== Keyboard Shortcut =====
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        html.classList.toggle('dark');
        localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    }
});