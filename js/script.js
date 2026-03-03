// ============================================
// BINUZA WEBSITE - MAIN JAVASCRIPT FILE
// All rights preserved - Clean organization
// ============================================



window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.transition = "opacity 0.5s ease";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }, 800); // Adjust time if needed
});

// ============ LOADING SCREEN ============
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            
            // Remove from DOM after animation completes
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 2000);
    }
});

// ============ DOCUMENT READY INIT ============
document.addEventListener('DOMContentLoaded', function() {
    console.log('Binuza website initialized');
    
    // Initialize all components
    initHeader();
    initMobileMenu();
    initCounters();
    initVideoModal();
    initPartnersCounters();
    initWhyChooseCounters();
    initInteractiveTeam();
    initTeamInteraction();
    initMobileMenuFix();
    initVideoPopup();
    initScrollSpy();
});

// ============ HEADER FUNCTIONALITY ============
function initHeader() {
    const header = document.querySelector('.main-header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// ============ MOBILE MENU (Original) ============
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    
    // Open menu
    if (mobileMenuToggle && mobileMenu && mobileMenuOverlay) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close menu with close button
    if (mobileMenuClose && mobileMenu && mobileMenuOverlay) {
        mobileMenuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close menu with overlay click
    if (mobileMenuOverlay && mobileMenu) {
        mobileMenuOverlay.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close menu when clicking on a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenu && mobileMenuOverlay) {
                mobileMenu.classList.remove('active');
                mobileMenuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// ============ BOOTSTRAP OFFCANVAS MENU FIX ============
function initMobileMenuFix() {
    const navLinks = document.querySelectorAll('.offcanvas .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId && targetId !== '#') {
                const offcanvasElement = document.getElementById('mobileMenu');
                
                // Close Bootstrap offcanvas if it exists
                if (typeof bootstrap !== 'undefined' && offcanvasElement) {
                    const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
                    if (offcanvas) {
                        offcanvas.hide();
                    }
                }
                
                // Scroll to section after menu closes
                setTimeout(() => {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // Update active class
                        navLinks.forEach(l => l.classList.remove('active'));
                        this.classList.add('active');
                    }
                }, 300);
            }
        });
    });
}

// ============ SCROLL SPY (Active Navigation) ============
function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav a, .offcanvas .nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============ ANIMATED COUNTER FUNCTION ============
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16); // 60fps
    const hasPercent = element.getAttribute('data-count')?.includes('%') || false;
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (hasPercent ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (hasPercent ? '%' : '');
        }
    }, 16);
}

// ============ HERO SECTION COUNTERS ============
function initCounters() {
    const counters = document.querySelectorAll('.stat-number, .counter-number');
    let countersAnimated = false;
    
    function checkCounters() {
        if (countersAnimated || counters.length === 0) return;
        
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        const rect = heroSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                if (!isNaN(target)) {
                    animateCounter(counter, target);
                }
            });
            countersAnimated = true;
        }
    }
    
    checkCounters();
    window.addEventListener('scroll', checkCounters);
}

// ============ PARTNERS SECTION COUNTERS ============
function initPartnersCounters() {
    const partnerCounters = document.querySelectorAll('.partners-stats .stat-number');
    let partnersCountersAnimated = false;
    
    function checkPartnersCounters() {
        if (partnersCountersAnimated || partnerCounters.length === 0) return;
        
        const partnersSection = document.querySelector('.partners-section');
        if (!partnersSection) return;
        
        const rect = partnersSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
            partnerCounters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                if (!isNaN(target)) {
                    animateCounter(counter, target, 1800);
                }
            });
            partnersCountersAnimated = true;
        }
    }
    
    checkPartnersCounters();
    window.addEventListener('scroll', checkPartnersCounters);
}

// ============ WHY CHOOSE US COUNTERS ============
function initWhyChooseCounters() {
    const whyChooseCounters = document.querySelectorAll('.why-choose-section .counter');
    let whyChooseCountersAnimated = false;
    
    function checkWhyChooseCounters() {
        if (whyChooseCountersAnimated || whyChooseCounters.length === 0) return;
        
        const whyChooseSection = document.querySelector('.why-choose-section');
        if (!whyChooseSection) return;
        
        const rect = whyChooseSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
            whyChooseCounters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                if (!isNaN(target)) {
                    animateCounter(counter, target, 1500);
                }
            });
            whyChooseCountersAnimated = true;
        }
    }
    
    checkWhyChooseCounters();
    window.addEventListener('scroll', checkWhyChooseCounters);
}

// ============ VIDEO MODAL ============
function initVideoModal() {
    const videoBtn = document.querySelector('.btn-secondary');
    if (!videoBtn) return;
    
    // Create modal if it doesn't exist
    if (!document.querySelector('.video-modal-overlay')) {
        const videoModal = document.createElement('div');
        videoModal.innerHTML = `
            <div class="video-modal-overlay">
                <div class="video-modal">
                    <button class="video-close">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="video-container">
                        <iframe src="https://www.youtube.com/embed/8pKjULHzs0s" 
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowfullscreen>
                        </iframe>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(videoModal);
        
        // Add CSS for video modal
        const videoModalCSS = `
            .video-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(11, 20, 35, 0.95);
                z-index: 9999;
                display: none;
                justify-content: center;
                align-items: center;
                backdrop-filter: blur(10px);
            }
            
            .video-modal {
                position: relative;
                width: 90%;
                max-width: 900px;
                background: var(--dark);
                border-radius: 20px;
                overflow: hidden;
                box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
            }
            
            .video-close {
                position: absolute;
                top: 20px;
                right: 20px;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.1);
                border: none;
                color: var(--white);
                font-size: 18px;
                cursor: pointer;
                z-index: 10;
                transition: all 0.3s ease;
            }
            
            .video-close:hover {
                background: var(--primary);
                transform: rotate(90deg);
            }
            
            .video-container {
                position: relative;
                padding-bottom: 56.25%;
                height: 0;
                overflow: hidden;
            }
            
            .video-container iframe {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border: none;
            }
        `;
        
        const style = document.createElement('style');
        style.textContent = videoModalCSS;
        document.head.appendChild(style);
    }
    
    // Setup event listeners
    const overlay = document.querySelector('.video-modal-overlay');
    const closeBtn = document.querySelector('.video-close');
    const iframe = overlay?.querySelector('iframe');
    
    if (videoBtn && overlay) {
        videoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            overlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeBtn && overlay) {
        closeBtn.addEventListener('click', function() {
            overlay.style.display = 'none';
            document.body.style.overflow = '';
            
            // Stop video when closing
            if (iframe) {
                iframe.src = iframe.src;
            }
        });
    }
    
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                overlay.style.display = 'none';
                document.body.style.overflow = '';
                
                if (iframe) {
                    iframe.src = iframe.src;
                }
            }
        });
    }
}

// ============ SIMPLE VIDEO POPUP ============
function initVideoPopup() {
    const videoBtn = document.querySelector('.video-play-btn');
    
    if (videoBtn) {
        videoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const videoUrl = this.href.replace('watch?v=', 'embed/') + '?autoplay=1';
            window.open(videoUrl, 'video', 'width=900,height=506');
        });
    }
}

// ============ INTERACTIVE TEAM SECTION ============
function initInteractiveTeam() {
    const teamMembers = document.querySelectorAll('.team-member-item');
    const teamMainImage = document.getElementById('teamMainImage');
    
    if (teamMembers.length === 0 || !teamMainImage) return;
    
    // Set initial active state
    teamMembers[0]?.classList.add('active');
    
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            // Remove active class from all members
            teamMembers.forEach(m => m.classList.remove('active'));
            
            // Add active class to current member
            this.classList.add('active');
            
            // Get the image for this member
            const imageSrc = this.getAttribute('data-image');
            
            if (imageSrc && teamMainImage) {
                // Create new image element
                const newImg = new Image();
                newImg.src = `assets/images/${imageSrc}`;
                
                const nameEl = this.querySelector('.member-name');
                const roleEl = this.querySelector('.member-role');
                newImg.alt = (nameEl?.textContent || 'Team member') + ' - ' + (roleEl?.textContent || '');
                
                // Add load event to smoothly transition
                newImg.onload = function() {
                    teamMainImage.classList.remove('active');
                    teamMainImage.style.opacity = '0';
                    
                    setTimeout(() => {
                        teamMainImage.src = this.src;
                        teamMainImage.alt = this.alt;
                        teamMainImage.classList.add('active');
                        teamMainImage.style.opacity = '1';
                    }, 200);
                };
                
                newImg.onerror = function() {
                    console.log('Failed to load team member image:', imageSrc);
                };
            }
        });
        
        // Click event for mobile/touch devices
        member.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.dispatchEvent(new Event('mouseenter'));
            }
        });
    });
}

// ============ TEAM SECTION INTERACTION (Alternative) ============
function initTeamInteraction() {
    const teamItems = document.querySelectorAll('.team-member-item[data-target]');
    const teamImages = document.querySelectorAll('.team-image-wrapper');
    
    if (teamItems.length === 0 || teamImages.length === 0) return;
    
    // Function to change active team member and image
    function changeTeam(teamId) {
        // Remove active class from all team items
        teamItems.forEach(item => {
            item.classList.remove('active');
        });
        
        // Remove active class from all images
        teamImages.forEach(img => {
            img.classList.remove('active');
        });
        
        // Add active class to clicked team item
        const activeItem = document.querySelector(`.team-member-item[data-target="${teamId}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }
        
        // Show corresponding image
        const activeImage = document.getElementById(teamId);
        if (activeImage) {
            activeImage.classList.add('active');
        }
    }
    
    // Add click event to each team item
    teamItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            changeTeam(targetId);
        });
        
        // Also add hover for desktop
        item.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                const targetId = this.getAttribute('data-target');
                changeTeam(targetId);
            }
        });
    });
    
    // Initialize with first team member active
    if (teamItems.length > 0) {
        changeTeam(teamItems[0].getAttribute('data-target'));
    }
}

// ============ ADD ANY MISSING CSS ============
(function addMissingStyles() {
    // Check if active state CSS exists, if not add it
    if (!document.querySelector('#mobile-menu-styles')) {
        const style = document.createElement('style');
        style.id = 'mobile-menu-styles';
        style.textContent = `
            .offcanvas .nav-link.active {
                color: #f1663e !important;
                background: rgba(241, 102, 62, 0.1);
                border-left: 3px solid #f1663e;
            }
        `;
        document.head.appendChild(style);
    }
})();



// Search Modal Toggle
const searchToggle = document.getElementById('searchToggle'); // or the ID/class of your search icon
const searchModal = document.getElementById('searchModal');
const searchClose = document.getElementById('searchClose');

if (searchToggle && searchModal && searchClose) {
    // Open modal
    searchToggle.addEventListener('click', function(e) {
        e.preventDefault();
        searchModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent background scrolling
        // Focus on input after modal opens
        setTimeout(() => {
            searchModal.querySelector('input').focus();
        }, 300);
    });
    
    // Close modal with close button
    searchClose.addEventListener('click', function() {
        searchModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close modal when clicking outside the content
    searchModal.addEventListener('click', function(e) {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ============ BACK TO TOP BUTTON ============
const backToTop = document.getElementById('backToTop');

if (backToTop) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {  // Show after scrolling 300px
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    // Smooth scroll to top when clicked
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}