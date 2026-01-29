// ========================================
// Enhanced JavaScript with Modern Features
// ========================================

// Initialize syntax highlighting with error handling
document.addEventListener('DOMContentLoaded', function() {
    if (typeof hljs !== 'undefined') {
        hljs.highlightAll();
        console.log('✓ Syntax highlighting initialized');
    } else {
        console.warn('⚠ Highlight.js not found');
    }
});

// ========================================
// Toggle Answer Function with Smooth Animation
// ========================================
function toggleAnswer(button) {
    const card = button.closest('.qa-card');
    const content = card.querySelector('.answer-content');
    
    if (!content) return;
    
    const isHidden = content.classList.contains('hidden');
    
    // Toggle classes
    content.classList.toggle('hidden');
    button.classList.toggle('rotated');
    
    // Update button text with smooth transition
    if (isHidden) {
        button.textContent = '\u00A0▼';
        button.setAttribute('aria-expanded', 'true');
        button.setAttribute('aria-label', 'Collapse answer');
        
        // Add a subtle pulse effect when opening
        card.style.animation = 'pulse 0.3s ease';
        setTimeout(() => {
            card.style.animation = '';
        }, 300);
    } else {
        button.textContent = '\u00A0\u00A0▶';
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Expand answer');
    }
    
    // Store preference in sessionStorage
    const cardIndex = Array.from(document.querySelectorAll('.qa-card')).indexOf(card);
    sessionStorage.setItem(`card-${cardIndex}-state`, isHidden ? 'open' : 'closed');
}

// ========================================
// Intersection Observer for Lazy Animation
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            cardObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// ========================================
// Enhanced Card Animations & Interactions
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.qa-card');
    const statsItems = document.querySelectorAll('.stats-item');
    
    // Animate cards on load with stagger effect
    cards.forEach((card, index) => {
        // Set initial state
        card.style.opacity = '0';
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Use Intersection Observer for better performance
        cardObserver.observe(card);
        
        // Restore toggle state from sessionStorage
        const savedState = sessionStorage.getItem(`card-${index}-state`);
        const content = card.querySelector('.answer-content');
        const toggleBtn = card.querySelector('.toggle-btn');
        
        if (savedState === 'closed' && content && toggleBtn) {
            content.classList.add('hidden');
            toggleBtn.classList.remove('rotated');
            toggleBtn.textContent = '\u00A0\u00A0▶';
            toggleBtn.setAttribute('aria-expanded', 'false');
        } else if (toggleBtn) {
            toggleBtn.setAttribute('aria-expanded', 'true');
        }
        
        // Add keyboard navigation
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const btn = this.querySelector('.toggle-btn');
                if (btn) toggleAnswer(btn);
            }
        });
    });
    
    // Animate stats items
    statsItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.animationDelay = `${0.5 + (index * 0.15)}s`;
        item.style.animation = 'fadeInUp 0.6s ease forwards';
    });
    
    // Add counter animation to stats numbers
    animateCounters();
    
    console.log(`✓ Initialized ${cards.length} cards`);
});

// ========================================
// Counter Animation for Stats
// ========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stats-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        if (isNaN(target)) return;
        
        const duration = 1500; // Animation duration in ms
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// ========================================
// Copy Code to Clipboard
// ========================================
function addCopyButtons() {
    const codeContainers = document.querySelectorAll('.code-container');
    
    codeContainers.forEach(container => {
        // Create copy button
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.innerHTML = '📋 Copy';
        copyBtn.setAttribute('aria-label', 'Copy code to clipboard');
        
        // Add click handler
        copyBtn.addEventListener('click', async function(e) {
            e.stopPropagation();
            const code = container.querySelector('code');
            if (!code) return;
            
            try {
                await navigator.clipboard.writeText(code.textContent);
                copyBtn.innerHTML = '✓ Copied!';
                copyBtn.classList.add('copied');
                
                setTimeout(() => {
                    copyBtn.innerHTML = '📋 Copy';
                    copyBtn.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
                copyBtn.innerHTML = '✗ Failed';
                setTimeout(() => {
                    copyBtn.innerHTML = '📋 Copy';
                }, 2000);
            }
        });
        
        container.style.position = 'relative';
        container.appendChild(copyBtn);
    });
}

// Initialize copy buttons when DOM is ready
document.addEventListener('DOMContentLoaded', addCopyButtons);

// ========================================
// Smooth Scroll to Top Button
// ========================================
function createScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.display = 'none';
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide based on scroll position
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 300) {
            scrollBtn.style.display = 'flex';
            scrollBtn.style.animation = 'fadeIn 0.3s ease';
        } else {
            scrollBtn.style.display = 'none';
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', createScrollToTop);

// ========================================
// Search/Filter Functionality
// ========================================
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.qa-card');
        let visibleCount = 0;
        
        cards.forEach(card => {
            const question = card.querySelector('.question').textContent.toLowerCase();
            const answer = card.querySelector('.answer').textContent.toLowerCase();
            const isMatch = question.includes(searchTerm) || answer.includes(searchTerm);
            
            if (isMatch || searchTerm === '') {
                card.style.display = '';
                card.style.animation = 'fadeIn 0.3s ease';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        console.log(`Found ${visibleCount} matching cards`);
    });
}

document.addEventListener('DOMContentLoaded', initializeSearch);

// ========================================
// Theme Toggle (Optional Enhancement)
// ========================================
function initializeThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;
    
    const savedTheme = localStorage.getItem('theme') || 'default';
    document.body.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'default' ? 'dark' : 'default';
        
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        themeToggle.style.animation = 'spin 0.5s ease';
        setTimeout(() => {
            themeToggle.style.animation = '';
        }, 500);
    });
}

document.addEventListener('DOMContentLoaded', initializeThemeToggle);

// ========================================
// Keyboard Shortcuts
// ========================================
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search (if exists)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.focus();
            searchInput.select();
        }
    }
    
    // Escape to clear search
    if (e.key === 'Escape') {
        const searchInput = document.querySelector('.search-input');
        if (searchInput && searchInput === document.activeElement) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.blur();
        }
    }
});

// ========================================
// Performance Monitoring (Development)
// ========================================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            const connectTime = perfData.responseEnd - perfData.requestStart;
            
            console.log(`📊 Performance Metrics:`);
            console.log(`   Page Load Time: ${pageLoadTime}ms`);
            console.log(`   Connection Time: ${connectTime}ms`);
        }, 0);
    });
}

// ========================================
// Dynamic CSS Injection for Additional Styles
// ========================================
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    /* Pulse animation for card interaction */
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
    
    /* Fade in animation */
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    /* Spin animation */
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    /* Copy code button styles */
    .copy-code-btn {
        position: absolute;
        top: 10px;
        right: 10px;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: rgba(255, 255, 255, 0.8);
        padding: 6px 12px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.85rem;
        font-weight: 600;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        z-index: 10;
    }
    
    .copy-code-btn:hover {
        background: rgba(255, 255, 255, 0.2);
        color: white;
        transform: scale(1.05);
        border-color: rgba(255, 255, 255, 0.4);
    }
    
    .copy-code-btn.copied {
        background: rgba(16, 185, 129, 0.3);
        color: #10b981;
        border-color: rgba(16, 185, 129, 0.5);
    }
    
    /* Scroll to top button */
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        transition: all 0.3s ease;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(10px);
    }
    
    .scroll-to-top:hover {
        transform: translateY(-5px) scale(1.1);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
        background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
    }
    
    .scroll-to-top:active {
        transform: translateY(-2px) scale(1.05);
    }
    
    /* Search input styles (if added to HTML) */
    .search-input {
        width: 100%;
        max-width: 600px;
        margin: 0 auto 40px;
        padding: 15px 20px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        font-size: 1rem;
        backdrop-filter: blur(10px);
        transition: all 0.3s ease;
        display: block;
    }
    
    .search-input::placeholder {
        color: rgba(255, 255, 255, 0.5);
    }
    
    .search-input:focus {
        outline: none;
        border-color: rgba(255, 255, 255, 0.6);
        background: rgba(255, 255, 255, 0.15);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
        .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 45px;
            height: 45px;
            font-size: 1.3rem;
        }
        
        .copy-code-btn {
            font-size: 0.75rem;
            padding: 5px 10px;
        }
    }
    
    /* Accessibility: Reduce motion */
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
        
        .scroll-to-top,
        .copy-code-btn {
            transition: none !important;
        }
    }
`;

document.head.appendChild(additionalStyles);

// ========================================
// Console Welcome Message
// ========================================
console.log('%c🎨 Enhanced Q&A Dashboard', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cVersion 2.0 - Fully Enhanced', 'color: #764ba2; font-size: 14px;');
console.log('%c✨ Features: Lazy loading, animations, copy to clipboard, scroll to top, keyboard shortcuts', 'color: #10b981; font-size: 12px;');
console.log('%c💡 Tip: Press Ctrl/Cmd + K to focus search (if available)', 'color: #ff9800; font-size: 12px;');
