document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileMenu();
    initScheduleFilter();
    initScrollAnimations();
    initTestimonialSlider();
});

/* ==========================================================
   1. NAVIGATION & STICKY GLASS NAVBAR
   ========================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                const navLinks = document.getElementById('nav-links');
                const menuToggle = document.getElementById('menu-toggle');
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    menuToggle.classList.remove('active');
                }

                // Smooth scroll offset for sticky header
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
}

/* ==========================================================
   2. MOBILE DRAWER NAVIGATION MENU
   ========================================================== */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
}

/* ==========================================================
   3. WEEKLY SCHEDULE TAB FILTERING
   ========================================================== */
// Schedule data representation per category.
// Timetable columns represent Day name and cell content for visual ease.
const scheduleData = {
    classes: {
        Monday: [
            { time: "9:00am - 10:30am", name: "Personal Training", coach: "Alex Rivera", room: "Studio A" },
            { time: "4:00pm - 5:30pm", name: "HIIT Session", coach: "Sarah Jenkins", room: "Studio B" }
        ],
        Tuesday: [
            { time: "10:00am - 11:30am", name: "Fitness Coaching", coach: "Marcus Chen", room: "Open Gym" },
            { time: "6:00pm - 7:30pm", name: "Strength Training", coach: "John Miller", room: "Power Zone" }
        ],
        Wednesday: [
            { time: "9:00am - 10:30am", name: "Crossfit WOD", coach: "Coach Davis", room: "Box X" },
            { time: "4:00pm - 5:30pm", name: "HIIT Workout", coach: "Sarah Jenkins", room: "Studio B" }
        ],
        Thursday: [
            { time: "10:00am - 11:30am", name: "Strength Drill", coach: "John Miller", room: "Power Zone" },
            { time: "6:00pm - 7:30pm", name: "Cardio Kick", coach: "Alex Rivera", room: "Studio A" }
        ],
        Friday: [
            { time: "9:00am - 10:30am", name: "HIIT Workout", coach: "Sarah Jenkins", room: "Studio B" },
            { time: "4:00pm - 5:30pm", name: "Personal Training", coach: "Alex Rivera", room: "Studio A" }
        ],
        Saturday: [
            { time: "10:00am - 12:00pm", name: "Powerlifting", coach: "John Miller", room: "Power Zone" },
            { time: "3:00pm - 5:00pm", name: "Crossfit Class", coach: "Coach Davis", room: "Box X" }
        ]
    },
    cardio: {
        Monday: [
            { time: "10:00am - 11:30am", name: "Treadmill Sprint", coach: "Alex Rivera", room: "Cardio Deck" }
        ],
        Tuesday: [
            { time: "4:00pm - 5:30pm", name: "Rowing Conditioning", coach: "Marcus Chen", room: "Cardio Zone" }
        ],
        Wednesday: [
            { time: "10:00am - 11:30am", name: "Spin Class", coach: "Sarah Jenkins", room: "Spin Studio" }
        ],
        Thursday: [
            { time: "4:00pm - 5:30pm", name: "Stairmaster Burn", coach: "Alex Rivera", room: "Cardio Deck" }
        ],
        Friday: [
            { time: "10:00am - 11:30am", name: "Spin & Sprint", coach: "Sarah Jenkins", room: "Spin Studio" }
        ],
        Saturday: [
            { time: "9:00am - 10:30am", name: "Endurance Run", coach: "Marcus Chen", room: "Track" }
        ]
    },
    hiit: {
        Monday: [
            { time: "4:00pm - 5:30pm", name: "Tabata Extreme", coach: "Sarah Jenkins", room: "Studio B" }
        ],
        Tuesday: [
            { time: "9:00am - 10:30am", name: "AMRAP Challenge", coach: "Coach Davis", room: "Box X" }
        ],
        Wednesday: [
            { time: "4:00pm - 5:30pm", name: "MetCon Rush", coach: "Sarah Jenkins", room: "Studio B" }
        ],
        Thursday: [
            { time: "9:00am - 10:30am", name: "Core Blaster HIIT", coach: "Alex Rivera", room: "Studio B" }
        ],
        Friday: [
            { time: "4:00pm - 5:30pm", name: "Full Body Shred", coach: "Sarah Jenkins", room: "Studio B" }
        ],
        Saturday: [
            { time: "11:00am - 12:30pm", name: "Weekend HIIT Blast", coach: "Sarah Jenkins", room: "Studio B" }
        ]
    },
    bodybuilding: {
        Monday: [
            { time: "6:00pm - 7:30pm", name: "Hypertrophy Chest", coach: "John Miller", room: "Power Zone" }
        ],
        Tuesday: [
            { time: "6:00pm - 7:30pm", name: "Hypertrophy Back", coach: "John Miller", room: "Power Zone" }
        ],
        Wednesday: [
            { time: "6:00pm - 7:30pm", name: "Hypertrophy Legs", coach: "John Miller", room: "Power Zone" }
        ],
        Thursday: [
            { time: "6:00pm - 7:30pm", name: "Shoulders & Arms", coach: "John Miller", room: "Power Zone" }
        ],
        Friday: [
            { time: "6:00pm - 7:30pm", name: "Power Sculpt", coach: "John Miller", room: "Power Zone" }
        ],
        Saturday: [
            { time: "2:00pm - 3:30pm", name: "Pose & Burn", coach: "John Miller", room: "Power Zone" }
        ]
    },
    crossfit: {
        Monday: [
            { time: "8:00am - 9:30am", name: "Crossfit WOD 1", coach: "Coach Davis", room: "Box X" }
        ],
        Tuesday: [
            { time: "2:00pm - 3:30pm", name: "Barbell Cycling", coach: "Coach Davis", room: "Box X" }
        ],
        Wednesday: [
            { time: "8:00am - 9:30am", name: "Crossfit WOD 2", coach: "Coach Davis", room: "Box X" }
        ],
        Thursday: [
            { time: "2:00pm - 3:30pm", name: "Gymnastics Skill", coach: "Coach Davis", room: "Box X" }
        ],
        Friday: [
            { time: "8:00am - 9:30am", name: "Crossfit Hero WOD", coach: "Coach Davis", room: "Box X" }
        ],
        Saturday: [
            { time: "10:00am - 11:30am", name: "Team WOD", coach: "Coach Davis", room: "Box X" }
        ]
    }
};

function initScheduleFilter() {
    const tabs = document.querySelectorAll('.schedule-tab');
    const tableBody = document.getElementById('schedule-table-body');
    
    if (!tableBody) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            const category = tab.dataset.category;
            renderSchedule(category);
        });
    });

    // Render default category
    renderSchedule('classes');
}

function renderSchedule(category) {
    const tableBody = document.getElementById('schedule-table-body');
    const data = scheduleData[category];
    
    // Smooth transition
    tableBody.style.opacity = 0;
    
    setTimeout(() => {
        tableBody.innerHTML = '';
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        
        days.forEach(day => {
            const tr = document.createElement('tr');
            
            // Day column
            const tdDay = document.createElement('td');
            tdDay.className = 'day-cell';
            tdDay.innerText = day;
            tr.appendChild(tdDay);
            
            // Class content column
            const tdContent = document.createElement('td');
            tdContent.className = 'content-cell';
            
            const sessions = data[day] || [];
            if (sessions.length > 0) {
                sessions.forEach(sess => {
                    const card = document.createElement('div');
                    card.className = 'schedule-card';
                    card.innerHTML = `
                        <div class="card-time">${sess.time}</div>
                        <div class="card-title">${sess.name}</div>
                        <div class="card-details">
                            <span class="card-coach"><i class="far fa-user"></i> ${sess.coach}</span>
                            <span class="card-room"><i class="fas fa-map-marker-alt"></i> ${sess.room}</span>
                        </div>
                    `;
                    tdContent.appendChild(card);
                });
            } else {
                tdContent.innerHTML = `<div class="empty-cell">Rest Day / Free Workouts</div>`;
            }
            
            tr.appendChild(tdContent);
            tableBody.appendChild(tr);
        });
        
        tableBody.style.opacity = 1;
    }, 200);
}

/* ==========================================================
   4. ANIMATE ON SCROLL (PROGRESS BARS & TRANSITIONS)
   ========================================================== */
function initScrollAnimations() {
    // 1. Progress Bars Animation
    const statsSection = document.getElementById('experience');
    const progressBars = document.querySelectorAll('.progress-fill');
    
    if (statsSection && progressBars.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        const targetVal = bar.getAttribute('data-progress');
                        bar.style.width = targetVal + '%';
                    });
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        observer.observe(statsSection);
    }

    // 2. Generic Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        revealElements.forEach(el => revealObserver.observe(el));
    }
}

/* ==========================================================
   5. INTERACTIVE TESTIMONIAL SLIDER
   ========================================================== */
function initTestimonialSlider() {
    const track = document.getElementById('slider-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (!track || slides.length === 0 || !dotsContainer) return;
    
    let currentIndex = 0;
    let slideInterval;
    const intervalTime = 6000; // 6 seconds auto-rotate

    // Clear existing dots
    dotsContainer.innerHTML = '';

    // Create dots dynamically
    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
        dot.addEventListener('click', () => {
            goToSlide(idx);
            resetAutoPlay();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    function goToSlide(index) {
        // Handle boundary wraps
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;

        track.style.transform = `translateX(-${index * 100}%)`;
        
        // Update active classes
        slides[currentIndex].classList.remove('active');
        dots[currentIndex].classList.remove('active');
        
        currentIndex = index;
        
        slides[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }

    function startAutoPlay() {
        slideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, intervalTime);
    }

    function resetAutoPlay() {
        clearInterval(slideInterval);
        startAutoPlay();
    }

    // Initialize state
    slides[0].classList.add('active');
    startAutoPlay();

    // Pause auto-play on hover
    track.addEventListener('mouseenter', () => clearInterval(slideInterval));
    track.addEventListener('mouseleave', () => startAutoPlay());
}
