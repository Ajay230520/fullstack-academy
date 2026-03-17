/**
 * Full Stack Learning Platform - Modern JavaScript
 * Enhanced with smooth animations, better UX, and modern features
 */

// ========================================
// CONFIGURATION & STATE
// ========================================
const CONFIG = {
    animationDuration: 300,
    scrollOffset: 80,
    debounceDelay: 150,
    toastDuration: 3000
};

const state = {
    currentSection: 'home',
    currentTheme: 'light',
    sidebarOpen: false,
    mobileMenuOpen: false
};

// ========================================
// SECTIONS & NAVIGATION DATA
// ========================================
const sections = {
    home: 'home',
    frontend: 'frontend',
    backend: 'backend',
    databases: 'databases',
    apis: 'apis',
    devops: 'devops',
    security: 'security',
    testing: 'testing'
};

const sidebarContent = {
    home: ['Introduction', 'Learning Path', 'Architecture'],
    frontend: ['Fundamentals', 'JavaScript', 'Frameworks', 'Responsive', 'Performance'],
    backend: ['Fundamentals', 'Node.js', 'Patterns', 'Middleware'],
    databases: ['Fundamentals', 'SQL', 'NoSQL', 'ORM & ODM'],
    apis: ['REST', 'GraphQL', 'WebSockets', 'Comparison'],
    devops: ['Docker', 'Kubernetes', 'CI/CD', 'Deployment'],
    security: ['Fundamentals', 'Authentication', 'Encryption', 'Best Practices'],
    testing: ['Fundamentals', 'Unit Testing', 'Integration', 'E2E Testing']
};

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    loadTheme();
    setupNavigation();
    setupEventListeners();
    setupScrollEffects();
    setupIntersectionObserver();
    setupCodeBlocks();
    navigateToSection('home');

    // Initialize syntax highlighting
    if (typeof hljs !== 'undefined') {
        hljs.configure({ ignoreUnescapedHTML: true });
        hljs.highlightAll();
    }

    // Show welcome toast
    setTimeout(() => {
        showToast('Welcome! Press Ctrl+T to toggle theme', 'success');
    }, 1000);

    console.log('✨ Full Stack Academy loaded successfully!');
    console.log('💡 Keyboard shortcuts:');
    console.log('   Ctrl/Cmd + T - Toggle theme');
    console.log('   Ctrl/Cmd + K - Open search');
}

// ========================================
// NAVIGATION
// ========================================
function setupNavigation() {
    // Setup mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }

    // Setup nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const section = e.target.dataset.section;
            if (section) {
                navigateToSection(section);
            }
        });
    });
}

function navigateToSection(sectionId) {
    if (!sections[sectionId]) return;

    // Update state
    state.currentSection = sectionId;

    // Hide all sections with animation
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
        // Re-highlight code in new section
        if (typeof hljs !== 'undefined') {
            hljs.highlightAll();
        }
    }

    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === sectionId) {
            btn.classList.add('active');
        }
    });

    // Update sidebar
    updateSidebar(sectionId);

    // Close mobile menu if open
    if (state.mobileMenuOpen) {
        toggleMobileMenu();
    }

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update URL hash without jumping
    history.pushState(null, null, `#${sectionId}`);
}

function updateSidebar(sectionId) {
    const sidebarContentEl = document.getElementById('sidebar-content');
    if (!sidebarContentEl) return;

    const items = sidebarContent[sectionId] || [];

    if (sectionId === 'home') {
        sidebarContentEl.innerHTML = `
            <div class="sidebar-link active" data-section="home">
                <span>🏠</span> Home
            </div>
            <div style="padding: var(--space-4); color: var(--text-muted); font-size: 0.875rem;">
                Select a topic from the navigation menu to begin learning.
            </div>
        `;
    } else {
        sidebarContentEl.innerHTML = items.map((item, index) => {
            const tabId = item.toLowerCase().replace(/\s+/g, '-');
            return `
                <div class="sidebar-link ${index === 0 ? 'active' : ''}"
                     data-section="${sectionId}"
                     data-tab="${tabId}"
                     onclick="switchTab('${sectionId}', '${tabId}')">
                    <span>${getIconForItem(item)}</span> ${item}
                </div>
            `;
        }).join('');
    }

    // Add click handlers to sidebar links
    sidebarContentEl.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', (e) => {
            sidebarContentEl.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });
}

function getIconForItem(item) {
    const icons = {
        'Introduction': '📖',
        'Learning Path': '🎯',
        'Architecture': '🏗️',
        'Fundamentals': '📚',
        'JavaScript': '⚡',
        'Frameworks': '🧩',
        'Responsive': '📱',
        'Performance': '🚀',
        'Node.js': '🟢',
        'Patterns': '🎨',
        'Middleware': '🔧',
        'SQL': '📊',
        'NoSQL': '🍃',
        'ORM & ODM': '🔗',
        'REST': '🌐',
        'GraphQL': '📡',
        'WebSockets': '🔌',
        'Comparison': '⚖️',
        'Docker': '🐳',
        'Kubernetes': '☸️',
        'CI/CD': '🔄',
        'Deployment': '🚀',
        'Authentication': '🔐',
        'Encryption': '🔒',
        'Best Practices': '✅',
        'Unit Testing': '🧪',
        'Integration': '🔗',
        'E2E Testing': '🎭'
    };
    return icons[item] || '▸';
}

// ========================================
// TAB SWITCHING
// ========================================
function switchTab(section, tabName) {
    // Hide all tabs in section
    const sectionEl = document.getElementById(section);
    if (!sectionEl) return;

    sectionEl.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(`${section}-${tabName}`);
    if (selectedTab) {
        selectedTab.classList.add('active');
        if (typeof hljs !== 'undefined') {
            hljs.highlightAll();
        }
    }

    // Update tab buttons
    sectionEl.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });

    // Smooth scroll to tabs
    const tabsContainer = sectionEl.querySelector('.tabs');
    if (tabsContainer) {
        tabsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ========================================
// THEME MANAGEMENT
// ========================================
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    state.currentTheme = newTheme;

    updateThemeToggleButton();
    showToast(`Switched to ${newTheme} mode`, 'success');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    state.currentTheme = savedTheme;
    updateThemeToggleButton();
}

function updateThemeToggleButton() {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;

    const isDark = state.currentTheme === 'dark';
    button.innerHTML = isDark ? '☀️' : '🌙';
    button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

// ========================================
// MOBILE MENU
// ========================================
function toggleMobileMenu() {
    const menu = document.querySelector('.nav-menu');
    const toggle = document.querySelector('.mobile-menu-toggle');

    if (!menu || !toggle) return;

    state.mobileMenuOpen = !state.mobileMenuOpen;
    menu.classList.toggle('open', state.mobileMenuOpen);
    toggle.classList.toggle('active', state.mobileMenuOpen);

    // Prevent body scroll when menu is open
    document.body.style.overflow = state.mobileMenuOpen ? 'hidden' : '';
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    state.sidebarOpen = !state.sidebarOpen;
    sidebar.classList.toggle('open', state.sidebarOpen);
}

// ========================================
// SCROLL EFFECTS
// ========================================
function setupScrollEffects() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', debounce(() => {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        // Update progress indicator
        updateProgressIndicator();

        lastScroll = currentScroll;
    }, CONFIG.debounceDelay));
}

function updateProgressIndicator() {
    const indicator = document.querySelector('.progress-indicator');
    if (!indicator) return;

    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;

    indicator.style.width = `${progress}%`;
}

// ========================================
// INTERSECTION OBSERVER (Scroll Reveal)
// ========================================
function setupIntersectionObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // Also observe lesson cards and path cards
    document.querySelectorAll('.lesson-card, .path-card, .stat-card').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// ========================================
// CODE BLOCKS ENHANCEMENT
// ========================================
function setupCodeBlocks() {
    document.querySelectorAll('.code-block').forEach(block => {
        // Add copy button if not present
        if (!block.querySelector('.code-actions')) {
            const header = document.createElement('div');
            header.className = 'code-header';

            const language = detectLanguage(block);
            header.innerHTML = `
                <span class="code-language">${language}</span>
                <div class="code-actions">
                    <button class="code-action-btn copy-btn" onclick="copyCode(this)" aria-label="Copy code">
                        📋 Copy
                    </button>
                </div>
            `;

            block.insertBefore(header, block.firstChild);
        }
    });
}

function detectLanguage(block) {
    const code = block.querySelector('code');
    if (!code) return 'code';

    const className = code.className || '';
    const match = className.match(/language-(\w+)/);
    return match ? match[1] : 'code';
}

function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock?.querySelector('code');

    if (!code) return;

    navigator.clipboard.writeText(code.textContent).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        button.style.background = 'var(--secondary)';
        button.style.color = 'white';

        showToast('Code copied to clipboard!', 'success');

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.color = '';
        }, 2000);
    }).catch(() => {
        showToast('Failed to copy code', 'error');
    });
}

// ========================================
// PLAYGROUND
// ========================================
function runPlayground() {
    const input = document.querySelector('.playground-input');
    const output = document.querySelector('.playground-output');

    if (!input || !output) return;

    const code = input.value;
    output.innerHTML = '<div class="spinner"></div>';

    // Delay execution slightly to show loading
    setTimeout(() => {
        const logs = [];
        const originalLog = console.log;
        const originalError = console.error;
        const originalWarn = console.warn;

        console.log = (...args) => {
            logs.push({ type: 'log', content: formatOutput(args) });
        };

        console.error = (...args) => {
            logs.push({ type: 'error', content: formatOutput(args) });
        };

        console.warn = (...args) => {
            logs.push({ type: 'warn', content: formatOutput(args) });
        };

        try {
            // eslint-disable-next-line no-eval
            const result = eval(code);

            // Restore console
            console.log = originalLog;
            console.error = originalError;
            console.warn = originalWarn;

            // Display output
            let outputHTML = '';

            if (logs.length > 0) {
                outputHTML = logs.map(log => {
                    const color = log.type === 'error' ? '#ef4444' :
                                  log.type === 'warn' ? '#f59e0b' : '#10b981';
                    return `<div style="color: ${color}; margin-bottom: 4px;">${escapeHtml(log.content)}</div>`;
                }).join('');
            }

            if (result !== undefined && logs.length === 0) {
                outputHTML = `<div style="color: #818cf8;">${escapeHtml(formatOutput([result]))}</div>`;
            }

            if (!outputHTML) {
                outputHTML = '<div style="color: #6b7280; font-style: italic;">// Code executed successfully (no output)</div>';
            }

            output.innerHTML = outputHTML;
        } catch (error) {
            console.log = originalLog;
            console.error = originalError;
            console.warn = originalWarn;

            output.innerHTML = `<div style="color: #ef4444;">✖ ${escapeHtml(error.message)}</div>`;
        }
    }, 300);
}

function formatOutput(args) {
    return args.map(arg => {
        if (typeof arg === 'object') {
            try {
                return JSON.stringify(arg, null, 2);
            } catch {
                return String(arg);
            }
        }
        return String(arg);
    }).join(' ');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================
function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ️'}</span>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Remove after delay
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, CONFIG.toastDuration);
}

// ========================================
// SEARCH FUNCTIONALITY
// ========================================
function setupSearch() {
    // Simple search implementation
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }
    });
}

function openSearch() {
    showToast('Search feature coming soon!', 'info');
}

// ========================================
// EVENT LISTENERS
// ========================================
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + T for theme toggle
        if ((e.ctrlKey || e.metaKey) && e.key === 't') {
            e.preventDefault();
            toggleTheme();
        }

        // Escape to close mobile menu
        if (e.key === 'Escape' && state.mobileMenuOpen) {
            toggleMobileMenu();
        }
    });

    // Handle hash in URL
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.slice(1);
        if (sections[hash] && hash !== state.currentSection) {
            navigateToSection(hash);
        }
    });

    // Check initial hash
    const initialHash = window.location.hash.slice(1);
    if (sections[initialHash]) {
        navigateToSection(initialHash);
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.dataset.tab;
            const section = e.target.closest('.section')?.id;
            if (tab && section) {
                switchTab(section, tab);
            }
        });
    });

    // Path cards click
    document.querySelectorAll('.path-card').forEach(card => {
        card.addEventListener('click', () => {
            const section = card.dataset.section;
            if (section) {
                navigateToSection(section);
            }
        });
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========================================
// EXPORT/PRINT
// ========================================
function printSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const printWindow = window.open('', '', 'height=600,width=800');
    const content = section.innerHTML;

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Full Stack Academy - ${sectionId}</title>
            <style>
                body {
                    font-family: system-ui, -apple-system, sans-serif;
                    line-height: 1.6;
                    padding: 2rem;
                    color: #1f2937;
                }
                h1, h2, h3 { color: #4f46e5; }
                pre {
                    background: #1e1e1e;
                    color: #d4d4d4;
                    padding: 1rem;
                    border-radius: 0.5rem;
                    overflow-x: auto;
                }
                code { font-family: 'Courier New', monospace; }
                table {
                    border-collapse: collapse;
                    width: 100%;
                    margin: 1rem 0;
                }
                th, td {
                    border: 1px solid #e5e7eb;
                    padding: 0.75rem;
                    text-align: left;
                }
                th { background: #4f46e5; color: white; }
            </style>
        </head>
        <body>
            <h1>${sectionId.toUpperCase()}</h1>
            ${content}
            <script>window.print();</script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

function exportContent(format = 'json') {
    const content = document.querySelector('.content-area')?.innerHTML || '';

    if (format === 'json') {
        const data = {
            title: 'Full Stack Development Notes',
            timestamp: new Date().toISOString(),
            url: window.location.href,
            content: content
        };

        downloadFile(
            JSON.stringify(data, null, 2),
            'fullstack-notes.json',
            'application/json'
        );
    }
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Downloaded: ${filename}`, 'success');
}

// ========================================
// PERFORMANCE MONITORING
// ========================================
window.addEventListener('load', () => {
    if ('performance' in window) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
    }
});

// Error handling
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

// Service Worker Registration (for PWA support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable offline support
        // navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}
