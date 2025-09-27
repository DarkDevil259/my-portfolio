// DOM Elements
const body = document.querySelector('body');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const skillBars = document.querySelectorAll('.skill-per');
const form = document.getElementById('contactForm');
const yearSpan = document.getElementById('year');
const loader = document.querySelector('.loader-wrapper');
const scrollProgress = document.querySelector('.scroll-progress');
const animatedBg = document.querySelector('.animated-bg');

// Loader
if (loader) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('loader-hidden');
        }, 1000);
    });
}

// Scroll Progress Bar
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / totalHeight) * 100;
        scrollProgress.style.width = progress + '%';
    });
}

// Typing Animation
document.addEventListener('DOMContentLoaded', function () {
    const options = {
        strings: ['Video ', 'SEO Analyst', 'MERN Stack Developer', 'Digital Marketer'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 1500,
        startDelay: 1000,
        loop: true
    };

    if (document.querySelector('.typed-text') && typeof Typed !== "undefined") {
        new Typed('.typed-text', options);
    }
});

// Set current year in footer
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    if (hamburger && navMenu) {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.classList.toggle('no-scroll'); // Prevent scrolling when menu is open
    }
}

if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when clicking on a nav link
if (navLinks.length > 0 && hamburger) {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Theme Toggle
function toggleTheme() {
    if (!body) return;
    if (body.classList.contains('light-mode')) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
    }
}

// Check for saved theme preference
function loadTheme() {
    if (!body) return;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
    loadTheme();
}

// Animate skill bars when in viewport
function animateSkillBars() {
    document.querySelectorAll('.skill-circle-progress').forEach(circle => {
        const percent = parseInt(circle.getAttribute('data-percent'));
        const radius = circle.getAttribute('r');
        const circumference = 2 * Math.PI * radius;

        const offset = circumference - (percent / 100) * circumference;

        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;

        setTimeout(() => {
            circle.style.strokeDashoffset = offset;
        }, 100);
    });
}

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateSkillBars, 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(skillsSection);
}

// Active nav link on scroll
function highlightNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// Form validation
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        let isValid = true;
        const formElements = form.elements;

        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });

        for (let i = 0; i < formElements.length; i++) {
            const element = formElements[i];

            if (element.hasAttribute('required') && element.value.trim() === '') {
                const errorMessage = element.nextElementSibling;
                if (errorMessage) {
                    errorMessage.textContent = 'This field is required';
                    errorMessage.style.display = 'block';
                }
                isValid = false;
            }

            if (element.type === 'email' && element.value.trim() !== '') {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(element.value)) {
                    const errorMessage = element.nextElementSibling;
                    if (errorMessage) {
                        errorMessage.textContent = 'Please enter a valid email address';
                        errorMessage.style.display = 'block';
                    }
                    isValid = false;
                }
            }
        }

        if (isValid) {
            alert('Form submitted successfully!');
            form.reset();
        }
    });
}

// Reveal animations
const revealSections = document.querySelectorAll('.section');
if (revealSections.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealSections.forEach(section => {
        revealObserver.observe(section);
    });
}

// Project Filters
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });
}

// Testimonials
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');
const prevArrow = document.querySelector('.prev-arrow');
const nextArrow = document.querySelector('.next-arrow');

let currentTestimonial = 0;

function showTestimonial(index) {
    if (testimonials.length === 0 || dots.length === 0) return;

    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    testimonials[index].classList.add('active');
    dots[index].classList.add('active');

    currentTestimonial = index;
}

if (dots.length > 0) {
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            showTestimonial(index);
        });
    });
}

if (prevArrow) {
    prevArrow.addEventListener('click', () => {
        const newIndex = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(newIndex);
    });
}

if (nextArrow) {
    nextArrow.addEventListener('click', () => {
        const newIndex = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(newIndex);
    });
}

let testimonialInterval;
function startTestimonialInterval() {
    if (testimonials.length === 0) return;
    testimonialInterval = setInterval(() => {
        const newIndex = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(newIndex);
    }, 5000);
}
function stopTestimonialInterval() {
    clearInterval(testimonialInterval);
}
startTestimonialInterval();

const testimonialsContainer = document.querySelector('.testimonials-container');
if (testimonialsContainer) {
    testimonialsContainer.addEventListener('mouseenter', stopTestimonialInterval);
    testimonialsContainer.addEventListener('mouseleave', startTestimonialInterval);
}

// Animated Background
if (animatedBg) {
    const ctx = animatedBg.getContext('2d');
    let particles = [];
    const particleCount = 100;

    function resizeCanvas() {
        animatedBg.width = window.innerWidth;
        animatedBg.height = window.innerHeight;
    }

    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * animatedBg.width,
                y: Math.random() * animatedBg.height,
                radius: Math.random() * 2 + 1,
                color: 'rgba(255, 255, 255, 0.5)',
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, animatedBg.width, animatedBg.height);

        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0 || particle.x > animatedBg.width) {
                particle.speedX = -particle.speedX;
            }

            if (particle.y < 0 || particle.y > animatedBg.height) {
                particle.speedY = -particle.speedY;
            }
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 - distance / 600})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(drawParticles);
    }

    function initAnimatedBg() {
        resizeCanvas();
        createParticles();
        drawParticles();
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });

    initAnimatedBg();
}

// Achievements Counter
function countUp(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const count = parseInt(element.innerText);
    const increment = target / 50;

    if (count < target) {
        element.innerText = Math.ceil(count + increment);
        setTimeout(() => countUp(element), 50);
    } else {
        element.innerText = target;
    }
}

const achievementValues = document.querySelectorAll('.achievement-value');
const achievementsSection = document.querySelector('.achievements-section');
if (achievementValues.length > 0 && achievementsSection) {
    const achievementsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                achievementValues.forEach(value => {
                    setTimeout(() => {
                        countUp(value);
                    }, 400);
                });
                achievementsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    achievementsObserver.observe(achievementsSection);
}

// Business Card Download
document.addEventListener('DOMContentLoaded', function () {
    const downloadCardBtn = document.querySelector('.download-card');

    if (downloadCardBtn) {
        downloadCardBtn.addEventListener('click', function (e) {
            e.preventDefault();

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            canvas.width = 1050;
            canvas.height = 600;

            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradient.addColorStop(0, '#2563eb');
            gradient.addColorStop(1, '#1e3a8a');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(canvas.width / 2, 180, 60, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#2563eb';
            ctx.font = 'bold 70px Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('TT', canvas.width / 2, 180);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 60px Arial, sans-serif';
            ctx.fillText('Thavasiva', canvas.width / 2, 320);

            ctx.font = '30px Arial, sans-serif';
            ctx.fillText('Fullstack Developer', canvas.width / 2, 380);

            ctx.font = '25px Arial, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('Email: thavasiva2004@gmail.com', 100, 450);
            ctx.fillText('Phone: +91 936000000', 100, 490);
            ctx.fillText('Location: Chennai, Tamil Nadu', 100, 530);
            ctx.fillText('Website: www.celite.in', 100, 570);

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(canvas.width - 200, 520, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(canvas.width - 150, 520, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(canvas.width - 100, 520, 20, 0, Math.PI * 2);
            ctx.fill();

            const dataURL = canvas.toDataURL('image/png');

            const downloadLink = document.createElement('a');
            downloadLink.href = dataURL;
            downloadLink.download = 'thavasiva_business_card.png';
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        });
    }
});

// Timeline Animations
const timelineItems = document.querySelectorAll('.timeline-item');

if (timelineItems.length > 0) {
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, 200);
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';

        if (index % 2 === 0) {
            item.style.transform = 'translateX(-50px)';
        } else {
            item.style.transform = 'translateX(50px)';
        }

        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        timelineObserver.observe(item);
    });
}
