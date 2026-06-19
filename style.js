// ========================================
// INTERACTIVE PORTFOLIO JAVASCRIPT
// ========================================

// Update active nav link based on current page
document.addEventListener('DOMContentLoaded', function() {
    updateActiveNav();
    setupNavigation();
});

function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage || 
            (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// ========================================
// HTML SECTION DEMOS
// ========================================

function showHTMLElement(elementType) {
    const output = document.getElementById('htmlDemoOutput');
    const demoContent = document.getElementById('demoContent');
    const codeDisplay = document.getElementById('codeDisplay');
    
    const demos = {
        heading: {
            html: '<h2 style="color: var(--accent-color); margin: 0;">This is an HTML Heading (H2)</h2>',
            code: '&lt;h2&gt;This is an HTML Heading (H2)&lt;/h2&gt;',
            explanation: 'Headings are used for titles and sections. H1 is most important, H6 is least.'
        },
        paragraph: {
            html: '<p style="line-height: 1.6;">This is a paragraph element. Paragraphs are used to display blocks of text content. They automatically add spacing before and after the text.</p>',
            code: '&lt;p&gt;This is a paragraph element...&lt;/p&gt;',
            explanation: 'Paragraphs organize text content and improve readability.'
        },
        list: {
            html: '<ul style="margin-left: 1.5rem; color: var(--text-secondary);"><li>First item</li><li>Second item</li><li>Third item</li></ul>',
            code: '&lt;ul&gt;\n  &lt;li&gt;First item&lt;/li&gt;\n  &lt;li&gt;Second item&lt;/li&gt;\n&lt;/ul&gt;',
            explanation: 'Lists display items in a structured way. UL is unordered, OL is ordered.'
        },
        link: {
            html: '<a href="#" style="color: var(--accent-color); text-decoration: none; border-bottom: 2px solid var(--accent-color);">Click here to visit a link</a>',
            code: '&lt;a href="https://example.com"&gt;Click here&lt;/a&gt;',
            explanation: 'Links connect pages and resources. The href attribute specifies the destination URL.'
        },
        form: {
            html: '<form style="background: rgba(0,212,255,0.05); padding: 1rem; border-radius: 6px;"><input type="text" placeholder="Enter your name" style="padding: 0.5rem; margin: 0.5rem 0; width: 100%; background: var(--tertiary-bg); border: 1px solid var(--border-color); color: var(--text-primary); border-radius: 4px;"/><input type="email" placeholder="Enter your email" style="padding: 0.5rem; margin: 0.5rem 0; width: 100%; background: var(--tertiary-bg); border: 1px solid var(--border-color); color: var(--text-primary); border-radius: 4px;"/><button type="submit" style="background: linear-gradient(135deg, var(--accent-color), var(--accent-secondary)); color: var(--primary-bg); border: none; padding: 0.6rem 1rem; border-radius: 4px; cursor: pointer; font-weight: bold;">Submit</button></form>',
            code: '&lt;form&gt;\n  &lt;input type="text" placeholder="Name"/&gt;\n  &lt;button type="submit"&gt;Submit&lt;/button&gt;\n&lt;/form&gt;',
            explanation: 'Forms collect user input. They include inputs, textareas, buttons, and other controls.'
        }
    };
    
    const demo = demos[elementType];
    demoContent.innerHTML = demo.html;
    codeDisplay.innerHTML = '<strong style="color: var(--accent-secondary);">HTML Code:</strong><br>' + demo.code + '<br><br><strong style="color: var(--accent-color);">What it does:</strong><br>' + demo.explanation;
    output.style.display = 'block';
}

// ========================================
// CSS SECTION DEMOS
// ========================================

function applyCSSStyle(styleType) {
    const demoBox = document.getElementById('cssDemoBox');
    const codeDisplay = document.getElementById('cssCodeDisplay');
    
    const styles = {
        colors: {
            style: {
                background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.2), rgba(251, 191, 36, 0.2))',
                borderColor: 'var(--success)',
                color: 'var(--success)'
            },
            code: 'background: linear-gradient(135deg, #4ade80, #fbbf24);\ncolor: #4ade80;\nborder: 2px solid #4ade80;'
        },
        transform: {
            style: {
                transform: 'scale(1.1) rotate(5deg)',
                borderColor: 'var(--accent-secondary)',
                background: 'linear-gradient(135deg, rgba(255, 0, 110, 0.2), rgba(0, 212, 255, 0.2))'
            },
            code: 'transform: scale(1.1) rotate(5deg);\ntransition: all 0.3s ease;'
        },
        shadow: {
            style: {
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(255, 0, 110, 0.1))',
                borderColor: 'var(--accent-color)',
                boxShadow: '0 0 30px rgba(0, 212, 255, 0.6), inset 0 0 20px rgba(0, 212, 255, 0.2)',
                transform: 'none'
            },
            code: 'box-shadow: 0 0 30px rgba(0, 212, 255, 0.6);\nbox-shadow: inset 0 0 20px rgba(0, 212, 255, 0.2);'
        },
        animation: {
            style: {
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(255, 0, 110, 0.1))',
                borderColor: 'var(--accent-color)',
                animation: 'pulse 2s infinite',
                transform: 'none'
            },
            code: '@keyframes pulse {\n  0% { opacity: 1; }\n  50% { opacity: 0.7; }\n  100% { opacity: 1; }\n}\nanimation: pulse 2s infinite;'
        },
        gradient: {
            style: {
                background: 'linear-gradient(135deg, #00d4ff, #ff006e, #4ade80, #fbbf24, #00d4ff)',
                backgroundSize: '300% 300%',
                animation: 'gradientShift 3s infinite',
                borderColor: 'transparent',
                color: 'white',
                textShadow: '0 0 10px rgba(0,0,0,0.5)'
            },
            code: 'background: linear-gradient(135deg, #00d4ff, #ff006e);\nbackground-size: 300% 300%;\nanimation: gradientShift 3s infinite;'
        }
    };
    
    const styleObj = styles[styleType];
    Object.assign(demoBox.style, styleObj.style);
    
    codeDisplay.innerHTML = '<strong style="color: var(--accent-color);">CSS Code:</strong><br><br>' + styleObj.code;
    codeDisplay.style.display = 'block';
}

// ========================================
// BOOTSTRAP SECTION DEMOS
// ========================================

function showBootstrapDemo(demoType) {
    const output = document.getElementById('bootstrapDemoOutput');
    const content = document.getElementById('bootstrapContent');
    const codeDisplay = document.getElementById('bootstrapCode');
    
    const demos = {
        grid: {
            html: `
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                    <div style="padding: 1.5rem; background: rgba(0, 212, 255, 0.1); border: 2px solid var(--accent-color); border-radius: 8px; text-align: center;">
                        <strong style="color: var(--accent-color);">Col 1</strong>
                        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.5rem;">1/3 width</p>
                    </div>
                    <div style="padding: 1.5rem; background: rgba(255, 0, 110, 0.1); border: 2px solid var(--accent-secondary); border-radius: 8px; text-align: center;">
                        <strong style="color: var(--accent-secondary);">Col 2</strong>
                        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.5rem;">1/3 width</p>
                    </div>
                    <div style="padding: 1.5rem; background: rgba(74, 222, 128, 0.1); border: 2px solid var(--success); border-radius: 8px; text-align: center;">
                        <strong style="color: var(--success);">Col 3</strong>
                        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.5rem;">1/3 width</p>
                    </div>
                </div>
                <div style="margin-top: 1rem; padding: 1.5rem; background: rgba(251, 191, 36, 0.1); border: 2px dashed var(--warning); border-radius: 8px;">
                    <strong style="color: var(--warning);">Full Width Row</strong>
                    <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.5rem;">This spans all 12 columns</p>
                </div>
            `,
            code: `<div class="container">
  <div class="row">
    <div class="col-md-4">Col 1/3</div>
    <div class="col-md-4">Col 1/3</div>
    <div class="col-md-4">Col 1/3</div>
  </div>
  <div class="row">
    <div class="col-md-12">Full Width</div>
  </div>
</div>`
        },
        cards: {
            html: `
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <div style="padding: 1.5rem; background: var(--tertiary-bg); border: 1px solid var(--border-color); border-radius: 8px; border-top: 4px solid var(--accent-color);">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📱</div>
                        <h4 style="color: var(--accent-color); margin: 0.5rem 0;">Responsive</h4>
                        <p style="font-size: 0.9rem; color: var(--text-secondary);">Adapts to any screen size</p>
                    </div>
                    <div style="padding: 1.5rem; background: var(--tertiary-bg); border: 1px solid var(--border-color); border-radius: 8px; border-top: 4px solid var(--accent-secondary);">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎨</div>
                        <h4 style="color: var(--accent-secondary); margin: 0.5rem 0;">Customizable</h4>
                        <p style="font-size: 0.9rem; color: var(--text-secondary);">Easy to style and modify</p>
                    </div>
                    <div style="padding: 1.5rem; background: var(--tertiary-bg); border: 1px solid var(--border-color); border-radius: 8px; border-top: 4px solid var(--success);">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">⚡</div>
                        <h4 style="color: var(--success); margin: 0.5rem 0;">Fast</h4>
                        <p style="font-size: 0.9rem; color: var(--text-secondary);">Optimized performance</p>
                    </div>
                </div>
            `,
            code: `<div class="card">
  <div class="card-body">
    <h5 class="card-title">Card Title</h5>
    <p class="card-text">Card content here</p>
    <a href="#" class="btn btn-primary">Learn More</a>
  </div>
</div>`
        },
        buttons: {
            html: `
                <div style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center;">
                    <button style="background: linear-gradient(135deg, var(--accent-color), #0099cc); color: var(--primary-bg); border: none; padding: 0.8rem 1.5rem; border-radius: 6px; font-weight: bold; cursor: pointer;">Primary Button</button>
                    <button style="background: var(--tertiary-bg); color: var(--accent-secondary); border: 2px solid var(--accent-secondary); padding: 0.6rem 1.5rem; border-radius: 6px; font-weight: bold; cursor: pointer;">Secondary Button</button>
                    <button style="background: rgba(74, 222, 128, 0.2); color: var(--success); border: 2px solid var(--success); padding: 0.6rem 1.5rem; border-radius: 6px; font-weight: bold; cursor: pointer;">Success Button</button>
                    <button style="background: rgba(251, 191, 36, 0.2); color: var(--warning); border: 2px solid var(--warning); padding: 0.6rem 1.5rem; border-radius: 6px; font-weight: bold; cursor: pointer;">Warning Button</button>
                </div>
            `,
            code: `<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-warning">Warning</button>`
        },
        alerts: {
            html: `
                <div style="display: grid; gap: 1rem;">
                    <div style="padding: 1rem; background: rgba(74, 222, 128, 0.1); border-left: 4px solid var(--success); border-radius: 4px;">
                        <strong style="color: var(--success);">✓ Success Alert</strong>
                        <p style="color: var(--text-secondary); margin-top: 0.5rem; font-size: 0.95rem;">Your operation completed successfully!</p>
                    </div>
                    <div style="padding: 1rem; background: rgba(251, 191, 36, 0.1); border-left: 4px solid var(--warning); border-radius: 4px;">
                        <strong style="color: var(--warning);">⚠ Warning Alert</strong>
                        <p style="color: var(--text-secondary); margin-top: 0.5rem; font-size: 0.95rem;">Please review the following information carefully.</p>
                    </div>
                    <div style="padding: 1rem; background: rgba(0, 212, 255, 0.1); border-left: 4px solid var(--accent-color); border-radius: 4px;">
                        <strong style="color: var(--accent-color);">ℹ Info Alert</strong>
                        <p style="color: var(--text-secondary); margin-top: 0.5rem; font-size: 0.95rem;">This is informational message for the user.</p>
                    </div>
                </div>
            `,
            code: `<div class="alert alert-success">Success message</div>
<div class="alert alert-warning">Warning message</div>
<div class="alert alert-info">Info message</div>`
        }
    };
    
    const demo = demos[demoType];
    content.innerHTML = demo.html;
    codeDisplay.innerHTML = '<strong style="color: var(--accent-color);">HTML/Bootstrap Code:</strong><br><br>' + demo.code;
    output.style.display = 'block';
}

// ========================================
// JAVASCRIPT SECTION DEMOS
// ========================================

let counterValue = 0;

function demonstrateVariables() {
    const output = document.getElementById('jsOutput');
    const content = document.getElementById('outputContent');
    
    const name = 'JavaScript Developer';
    const age = 25;
    const skills = ['HTML', 'CSS', 'JavaScript'];
    
    let result = `
// Variable Declaration and Output
const name = "${name}";
let age = ${age};
const skills = ${JSON.stringify(skills)};

console.log("Name: " + name);
console.log("Age: " + age);
console.log("Skills: " + skills.join(", "));

Output:
Name: ${name}
Age: ${age}
Skills: ${skills.join(", ")}
    `.trim();
    
    content.textContent = result;
    output.style.display = 'block';
}

function demonstrateArrays() {
    const output = document.getElementById('jsOutput');
    const content = document.getElementById('outputContent');
    
    const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];
    const doubled = fruits.map(f => f.length);
    const filtered = fruits.filter(f => f.length > 5);
    
    let result = `
// Array Methods Demonstration
const fruits = ${JSON.stringify(fruits)};

// Map: Get length of each fruit
const lengths = fruits.map(f => f.length);
Output: ${JSON.stringify(doubled)}

// Filter: Get fruits with more than 5 characters
const longFruits = fruits.filter(f => f.length > 5);
Output: ${JSON.stringify(filtered)}

// forEach: Iterate through array
fruits.forEach((fruit, index) => {
    console.log(index + 1 + ": " + fruit);
});

Output:
1: ${fruits[0]}
2: ${fruits[1]}
3: ${fruits[2]}
4: ${fruits[3]}
    `.trim();
    
    content.textContent = result;
    output.style.display = 'block';
}

function demonstrateLoops() {
    const output = document.getElementById('jsOutput');
    const content = document.getElementById('outputContent');
    
    let forResult = '';
    for (let i = 1; i <= 5; i++) {
        forResult += i + ' ';
    }
    
    let whileResult = '';
    let x = 1;
    while (x <= 5) {
        whileResult += x + ' ';
        x++;
    }
    
    let result = `
// ===== FOR LOOP =====
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
Output: ${forResult}

// ===== WHILE LOOP =====
let x = 1;
while (x <= 5) {
    console.log(x);
    x++;
}
Output: ${whileResult}

// ===== FOREACH LOOP =====
const numbers = [1, 2, 3, 4, 5];
numbers.forEach(n => console.log(n));
Output: 1 2 3 4 5

// ===== CONDITIONAL IN LOOP =====
for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) {
        console.log(i + " is even");
    } else {
        console.log(i + " is odd");
    }
}

Output:
1 is odd
2 is even
3 is odd
4 is even
5 is odd
    `.trim();
    
    content.textContent = result;
    output.style.display = 'block';
}

function demonstrateFunctions() {
    const output = document.getElementById('jsOutput');
    const content = document.getElementById('outputContent');
    
    let result = `
// ===== FUNCTION DECLARATION =====
function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("JavaScript"));
Output: Hello, JavaScript!

// ===== ARROW FUNCTION =====
const add = (a, b) => a + b;

console.log(add(5, 3));
Output: 8

// ===== FUNCTION WITH OBJECTS =====
const calculateArea = (width, height) => width * height;

console.log(calculateArea(10, 5));
Output: 50

// ===== FUNCTION RETURNING OBJECT =====
const createUser = (name, age) => {
    return { name: name, age: age, role: 'developer' };
};

const user = createUser("Angat", 25);
console.log(user);
Output: { name: 'Angat', age: 25, role: 'developer' }

// ===== HIGHER ORDER FUNCTION =====
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);

console.log(doubled);
Output: [2, 4, 6, 8, 10]
    `.trim();
    
    content.textContent = result;
    output.style.display = 'block';
}

function increment() {
    counterValue++;
    updateCounter();
}

function decrement() {
    counterValue--;
    updateCounter();
}

function resetCounter() {
    counterValue = 0;
    updateCounter();
}

function updateCounter() {
    const counterElement = document.getElementById('counter');
    if (counterElement) {
        counterElement.textContent = counterValue;
        // Add a quick animation effect
        counterElement.style.transition = 'all 0.2s ease';
        counterElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counterElement.style.transform = 'scale(1)';
        }, 100);
    }
}

// ========================================
// FULL STACK DEMO
// ========================================

function demonstrateFullStackFlow() {
    const demo = document.getElementById('fullStackDemo');
    const explanation = document.getElementById('flowExplanation');
    
    if (demo && demo.style.display === 'none') {
        demo.style.display = 'block';
        if (explanation) explanation.style.display = 'block';
    } else if (demo) {
        demo.style.display = 'none';
        if (explanation) explanation.style.display = 'none';
    }
}

// ========================================
// SMOOTH SCROLL BEHAVIOR
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// SCROLL ANIMATION FOR ELEMENTS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and content sections
document.querySelectorAll('.card, .content-grid, .demo-section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', function(event) {
    // Alt + H: Go to Home
    if (event.altKey && event.key === 'h') {
        window.location.href = 'index.html';
    }
    // Alt + F: Go to Full Stack
    if (event.altKey && event.key === 'f') {
        window.location.href = 'fullstack.html';
    }
});

// ========================================
// FOOTER CURRENT YEAR
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        const year = new Date().getFullYear();
        const text = footerText.textContent;
        if (text.includes('2024')) {
            footerText.textContent = text.replace('2024', year);
        }
    }
});

// ========================================
// RESPONSIVE NAVIGATION MENU
// ========================================

function setupResponsiveNav() {
    const navMenu = document.querySelector('.nav-menu');
    const navContainer = document.querySelector('.nav-container');
    
    // Add mobile menu toggle (if needed)
    if (window.innerWidth <= 768) {
        // Mobile-specific behavior can be added here
    }
    
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navMenu.style.display = 'flex';
        }
    });
}

setupResponsiveNav();

// ========================================
// UTILITY FUNCTIONS
// ========================================

function logPageInfo() {
    console.log('📄 Page:', window.location.pathname);
    console.log('🌐 Host:', window.location.host);
    console.log('⏰ Time:', new Date().toLocaleString());
}

// Log page info on load (useful for debugging)
window.addEventListener('load', logPageInfo);

// ========================================
// ACCESSIBILITY IMPROVEMENTS
// ========================================

// Ensure keyboard navigation works properly
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        // Close any open modals or menus if needed
    }
});

// Add focus styles for better keyboard navigation
const style = document.createElement('style');
style.textContent = `
    *:focus {
        outline: 2px solid var(--accent-color);
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Lazy load images when they come into view
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========================================
// CONSOLE WELCOME MESSAGE
// ========================================

console.log('%c🎓 Welcome to the Full Stack Development Portfolio!', 'font-size: 16px; color: #00d4ff; font-weight: bold;');
console.log('%cThis portfolio demonstrates HTML, CSS, Bootstrap, and JavaScript', 'font-size: 12px; color: #ff006e;');
console.log('%cTake a look around and explore each section!', 'font-size: 12px; color: #4ade80;');

// ========================================
// CONTACT FORM HANDLER
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const contactStatus = document.getElementById('contactStatus');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        if (!name || !email || !message) {
            if (contactStatus) {
                contactStatus.style.display = 'block';
                contactStatus.style.color = getComputedStyle(document.documentElement).getPropertyValue('--warning') || '#fbbf24';
                contactStatus.textContent = 'Please fill in all fields.';
            }
            return;
        }

        // Simulate sending the message (no backend). Show success message and clear form.
        if (contactStatus) {
            contactStatus.style.display = 'block';
            contactStatus.style.color = getComputedStyle(document.documentElement).getPropertyValue('--success') || '#4ade80';
            contactStatus.textContent = 'Thanks, ' + (name.split(' ')[0] || name) + '! Your message has been sent.';
        }
        contactForm.reset();

        setTimeout(() => {
            if (contactStatus) contactStatus.style.display = 'none';
        }, 5000);
    });
});
