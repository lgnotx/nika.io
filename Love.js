// ================================
// ROMANTIC BIRTHDAY WEBSITE JS
// ================================

// Global variables
let backgroundMusic;
let isMusicPlaying = false;
let birthdayDate = null;
let countdownInterval;
let moreReasonsVisible = false;

// Additional reasons for the "Why I Love You" section
const additionalReasons = [
    { number: 9, text: "Your beautiful eyes that see the good in everything 👀" },
    { number: 10, text: "The way you make me feel like the luckiest person alive 🍀" },
    { number: 11, text: "Your incredible cooking that fills my heart and stomach ❤️" },
    { number: 12, text: "How you dance like nobody's watching 💃" },
    { number: 13, text: "Your midnight conversations that last until sunrise 🌅" },
    { number: 14, text: "The way you scrunch your nose when you laugh 😊" },
    { number: 15, text: "Your passion for life and everything you do 🔥" },
    { number: 16, text: "How you make mundane tasks feel like adventures 🗺️" },
    { number: 17, text: "Your ability to make me smile even on tough days 😊" },
    { number: 18, text: "The way you sing along to every song 🎵" },
    { number: 19, text: "Your incredible strength and resilience 💪" },
    { number: 20, text: "How you believe in me even when I don't believe in myself 🌟" }
];

// ================================
// INITIALIZATION
// ================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeMusic();
    initializeNavigation();
    initializeAnimations();
    initializeAgeCalculator();
    initializeCountdown();
    initializeGallery();
    initializeGuestbook();
    initializeSurprises();
    initializeFloatingHearts();
    initializeScrollAnimations();
    
    // Hide loading screen after 2 seconds
    setTimeout(hideLoadingScreen, 2000);
    
    // Initialize sparkle effects
    createSparkles();
    
    console.log("🎉 Birthday website loaded successfully! 💕");
});

// ================================
// LOADING SCREEN
// ================================

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

// ================================
// NAVIGATION
// ================================

function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = section.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ================================
// BACKGROUND MUSIC
// ================================

function initializeMusic() {
    backgroundMusic = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
    }
    
    // Auto-play music (with user interaction first)
    document.addEventListener('click', function() {
        if (!isMusicPlaying && backgroundMusic) {
            playMusic();
        }
    }, { once: true });
}

function toggleMusic() {
    if (isMusicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    if (backgroundMusic) {
        const playPromise = backgroundMusic.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                isMusicPlaying = true;
                updateMusicButton();
            }).catch(error => {
                console.log("Music autoplay prevented:", error);
            });
        }
    }
}

function pauseMusic() {
    if (backgroundMusic) {
        backgroundMusic.pause();
        isMusicPlaying = false;
        updateMusicButton();
    }
}

function updateMusicButton() {
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle) {
        const icon = musicToggle.querySelector('i');
        if (isMusicPlaying) {
            icon.className = 'fas fa-volume-up';
            musicToggle.setAttribute('title', 'Pause Music');
        } else {
            icon.className = 'fas fa-volume-mute';
            musicToggle.setAttribute('title', 'Play Music');
        }
    }
}

// ================================
// AGE CALCULATOR
// ================================

function initializeAgeCalculator() {
    const birthDateInput = document.getElementById('birthDate');
    
    if (birthDateInput) {
        birthDateInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            if (selectedDate) {
                birthdayDate = selectedDate;
                calculateAge(selectedDate);
                updateCountdown();
            }
        });
    }
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    
    // Adjust for negative days
    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }
    
    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }
    
    // Update display
    document.getElementById('ageYears').textContent = years;
    document.getElementById('ageMonths').textContent = months;
    document.getElementById('ageDays').textContent = days;
    
    // Add celebration effect
    if (years > 0) {
        addCelebrationEffect();
    }
}

function addCelebrationEffect() {
    const ageResult = document.getElementById('ageResult');
    if (ageResult) {
        ageResult.classList.add('love-pulse');
        setTimeout(() => {
            ageResult.classList.remove('love-pulse');
        }, 2000);
    }
}

// ================================
// BIRTHDAY COUNTDOWN
// ================================

function initializeCountdown() {
    // Set a default next birthday (you can modify this)
    const currentYear = new Date().getFullYear();
    let nextBirthday = new Date(currentYear, 11, 25); // December 25th as default
    
    // If birthday has passed this year, set it for next year
    if (nextBirthday < new Date()) {
        nextBirthday.setFullYear(currentYear + 1);
    }
    
    updateCountdownDisplay(nextBirthday);
    startCountdown(nextBirthday);
}

function updateCountdown() {
    if (birthdayDate) {
        const currentYear = new Date().getFullYear();
        let nextBirthday = new Date(currentYear, birthdayDate.getMonth(), birthdayDate.getDate());
        
        // If birthday has passed this year, set it for next year
        if (nextBirthday < new Date()) {
            nextBirthday.setFullYear(currentYear + 1);
        }
        
        updateCountdownDisplay(nextBirthday);
        startCountdown(nextBirthday);
        
        // Update next birthday date display
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        document.getElementById('nextBirthdayDate').textContent = 
            nextBirthday.toLocaleDateString('en-US', options);
    }
}

function startCountdown(targetDate) {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    
    countdownInterval = setInterval(() => {
        updateCountdownDisplay(targetDate);
    }, 1000);
}

function updateCountdownDisplay(targetDate) {
    const now = new Date().getTime();
    const target = targetDate.getTime();
    const difference = target - now;
    
    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    } else {
        // Birthday is today!
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        
        // Show birthday celebration
        showBirthdayCelebration();
    }
}

function showBirthdayCelebration() {
    // Create birthday celebration overlay
    const celebration = document.createElement('div');
    celebration.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 105, 180, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            color: white;
            text-align: center;
            font-family: 'Dancing Script', cursive;
        ">
            <div>
                <h1 style="font-size: 4rem; margin-bottom: 20px;">🎉 IT'S YOUR BIRTHDAY! 🎉</h1>
                <p style="font-size: 2rem;">Happy Birthday, Beautiful! 💕</p>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    margin-top: 30px;
                    padding: 15px 30px;
                    background: #ffd700;
                    border: none;
                    border-radius: 50px;
                    font-size: 1.2rem;
                    cursor: pointer;
                    color: #333;
                    font-weight: 600;
                ">Continue Celebrating! 🎂</button>
            </div>
        </div>
    `;
    document.body.appendChild(celebration);
    
    // Add confetti effect
    createConfetti();
}

// ================================
// PHOTO GALLERY & MODALS
// ================================

function initializeGallery() {
    // Modal functionality is handled by onclick events in HTML
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(Modal);
    if (modal) {
        modal.style.display = 'block';
        modal.classList.add('reveal');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(Modal);
    if (modal) {
        modal.style.display = 'none';
    }
}

// ================================
// VIRTUAL GUESTBOOK
// ================================

function initializeGuestbook() {
    const guestbookForm = document.getElementById('guestbookForm');
    
    if (guestbookForm) {
        guestbookForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('guestName').value;
            const message = document.getElementById('guestMessage').value;
            
            if (name && message) {
                addGuestbookMessage(name, message);
                this.reset();
                
                // Show success animation
                showSuccessMessage("Your message has been added! 💕");
            }
        });
    }
}

function addGuestbookMessage(name, message) {
    const messagesContainer = document.querySelector('.messages-container');
    
    const messageCard = document.createElement('div');
    messageCard.className = 'message-card';
    messageCard.style.opacity = '0';
    messageCard.style.transform = 'translateY(20px)';
    
    messageCard.innerHTML = `
        <div class="message-header">
            <strong>${escapeHtml(name)} 💖</strong>
            <span class="message-date">Just now</span>
        </div>
        <p>"${escapeHtml(message)}"</p>
    `;
    
    messagesContainer.insertBefore(messageCard, messagesContainer.firstChild);
    
    // Animate in
    setTimeout(() => {
        messageCard.style.opacity = '1';
        messageCard.style.transform = 'translateY(0)';
    }, 100);
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ff69b4, #ff1493);
        color: white;
        padding: 20px 40px;
        border-radius: 15px;
        font-size: 1.2rem;
        font-weight: 600;
        z-index: 10000;
        animation: fadeInOut 3s ease-in-out;
    `;
    successDiv.textContent = message;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        document.body.removeChild(successDiv);
    }, 3000);
}

// ================================
// HIDDEN SURPRISES
// ================================

function initializeSurprises() {
    const surpriseBoxes = document.querySelectorAll('.surprise-box');
    
    surpriseBoxes.forEach(box => {
        box.addEventListener('click', function() {
            const surpriseId = this.id;
            openSurpriseModal(surpriseId);
        });
    });
    
    // More reasons button
    const moreReasonsBtn = document.getElementById('moreReasons');
    if (moreReasonsBtn) {
        moreReasonsBtn.addEventListener('click', showMoreReasons);
    }
}

function openSurpriseModal(surpriseId) {
    let modalId;
    
    switch(surpriseId) {
        case 'surprise1':
            modalId = 'surpriseModal1';
            break;
        case 'surprise2':
            modalId = 'surpriseModal2';
            break;
        case 'surprise3':
            modalId = 'surpriseModal3';
            break;
        case 'surprise4':
            modalId = 'surpriseModal4';
            break;
        default:
            return;
    }
    
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        
        // Add entrance animation
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.transform = 'scale(0.8) rotateY(180deg)';
        modalContent.style.opacity = '0';
        
        setTimeout(() => {
            modalContent.style.transform = 'scale(1) rotateY(0deg)';
            modalContent.style.opacity = '1';
        }, 100);
    }
}

function closeSurpriseModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.transform = 'scale(0.8) rotateY(180deg)';
        modalContent.style.opacity = '0';
        
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

function showMoreReasons() {
    const reasonsContainer = document.querySelector('.reasons-container');
    const moreReasonsBtn = document.getElementById('moreReasons');
    
    if (!moreReasonsVisible) {
        // Add more reasons
        additionalReasons.forEach((reason, index) => {
            setTimeout(() => {
                const reasonCard = document.createElement('div');
                reasonCard.className = 'reason-card';
                reasonCard.style.opacity = '0';
                reasonCard.style.transform = 'translateY(30px)';
                
                reasonCard.innerHTML = `
                    <div class="reason-number">${reason.number}</div>
                    <div class="reason-text">${reason.text}</div>
                `;
                
                reasonsContainer.appendChild(reasonCard);
                
                // Animate in
                setTimeout(() => {
                    reasonCard.style.opacity = '1';
                    reasonCard.style.transform = 'translateY(0)';
                }, 100);
            }, index * 200);
        });
        
        moreReasonsBtn.innerHTML = '<i class="fas fa-heart"></i> Show Less Reasons 💕';
        moreReasonsVisible = true;
    } else {
        // Remove additional reasons
        const allReasons = reasonsContainer.querySelectorAll('.reason-card');
        const additionalCards = Array.from(allReasons).slice(8); // Keep first 8
        
        additionalCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    if (card.parentNode) {
                        card.parentNode.removeChild(card);
                    }
                }, 300);
            }, index * 100);
        });
        
        moreReasonsBtn.innerHTML = '<i class="fas fa-heart"></i> Show More Reasons 💕';
        moreReasonsVisible = false;
    }
}

// ================================
// ANIMATIONS & EFFECTS
// ================================

function initializeAnimations() {
    // Add CSS animations class for elements that come into view
    const animatedElements = document.querySelectorAll('.timeline-item, .reason-card, .memory-location');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
    });
}

function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Observe all animatable elements
    const animatableElements = document.querySelectorAll(
        '.timeline-item, .reason-card, .memory-location, .scrapbook-page, ' +
        '.song-item, .photo-item, .surprise-box, .message-card'
    );
    
    animatableElements.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });
}

function initializeFloatingHearts() {
    const heroBackground = document.querySelector('.floating-hearts');
    
    if (heroBackground) {
        setInterval(() => {
            createFloatingHeart();
        }, 2000);
    }
}

function createFloatingHeart() {
    const heroBackground = document.querySelector('.floating-hearts');
    if (!heroBackground) return;
    
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '💕';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    
    heroBackground.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 6000);
}

function createSparkles() {
    const sparkleContainers = document.querySelectorAll('.hero, .surprises');
    
    sparkleContainers.forEach(container => {
        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            
            container.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 2000);
        }, 1000);
    });
}

function createConfetti() {
    const colors = ['#ff69b4', '#ffd700', '#ff1493', '#ffb6c1', '#fff'];
    const confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                border-radius: 50%;
                animation: confettiFall 3s linear forwards;
            `;
            
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 3000);
        }, i * 100);
    }
    
    setTimeout(() => {
        if (confettiContainer.parentNode) {
            confettiContainer.parentNode.removeChild(confettiContainer);
        }
    }, 6000);
}

// Add confetti animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes fadeInOut {
        0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        10%, 90% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
`;
document.head.appendChild(style);

// ================================
// UTILITY FUNCTIONS
// ================================

// Smooth scrolling polyfill for older browsers
function smoothScrollTo(target) {
    const startPosition = window.pageYOffset;
    const targetPosition = target.offsetTop - 80;
    const distance = targetPosition - startPosition;
    const duration = Math.min(Math.abs(distance), 1000);
    let start = null;
    
    function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }
    
    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    requestAnimationFrame(animation);
}

// Add loading states and error handling
function handleImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmY2OWI0Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMThweCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5CZWF1dGlmdWwgTWVtb3J5IOKdpO+4jzwvdGV4dD48L3N2Zz4=';
}

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ================================
// RESPONSIVE BEHAVIOR
// ================================

function handleResize() {
    // Adjust countdown layout on small screens
    const countdownContainer = document.querySelector('.countdown-container');
    if (window.innerWidth < 768 && countdownContainer) {
        countdownContainer.style.gap = '15px';
    } else if (countdownContainer) {
        countdownContainer.style.gap = '40px';
    }
    
    // Adjust navigation
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth > 768 && navMenu) {
        navMenu.classList.remove('active');
    }
}

window.addEventListener('resize', handleResize);

// ================================
// ACCESSIBILITY IMPROVEMENTS
// ================================

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal[style*="block"], .surprise-modal[style*="block"]');
        openModals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
    
    // Navigate with arrow keys in galleries
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('photo-item')) {
            const siblings = Array.from(focusedElement.parentNode.children);
            const currentIndex = siblings.indexOf(focusedElement);
            let nextIndex = e.key === 'ArrowLeft' ? currentIndex - 1 : currentIndex + 1;
            
            if (nextIndex >= 0 && nextIndex < siblings.length) {
                siblings[nextIndex].focus();
            }
        }
    }
});

// Reduce motion for users who prefer it
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable animations for users with motion sensitivity
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
}

// ================================
// ERROR HANDLING & DEBUGGING
// ================================

window.addEventListener('error', function(e) {
    console.error('JavaScript error occurred:', e.error);
    // Gracefully handle errors without breaking the experience
});

// Service Worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// ================================
// FINAL INITIALIZATION
// ================================

console.log("🎂 Happy Birthday Website JavaScript Loaded! 💕");

// Easter egg: Konami code for special surprise
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.length === konamiSequence.length && 
        konamiCode.every((val, i) => val === konamiSequence[i])) {
        
        // Special Easter egg surprise!
        showEasterEggSurprise();
        konamiCode = [];
    }
});

function showEasterEggSurprise() {
    const surprise = document.createElement('div');
    surprise.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #ff69b4, #ffd700);
            color: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            z-index: 10001;
            font-family: 'Dancing Script', cursive;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        ">
            <h2 style="font-size: 2.5rem; margin-bottom: 20px;">🎉 Secret Surprise Unlocked! 🎉</h2>
            <p style="font-size: 1.5rem; margin-bottom: 20px;">You found the hidden Easter egg! 🥚✨</p>
            <p style="font-size: 1.2rem;">You're not just beautiful, you're also clever! 😍</p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                margin-top: 20px;
                padding: 15px 30px;
                background: white;
                border: none;
                border-radius: 50px;
                font-size: 1.1rem;
                cursor: pointer;
                color: #ff1493;
                font-weight: 600;
            ">Aww, Thank You! 💕</button>
        </div>
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
        "></div>
    `;
    
    document.body.appendChild(surprise);
    createConfetti();
}