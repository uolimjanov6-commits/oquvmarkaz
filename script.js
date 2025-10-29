// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');
const courseModal = document.getElementById('courseModal');
const modalContent = document.getElementById('courseDetailContent');
const closeModal = document.querySelector('.close');
const loadingSpinner = document.getElementById('loadingSpinner');
const successMessage = document.getElementById('successMessage');

// Courses data
const courses = [
    {
        id: 'web-development',
        title: 'Web Development',
        description: 'Zamonaviy web saytlar va ilovalar yaratishni o\'rganing. HTML, CSS, JavaScript va frameworklar.',
        duration: '6 oy',
        price: '1,500,000 so\'m',
        icon: 'fas fa-code',
        color: '#667eea',
        details: {
            overview: 'Bu kurs orqali siz professional web dasturchi bo\'lish uchun kerakli barcha bilimlarni olasiz.',
            modules: [
                'HTML5 va CSS3 asoslari',
                'JavaScript dasturlash',
                'React.js framework',
                'Node.js va Express.js',
                'MongoDB ma\'lumotlar bazasi',
                'Git va GitHub',
                'Deployment va hosting'
            ],
            requirements: 'Boshlang\'ich kompyuter bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'mobile-development',
        title: 'Mobile Development',
        description: 'iOS va Android ilovalar yaratishni o\'rganing. React Native va Flutter.',
        duration: '8 oy',
        price: '2,000,000 so\'m',
        icon: 'fas fa-mobile-alt',
        color: '#764ba2',
        details: {
            overview: 'Mobile ilovalar yaratish bo\'yicha to\'liq kurs. iOS va Android platformalar uchun ilovalar.',
            modules: [
                'React Native asoslari',
                'Flutter dasturlash',
                'Mobile UI/UX dizayn',
                'API integratsiyasi',
                'App Store va Google Play',
                'Performance optimizatsiyasi',
                'Testing va debugging'
            ],
            requirements: 'JavaScript bilimi tavsiya etiladi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        description: 'Zamonaviy dizayn tamoyillari va foydalanuvchi tajribasini yaxshilash.',
        duration: '4 oy',
        price: '1,200,000 so\'m',
        icon: 'fas fa-paint-brush',
        color: '#ff6b6b',
        details: {
            overview: 'Professional UI/UX dizayner bo\'lish uchun kerakli barcha ko\'nikmalar.',
            modules: [
                'Dizayn tamoyillari',
                'Adobe XD va Figma',
                'User Experience (UX)',
                'Prototyping',
                'Color theory va typography',
                'Responsive design',
                'Design systems'
            ],
            requirements: 'Yaratuvchilik qobiliyati',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'python-programming',
        title: 'Python Programming',
        description: 'Python dasturlash tilini o\'rganing. Data Science va AI uchun asos.',
        duration: '5 oy',
        price: '1,300,000 so\'m',
        icon: 'fas fa-python',
        color: '#059669',
        details: {
            overview: 'Python dasturlash tilining to\'liq kursi. Data Science va AI sohasida ishlash uchun.',
            modules: [
                'Python asoslari',
                'Data structures va algorithms',
                'OOP (Object-Oriented Programming)',
                'Data Science va Pandas',
                'Machine Learning asoslari',
                'Web development (Django/Flask)',
                'API development'
            ],
            requirements: 'Boshlang\'ich kompyuter bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'javascript',
        title: 'JavaScript',
        description: 'JavaScript dasturlash tilini chuqur o\'rganing. Frontend va Backend development.',
        duration: '6 oy',
        price: '1,400,000 so\'m',
        icon: 'fab fa-js-square',
        color: '#f7df1e',
        details: {
            overview: 'JavaScript dasturlash tilining to\'liq kursi. Modern JavaScript va ES6+.',
            modules: [
                'JavaScript asoslari',
                'ES6+ features',
                'DOM manipulation',
                'Async programming',
                'Node.js va npm',
                'Frameworks (React, Vue, Angular)',
                'Testing va debugging'
            ],
            requirements: 'HTML va CSS bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'react',
        title: 'React Development',
        description: 'React.js framework\'ini o\'rganing. Modern web ilovalar yarating.',
        duration: '4 oy',
        price: '1,600,000 so\'m',
        icon: 'fab fa-react',
        color: '#61dafb',
        details: {
            overview: 'React.js framework\'ining chuqur o\'rganilishi. Modern web development.',
            modules: [
                'React asoslari',
                'Components va Props',
                'State va Lifecycle',
                'Hooks (useState, useEffect)',
                'Routing (React Router)',
                'State Management (Redux)',
                'Testing va deployment'
            ],
            requirements: 'JavaScript bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'node-js',
        title: 'Node.js',
        description: 'Server-side JavaScript development. Backend API\'lar yarating.',
        duration: '5 oy',
        price: '1,700,000 so\'m',
        icon: 'fab fa-node-js',
        color: '#68a063',
        details: {
            overview: 'Node.js va Express.js yordamida backend dasturlar yaratish.',
            modules: [
                'Node.js asoslari',
                'Express.js framework',
                'RESTful API development',
                'Database integration',
                'Authentication va Authorization',
                'WebSocket va Real-time',
                'Deployment va scaling'
            ],
            requirements: 'JavaScript bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'database',
        title: 'Database Management',
        description: 'Ma\'lumotlar bazasi dizayni va boshqaruvi. SQL va NoSQL.',
        duration: '3 oy',
        price: '1,000,000 so\'m',
        icon: 'fas fa-database',
        color: '#8b5cf6',
        details: {
            overview: 'Ma\'lumotlar bazasi dizayni va boshqaruvi bo\'yicha to\'liq kurs.',
            modules: [
                'Database asoslari',
                'SQL va MySQL',
                'PostgreSQL',
                'MongoDB (NoSQL)',
                'Database design',
                'Performance optimization',
                'Backup va recovery'
            ],
            requirements: 'Boshlang\'ich kompyuter bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'cybersecurity',
        title: 'Cybersecurity',
        description: 'Kiberxavfsizlik asoslari. Tizimlarni himoya qilishni o\'rganing.',
        duration: '6 oy',
        price: '1,800,000 so\'m',
        icon: 'fas fa-shield-alt',
        color: '#dc2626',
        details: {
            overview: 'Kiberxavfsizlik sohasida professional bo\'lish uchun kerakli bilimlar.',
            modules: [
                'Kiberxavfsizlik asoslari',
                'Network security',
                'Ethical hacking',
                'Penetration testing',
                'Incident response',
                'Security policies',
                'Compliance va regulations'
            ],
            requirements: 'Network va system bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    },
    {
        id: 'digital-marketing',
        title: 'Digital Marketing',
        description: 'Raqamli marketing strategiyalari. SEO, SMM va Google Ads.',
        duration: '4 oy',
        price: '1,100,000 so\'m',
        icon: 'fas fa-chart-line',
        color: '#10b981',
        details: {
            overview: 'Raqamli marketing sohasida professional bo\'lish uchun to\'liq kurs.',
            modules: [
                'Digital marketing asoslari',
                'SEO (Search Engine Optimization)',
                'Social Media Marketing',
                'Google Ads va Facebook Ads',
                'Content marketing',
                'Email marketing',
                'Analytics va reporting'
            ],
            requirements: 'Internet va social media bilimi',
            certificate: 'Ha, kurs tugagach sertifikat beriladi'
        }
    }
];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCourses();
    initializeContactForm();
    initializeAnimations();
    initializeCounter();
    initializeModal();
});

// Navigation functionality
function initializeNavigation() {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize courses
function initializeCourses() {
    const coursesGrid = document.querySelector('.courses-grid');
    
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

// Create course card
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card animate-on-scroll';
    card.innerHTML = `
        <div class="course-image" style="background: ${course.color}">
            <i class="${course.icon}"></i>
        </div>
        <div class="course-content">
            <h3 class="course-title">${course.title}</h3>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span class="course-duration">${course.duration}</span>
                <span class="course-price">${course.price}</span>
            </div>
            <button class="course-btn" onclick="openCourseModal('${course.id}')">
                <i class="fas fa-info-circle"></i>
                Kurs Haqida
            </button>
        </div>
    `;
    return card;
}

// Open course modal
function openCourseModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    modalContent.innerHTML = `
        <div class="course-detail">
            <div class="course-detail-header" style="background: ${course.color}">
                <i class="${course.icon}"></i>
                <h2>${course.title}</h2>
            </div>
            <div class="course-detail-content">
                <div class="course-overview">
                    <h3>Kurs Haqida</h3>
                    <p>${course.details.overview}</p>
                </div>
                
                <div class="course-info">
                    <div class="info-item">
                        <i class="fas fa-clock"></i>
                        <span>Davomiyligi: ${course.duration}</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-money-bill-wave"></i>
                        <span>Narxi: ${course.price}</span>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-certificate"></i>
                        <span>${course.details.certificate}</span>
                    </div>
                </div>

                <div class="course-modules">
                    <h3>Kurs Modullari</h3>
                    <ul>
                        ${course.details.modules.map(module => `<li>${module}</li>`).join('')}
                    </ul>
                </div>

                <div class="course-requirements">
                    <h3>Talablar</h3>
                    <p>${course.details.requirements}</p>
                </div>

                <div class="course-actions">
                    <button class="btn btn-primary" onclick="contactAboutCourse('${course.id}')">
                        <i class="fas fa-phone"></i>
                        Adminlar bilan Bog'lanish
                    </button>
                    <button class="btn btn-secondary" onclick="closeCourseModal()">
                        <i class="fas fa-times"></i>
                        Yopish
                    </button>
                </div>
            </div>
        </div>
    `;

    courseModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close course modal
function closeCourseModal() {
    courseModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize modal
function initializeModal() {
    closeModal.addEventListener('click', closeCourseModal);
    
    window.addEventListener('click', function(event) {
        if (event.target === courseModal) {
            closeCourseModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && courseModal.style.display === 'block') {
            closeCourseModal();
        }
    });
}

// Contact about specific course
function contactAboutCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        // Pre-fill the contact form with course information
        const courseSelect = document.getElementById('course');
        if (courseSelect) {
            courseSelect.value = courseId;
        }
        
        // Close modal and scroll to contact form
        closeCourseModal();
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize contact form
function initializeContactForm() {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show loading spinner
        loadingSpinner.style.display = 'block';
        
        try {
            // Try to send to backend first
            const result = await sendToBackend(data);
            
            if (result.success) {
                showSuccessMessage();
                contactForm.reset();
            } else {
                throw new Error(result.message || 'Server error');
            }
            
        } catch (error) {
            console.error('Error submitting form:', error);
            
            // Fallback to localStorage
            try {
                await saveToLocalStorage(data);
                showSuccessMessage();
                contactForm.reset();
                console.log('Data saved locally as fallback');
            } catch (fallbackError) {
                console.error('Fallback also failed:', fallbackError);
                alert('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
            }
        } finally {
            // Hide loading spinner
            loadingSpinner.style.display = 'none';
        }
    });
}

// Send data to backend API
async function sendToBackend(data, endpoint = '/api/submit-course') {
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error('Server error');
        }
        
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Error sending to backend:', error);
        throw error;
    }
}

// Fallback: Save to localStorage if backend is not available
async function saveToLocalStorage(data) {
    const submissions = JSON.parse(localStorage.getItem('courseSubmissions') || '[]');
    submissions.push({
        ...data,
        timestamp: new Date().toISOString(),
        id: Date.now()
    });
    localStorage.setItem('courseSubmissions', JSON.stringify(submissions));
    
    console.log('Data saved to localStorage as fallback');
}

// Show success message
function showSuccessMessage() {
    successMessage.style.display = 'block';
    
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
}

// Initialize animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Initialize counter animation
function initializeCounter() {
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Animate counter
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Add course detail styles
const courseDetailStyles = `
.course-detail-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 2rem;
    text-align: center;
    border-radius: 15px 15px 0 0;
}

.course-detail-header i {
    font-size: 3rem;
    margin-bottom: 1rem;
    display: block;
}

.course-detail-header h2 {
    font-size: 2rem;
    font-weight: 700;
}

.course-detail-content {
    padding: 2rem;
}

.course-overview {
    margin-bottom: 2rem;
}

.course-overview h3 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 1.3rem;
}

.course-overview p {
    color: #666;
    line-height: 1.6;
}

.course-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
}

.info-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem;
    background: #f8fafc;
    border-radius: 10px;
}

.info-item i {
    color: #6366f1;
    font-size: 1.2rem;
}

.course-modules h3 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 1.3rem;
}

.course-modules ul {
    list-style: none;
    padding: 0;
}

.course-modules li {
    padding: 0.5rem 0;
    border-bottom: 1px solid #e5e7eb;
    position: relative;
    padding-left: 1.5rem;
}

.course-modules li:before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #059669;
    font-weight: bold;
}

.course-requirements {
    margin-bottom: 2rem;
}

.course-requirements h3 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 1.3rem;
}

.course-requirements p {
    color: #666;
    line-height: 1.6;
}

.course-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
}

@media (max-width: 768px) {
    .course-info {
        grid-template-columns: 1fr;
    }
    
    .course-actions {
        flex-direction: column;
    }
}
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = courseDetailStyles;
document.head.appendChild(styleSheet);

// Utility functions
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

// Handle window resize
window.addEventListener('resize', debounce(() => {
    // Recalculate animations on resize
    if (window.innerWidth <= 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}, 250));

// Add scroll effect to navbar
window.addEventListener('scroll', debounce(() => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}, 10));

// Add loading animation to page
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Error handling
window.addEventListener('error', (event) => {
    console.error('JavaScript error:', event.error);
});

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
