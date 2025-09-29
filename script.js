// Advanced Animation System
class AnimationController {
    constructor() {
        this.observers = new Map();
        this.animations = new Map();
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupCounterAnimations();
        this.setupParallaxEffects();
        this.setupMicroInteractions();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        const animatedElements = document.querySelectorAll(
            '.dashboard-card, .feature-item, .isometric-container, .campaign-item, .hero-badge, .hero-title, .hero-subtitle, .hero-actions, .hero-stats'
        );
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            observer.observe(el);
        });
    }

    animateElement(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Add staggered animation for grid items
        if (element.classList.contains('dashboard-card')) {
            const cards = Array.from(document.querySelectorAll('.dashboard-card'));
            const index = cards.indexOf(element);
            element.style.transitionDelay = `${index * 0.1}s`;
        }
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('[data-target]');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseFloat(element.dataset.target);
        const duration = 2000;
        const start = performance.now();
        const isDecimal = target % 1 !== 0;
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const current = target * easeOutCubic;
            
            element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    setupParallaxEffects() {
        let ticking = false;
        
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            const floatingShapes = document.querySelectorAll('.floating-shape');
            floatingShapes.forEach((shape, index) => {
                const speed = 0.3 + (index * 0.1);
                shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
            
            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick);
    }

    setupMicroInteractions() {
        // Button ripple effects
        const buttons = document.querySelectorAll('.hero-cta, .nav-cta, .action-btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRipple(e, button);
            });
        });

        // Card hover effects
        const cards = document.querySelectorAll('.dashboard-card, .campaign-item');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    createRipple(event, element) {
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Enhanced Navigation System
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animation controller
    const animationController = new AnimationController();
    
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Enhanced navbar scroll effects
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    const updateNavbar = () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide navbar on scroll down, show on scroll up
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }
        
        lastScrollY = currentScrollY;
        ticking = false;
    };
    
    const requestNavbarUpdate = () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    };
    
    window.addEventListener('scroll', requestNavbarUpdate);

    // Enhanced typing animation for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const titleText = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        heroTitle.style.opacity = '1';
        
        let i = 0;
        const typeWriter = () => {
            if (i < titleText.length) {
                heroTitle.innerHTML += titleText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        setTimeout(typeWriter, 500);
    }

    // Enhanced CTA button interactions
    const ctaButtons = document.querySelectorAll('.hero-cta, .nav-cta, .cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation with spring effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 100);
            }, 100);

            // Scroll to dashboard section with smooth animation
            const dashboardSection = document.querySelector('#dashboard');
            if (dashboardSection) {
                dashboardSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Enhanced dashboard interactions
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    dashboardCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.03)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        });
    });

    // Real-time metrics simulation with smooth animations
    function updateMetrics() {
        const metrics = document.querySelectorAll('.metric[data-target]');
        metrics.forEach(metric => {
            const currentValue = parseFloat(metric.textContent.replace(/,/g, ''));
            if (!isNaN(currentValue)) {
                const increment = Math.floor(Math.random() * 3) + 1;
                const newValue = currentValue + increment;
                
                // Animate the number change
                animateNumberChange(metric, currentValue, newValue);
            }
        });
    }

    function animateNumberChange(element, start, end) {
        const duration = 1000;
        const startTime = performance.now();
        const isDecimal = end % 1 !== 0;
        
        const updateNumber = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const current = start + (end - start) * easeOutCubic;
            
            element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        };
        
        requestAnimationFrame(updateNumber);
    }

    // Update metrics every 15 seconds for more dynamic feel
    setInterval(updateMetrics, 15000);

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };

    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);

    // Add parallax effect to isometric containers
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const isometricContainers = document.querySelectorAll('.isometric-container');
        
        isometricContainers.forEach((container, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            container.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Add interactive hover effects to isometric elements
    const dataFields = document.querySelectorAll('.data-field');
    dataFields.forEach(field => {
        field.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
            this.style.transition = 'transform 0.3s ease';
        });

        field.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Add click effects to 3D shapes in production section
    const constructedElements = document.querySelectorAll('.cylinder, .cube, .rect-prism');
    constructedElements.forEach(element => {
        element.addEventListener('click', function() {
            this.style.transform = 'scale(1.2) rotateY(180deg)';
            this.style.transition = 'transform 0.6s ease';
            
            setTimeout(() => {
                this.style.transform = 'scale(1) rotateY(0deg)';
            }, 600);
        });
    });

    // Mobile menu toggle (for future implementation)
    const createMobileMenu = () => {
        const navContainer = document.querySelector('.nav-container');
        const mobileMenuButton = document.createElement('button');
        mobileMenuButton.className = 'mobile-menu-button';
        mobileMenuButton.innerHTML = '☰';
        mobileMenuButton.style.display = 'none';
        mobileMenuButton.style.background = 'none';
        mobileMenuButton.style.border = 'none';
        mobileMenuButton.style.fontSize = '1.5rem';
        mobileMenuButton.style.cursor = 'pointer';
        
        navContainer.appendChild(mobileMenuButton);
        
        // Show mobile menu button on small screens
        if (window.innerWidth <= 768) {
            mobileMenuButton.style.display = 'block';
            document.querySelector('.nav-menu').style.display = 'none';
        }
        
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 768) {
                mobileMenuButton.style.display = 'block';
                document.querySelector('.nav-menu').style.display = 'none';
            } else {
                mobileMenuButton.style.display = 'none';
                document.querySelector('.nav-menu').style.display = 'flex';
            }
        });
    };

    createMobileMenu();
});

// Twitter API integration functions (placeholder)
class TwitterAPI {
    constructor() {
        this.apiKey = '';
        this.apiSecret = '';
        this.accessToken = '';
        this.accessTokenSecret = '';
    }

    // Initialize Twitter API connection
    async initialize(credentials) {
        this.apiKey = credentials.apiKey;
        this.apiSecret = credentials.apiSecret;
        this.accessToken = credentials.accessToken;
        this.accessTokenSecret = credentials.accessTokenSecret;
        
        // In a real implementation, you would validate credentials here
        console.log('Twitter API initialized');
        return true;
    }

    // Send DM to a user
    async sendDM(userId, message) {
        // Placeholder for actual Twitter API call
        console.log(`Sending DM to user ${userId}: ${message}`);
        return { success: true, messageId: Math.random().toString(36) };
    }

    // Get user information
    async getUserInfo(username) {
        // Placeholder for actual Twitter API call
        console.log(`Getting info for user: ${username}`);
        return {
            id: Math.random().toString(36),
            username: username,
            name: 'Sample User',
            followers: Math.floor(Math.random() * 10000)
        };
    }

    // Create a campaign
    async createCampaign(campaignData) {
        console.log('Creating campaign:', campaignData);
        return {
            id: Math.random().toString(36),
            name: campaignData.name,
            status: 'active',
            messagesSent: 0,
            createdAt: new Date().toISOString()
        };
    }
}

// Initialize Twitter API instance
const twitterAPI = new TwitterAPI();

// Campaign management functions
class CampaignManager {
    constructor() {
        this.campaigns = [];
        this.activeCampaigns = 0;
    }

    // Create a new campaign
    async createCampaign(name, targetUsers, messageTemplate, schedule) {
        const campaign = {
            id: Math.random().toString(36),
            name: name,
            targetUsers: targetUsers,
            messageTemplate: messageTemplate,
            schedule: schedule,
            status: 'active',
            messagesSent: 0,
            responses: 0,
            createdAt: new Date().toISOString()
        };

        this.campaigns.push(campaign);
        this.activeCampaigns++;
        this.updateDashboard();
        
        return campaign;
    }

    // Update dashboard metrics
    updateDashboard() {
        const totalMessages = this.campaigns.reduce((sum, campaign) => sum + campaign.messagesSent, 0);
        const totalResponses = this.campaigns.reduce((sum, campaign) => sum + campaign.responses, 0);
        const responseRate = totalMessages > 0 ? ((totalResponses / totalMessages) * 100).toFixed(1) : 0;

        // Update dashboard cards
        const activeCampaignsElement = document.querySelector('.dashboard-card:nth-child(1) .metric');
        const messagesSentElement = document.querySelector('.dashboard-card:nth-child(2) .metric');
        const responseRateElement = document.querySelector('.dashboard-card:nth-child(3) .metric');
        const newConnectionsElement = document.querySelector('.dashboard-card:nth-child(4) .metric');

        if (activeCampaignsElement) activeCampaignsElement.textContent = this.activeCampaigns;
        if (messagesSentElement) messagesSentElement.textContent = totalMessages.toLocaleString();
        if (responseRateElement) responseRateElement.textContent = responseRate + '%';
        if (newConnectionsElement) newConnectionsElement.textContent = totalResponses;
    }

    // Simulate sending messages
    async runCampaign(campaignId) {
        const campaign = this.campaigns.find(c => c.id === campaignId);
        if (!campaign) return;

        for (const user of campaign.targetUsers) {
            try {
                await twitterAPI.sendDM(user.id, campaign.messageTemplate);
                campaign.messagesSent++;
                this.updateDashboard();
                
                // Simulate response rate
                if (Math.random() < 0.25) {
                    campaign.responses++;
                    this.updateDashboard();
                }
                
                // Delay between messages to avoid rate limiting
                await new Promise(resolve => setTimeout(resolve, 1000));
            } catch (error) {
                console.error('Error sending DM:', error);
            }
        }
    }
}

// Initialize campaign manager
const campaignManager = new CampaignManager();

// Export for use in other modules
window.TwitterAPI = TwitterAPI;
window.CampaignManager = CampaignManager;
window.twitterAPI = twitterAPI;
window.campaignManager = campaignManager;
