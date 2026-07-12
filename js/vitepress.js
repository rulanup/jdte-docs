// VitePress Style JS
const html = document.documentElement;
const themeSwitch = document.getElementById('themeSwitch');
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');

// Keep the duplicated static sidebars aligned with the current release.
document.querySelectorAll('.sidebar-header .version').forEach(version => {
    version.textContent = 'v0.5.3';
});

const automationItems = [...document.querySelectorAll('.sidebar-nav .group')]
    .find(group => group.querySelector('.group-title')?.textContent.trim() === '自动化机器')
    ?.querySelector('.items');
if (automationItems) {
    const currentPage = location.pathname.split('/').pop();
    const newMachines = [
        ['advanced-potion-brewer.html', '🧪 高级炼药机'],
        ['loot-fabricator.html', '🎁 战利品制造机']
    ];
    newMachines.forEach(([href, label]) => {
        if (!automationItems.querySelector(`a[href="${href}"]`)) {
            const item = document.createElement('li');
            item.innerHTML = `<a href="${href}" class="link${currentPage === href ? ' active' : ''}">${label}</a>`;
            automationItems.appendChild(item);
        }
    });
}

const otherItems = [...document.querySelectorAll('.sidebar-nav .group')]
    .find(group => group.querySelector('.group-title')?.textContent.trim() === '其他')
    ?.querySelector('.items');
if (otherItems && !otherItems.querySelector('a[href="eclipsealloy-wrench.html"]')) {
    const item = document.createElement('li');
    const active = location.pathname.endsWith('/eclipsealloy-wrench.html') ? ' active' : '';
    item.innerHTML = `<a href="eclipsealloy-wrench.html" class="link${active}">🔧 蚀空合金扳手</a>`;
    otherItems.prepend(item);
}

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
