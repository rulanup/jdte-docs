// ===== Theme Toggle =====
const html = document.documentElement;
const themeSwitch = document.getElementById('themeSwitch');

// Check saved theme
const savedTheme = localStorage.getItem('theme') || 'auto';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (savedTheme === 'auto' && prefersDark)) {
    html.classList.add('dark');
}

themeSwitch.addEventListener('click', () => {
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
});

// ===== Mobile Menu =====
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');

menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('active');
});

backdrop.addEventListener('click', () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
});

// ===== Active Navigation =====
const sections = document.querySelectorAll('.doc-section');
const sidebarLinks = document.querySelectorAll('.sidebar-nav .items a');
const outlineList = document.getElementById('outlineList');

// Build outline
function buildOutline() {
    const headings = [];
    sections.forEach(section => {
        const h1 = section.querySelector('h1');
        const h2s = section.querySelectorAll('h2');
        
        if (h1) {
            headings.push({
                id: section.id,
                text: h1.textContent,
                level: 0
            });
        }
        
        h2s.forEach(h2 => {
            headings.push({
                id: section.id,
                text: h2.textContent,
                level: 1
            });
        });
    });
    
    outlineList.innerHTML = headings.map(h => `
        <li class="${h.level > 0 ? 'indent-1' : ''}">
            <a href="#${h.id}" class="${h.level === 0 ? 'active' : ''}">${h.text}</a>
        </li>
    `).join('');
}

buildOutline();

// Update active link on scroll
function updateActiveLink() {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.id;
        
        if (scrollPos >= top && scrollPos < top + height) {
            // Update sidebar
            sidebarLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
            
            // Update outline
            const outlineLinks = outlineList.querySelectorAll('a');
            outlineLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu
            sidebar.classList.remove('open');
            backdrop.classList.remove('active');
        }
    });
});

// ===== Keyboard Shortcut =====
document.addEventListener('keydown', (e) => {
    // Toggle theme with Ctrl/Cmd + Shift + T
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        html.classList.toggle('dark');
        localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    }
});

console.log(`
%c📖 JDT Extras 文档 %c
%c快捷键: Ctrl+Shift+T 切换主题
`,
    'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; padding: 8px 16px; border-radius: 4px; font-size: 14px; font-weight: bold;',
    '',
    'color: #94a3b8; font-size: 12px;'
);