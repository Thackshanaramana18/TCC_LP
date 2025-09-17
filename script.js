// Interactive functionality for TildeOpen website

// Developer data
const developerData = {
    rajesh: {
        name: "Dr. R. Annie Uthra",
        designation: "Research Associate & AI Architecture Lead",
        image: "AnnieUthra.jpg",
        expertise: "Artificial Intelligence Architecture, Machine Learning Frameworks, and Distributed Computing Systems. Specialized in designing scalable AI infrastructure for language models.",
        research: "Developing next-generation AI architectures for Tamil language processing. Focus on optimizing model performance and creating efficient computational frameworks for Tamil NLP applications.",
        contact: "Email: annie.uthra@university.edu | Research Area: AI Architecture & Systems"
    },
    priya: {
        name: "Dr. Revathi Venkataraman",
        designation: "Assistant Professor & Linguistics Expert",
        image: "RevathiVenkatraman.jpg",
        expertise: "Computational Linguistics, Tamil Grammar Analysis, and Morphological Processing. Expert in Tamil language structure and phonetic analysis for AI applications.",
        research: "Advancing computational understanding of Tamil linguistics. Research includes Tamil syntax analysis, semantic processing, and developing linguistic resources for Tamil AI systems.",
        contact: "Email: revathi.venkataraman@university.edu | Specialization: Tamil Computational Linguistics"
    },
    kumar: {
        name: "Dr. Lakshmi C",
        designation: "Senior Research Scientist & Data Engineering Lead",
        image: "LakshmiC.jpg",
        expertise: "Data Engineering, Big Data Analytics, and Tamil Text Processing. Specialized in large-scale data pipeline development and Tamil corpus management.",
        research: "Building robust data infrastructure for Tamil AI development. Focus on automated data collection, preprocessing pipelines, and quality assurance for Tamil language datasets.",
        contact: "Email: lakshmi.c@university.edu | Focus: Data Engineering & Tamil Corpora"
    },
    shanmugam: {
        name: "Dr. Shanmugam K",
        designation: "Senior Professor & Principal Investigator",
        image: "shanmugamK.jpg",
        expertise: "Natural Language Processing, Machine Learning, Tamil Computing, and Artificial Intelligence. Specialized in developing language models for low-resource languages.",
        research: "Leading research in Tamil language model development, neural machine translation, and computational linguistics. Focus on bridging the digital divide for Tamil speakers through advanced AI technologies.",
        contact: "Email: shanmugam.k@university.edu | Research Lab: Tamil AI Research Center"
    },
    udendhran: {
        name: "Dr. Udendhran R",
        designation: "Associate Professor & ML Research Lead",
        image: "Udhendran.jpg",
        expertise: "Deep Learning, Neural Networks, Computer Vision, and Language Model Architecture. Expert in transformer models and attention mechanisms for multilingual systems.",
        research: "Developing efficient training methodologies for Tamil language models. Research includes optimization techniques, model compression, and cross-lingual transfer learning.",
        contact: "Email: udendhran.r@university.edu | Lab: Deep Learning Research Group"
    },
    dinesh: {
        name: "Dr. Dinesh G",
        designation: "Assistant Professor & Data Science Lead",
        image: "Dinesh.jpg",
        expertise: "Data Science, Statistical Analysis, Big Data Processing, and Tamil Corpus Development. Specialized in large-scale data preprocessing and linguistic analysis.",
        research: "Creating comprehensive Tamil language datasets, developing evaluation metrics for Tamil LLMs, and statistical analysis of model performance across various Tamil dialects.",
        contact: "Email: dinesh.g@university.edu | Research Focus: Tamil Corpus & Analytics"
    },
    babu: {
        name: "Dr. Babu R",
        designation: "Research Professor & NLP Systems Architect",
        image: "Babu.jpg",
        expertise: "System Architecture, Cloud Computing, Model Deployment, and Production ML Systems. Expert in scalable NLP infrastructure and distributed computing.",
        research: "Designing robust, scalable infrastructure for Tamil language model deployment. Focus on edge computing solutions and efficient model serving for Tamil communities.",
        contact: "Email: babu.r@university.edu | Specialization: ML Systems & Infrastructure"
    },
    selvakumarasamy: {
        name: "Dr. Selvakumarasamy S",
        designation: "Professor & Cultural Computing Expert",
        image: "SelvaKumarsamy.jpg",
        expertise: "Cultural Computing, Tamil Literature Analysis, Digital Humanities, and Ethical AI. Specialized in preserving Tamil cultural context in AI systems.",
        research: "Ensuring cultural authenticity and ethical considerations in Tamil AI development. Research includes Tamil cultural knowledge representation and bias mitigation in language models.",
        contact: "Email: selvakumarasamy.s@university.edu | Focus: Cultural AI & Digital Humanities"
    },
    anitha: {
        name: "Dr. Anitha K",
        designation: "Associate Professor & Speech Technology Lead",
        image: "placeholder-avatar.svg",
        expertise: "Speech Recognition, Voice Synthesis, and Tamil Phonetics. Expert in developing Tamil speech-to-text and text-to-speech systems for AI applications.",
        research: "Advancing Tamil speech technology integration with language models. Focus on voice-enabled Tamil AI interfaces and multilingual speech processing systems.",
        contact: "Email: anitha.k@university.edu | Research Area: Tamil Speech Technology"
    },
    muthu: {
        name: "Dr. Muthu P",
        designation: "Senior Researcher & Model Optimization Expert",
        image: "placeholder-avatar.svg",
        expertise: "Model Optimization, Performance Tuning, and Resource Management. Specialized in optimizing large language models for efficient Tamil processing.",
        research: "Developing efficient optimization techniques for Tamil language models. Research includes model compression, quantization, and performance enhancement strategies.",
        contact: "Email: muthu.p@university.edu | Specialization: AI Model Optimization"
    },
    lakshmi: {
        name: "Dr. Lakshmi R",
        designation: "Assistant Professor & Evaluation Metrics Lead",
        image: "placeholder-avatar.svg",
        expertise: "AI Evaluation Methodologies, Quality Assurance, and Tamil Language Testing. Expert in developing comprehensive evaluation frameworks for Tamil AI systems.",
        research: "Creating robust evaluation metrics for Tamil language models. Focus on developing culturally-aware assessment tools and benchmarking standards for Tamil AI.",
        contact: "Email: lakshmi.r@university.edu | Focus: AI Evaluation & Quality Assurance"
    },
    ravi: {
        name: "Dr. Ravi N",
        designation: "Research Professor & Neural Architecture Expert",
        image: "placeholder-avatar.svg",
        expertise: "Neural Network Design, Transformer Architectures, and Deep Learning Innovation. Specialized in creating novel architectures for Tamil language understanding.",
        research: "Pioneering neural architecture research for Tamil AI. Focus on developing transformer variants optimized for Tamil language characteristics and cultural context.",
        contact: "Email: ravi.n@university.edu | Research Area: Neural Architecture Innovation"
    },
    meera: {
        name: "Dr. Meera T",
        designation: "Senior Data Scientist & Analytics Lead",
        image: "placeholder-avatar.svg",
        expertise: "Data Analytics, Statistical Modeling, and Tamil Text Analytics. Expert in extracting insights from large-scale Tamil language datasets.",
        research: "Advancing Tamil data science methodologies. Research includes statistical analysis of Tamil language patterns and predictive modeling for Tamil AI applications.",
        contact: "Email: meera.t@university.edu | Specialization: Tamil Data Science & Analytics"
    },
    suresh: {
        name: "Dr. Suresh A",
        designation: "Associate Professor & Security Research Lead",
        image: "placeholder-avatar.svg",
        expertise: "AI Security, Privacy Protection, and Ethical AI Systems. Specialized in developing secure and privacy-preserving Tamil AI technologies.",
        research: "Ensuring security and privacy in Tamil AI systems. Focus on developing secure training methodologies and privacy-preserving techniques for Tamil language models.",
        contact: "Email: suresh.a@university.edu | Focus: AI Security & Privacy"
    },
    kavitha: {
        name: "Dr. Kavitha M",
        designation: "Research Scientist & UI/UX Design Lead",
        image: "placeholder-avatar.svg",
        expertise: "Human-Computer Interaction, User Experience Design, and Tamil Interface Development. Expert in creating intuitive Tamil AI interfaces.",
        research: "Designing user-centric Tamil AI interfaces. Research includes usability studies for Tamil speakers and developing culturally-appropriate interaction paradigms.",
        contact: "Email: kavitha.m@university.edu | Research Area: Tamil HCI & UX Design"
    },
    venkat: {
        name: "Dr. Venkat L",
        designation: "Professor & Deployment Systems Expert",
        image: "placeholder-avatar.svg",
        expertise: "Cloud Deployment, DevOps, and Production Systems. Specialized in deploying and maintaining large-scale Tamil AI systems in production environments.",
        research: "Developing robust deployment strategies for Tamil AI systems. Focus on scalable cloud architectures and automated deployment pipelines for Tamil language models.",
        contact: "Email: venkat.l@university.edu | Specialization: AI Deployment & DevOps"
    },
    deepa: {
        name: "Dr. Deepa S",
        designation: "Assistant Professor & Research Methodology Lead",
        image: "placeholder-avatar.svg",
        expertise: "Research Methodology, Experimental Design, and Academic Publishing. Expert in designing rigorous research protocols for Tamil AI development.",
        research: "Establishing research standards for Tamil AI development. Focus on experimental design, statistical validation, and academic collaboration frameworks.",
        contact: "Email: deepa.s@university.edu | Focus: Research Methodology & Standards"
    },
    arun: {
        name: "Dr. Arun K",
        designation: "Senior Research Engineer & Innovation Lead",
        image: "placeholder-avatar.svg",
        expertise: "Innovation Management, Technology Transfer, and Applied Research. Specialized in translating Tamil AI research into practical applications.",
        research: "Bridging research and application in Tamil AI. Focus on technology transfer, innovation management, and commercialization of Tamil language technologies.",
        contact: "Email: arun.k@university.edu | Research Area: Innovation & Technology Transfer"
    },
    radha: {
        name: "Dr. Radha V",
        designation: "Associate Professor & Community Outreach Lead",
        image: "placeholder-avatar.svg",
        expertise: "Community Engagement, Educational Outreach, and Tamil Digital Literacy. Expert in connecting Tamil AI research with community needs.",
        research: "Promoting Tamil AI adoption in communities. Focus on educational programs, digital literacy initiatives, and community-centered AI development approaches.",
        contact: "Email: radha.v@university.edu | Specialization: Community Engagement & Education"
    },
    karthik: {
        name: "Dr. Karthik B",
        designation: "Research Professor & Future Technologies Lead",
        image: "placeholder-avatar.svg",
        expertise: "Emerging Technologies, Future AI Trends, and Next-Generation Systems. Specialized in exploring cutting-edge technologies for Tamil AI advancement.",
        research: "Exploring future directions in Tamil AI. Research includes emerging AI technologies, quantum computing applications, and next-generation Tamil language processing.",
        contact: "Email: karthik.b@university.edu | Focus: Future Technologies & Innovation"
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // FAQ Accordion functionality
    const faqItems = document.querySelectorAll('.faq-item h3');
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isOpen = content.style.display === 'block';
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== this) {
                    otherItem.nextElementSibling.style.display = 'none';
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isOpen) {
                content.style.display = 'none';
                this.classList.remove('active');
            } else {
                content.style.display = 'block';
                this.classList.add('active');
            }
        });
    });

    // Show/Hide older notes functionality
    const showOlderBtn = document.querySelector('.show-older');
    const olderNotes = document.querySelector('.older-notes');
    
    if (showOlderBtn && olderNotes) {
        showOlderBtn.addEventListener('click', function() {
            const isHidden = olderNotes.style.display === 'none' || olderNotes.style.display === '';
            
            if (isHidden) {
                olderNotes.style.display = 'block';
                this.textContent = 'Hide older notes';
            } else {
                olderNotes.style.display = 'none';
                this.textContent = 'Show older notes';
            }
        });
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll effect to navbar
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });

    // Animation on scroll for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature, .foundation-item, .promise, .use-case, .note, .timeline-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Mobile menu toggle (if needed)
    const createMobileMenu = () => {
        const navContainer = document.querySelector('.nav-container');
        const navMenu = document.querySelector('.nav-menu');
        
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.mobile-menu-toggle')) {
                const mobileToggle = document.createElement('button');
                mobileToggle.className = 'mobile-menu-toggle';
                mobileToggle.innerHTML = '☰';
                mobileToggle.style.cssText = `
                    background: linear-gradient(135deg, #7c3aed 0%, #be185d 50%, #4c1d95 100%);
                    border: none;
                    font-size: 1.2rem;
                    color: white;
                    cursor: pointer;
                    display: block;
                    padding: 12px 16px;
                    border-radius: 8px;
                    box-shadow: 0 2px 8px rgba(124, 58, 237, 0.3);
                    transition: all 0.3s ease;
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    z-index: 11;
                `;
                
                navContainer.appendChild(mobileToggle);
                
                mobileToggle.addEventListener('click', () => {
                    const isOpen = navMenu.classList.contains('mobile-open');
                    
                    if (isOpen) {
                        navMenu.classList.remove('mobile-open');
                        mobileToggle.innerHTML = '☰';
                        mobileToggle.style.transform = 'rotate(0deg)';
                    } else {
                        navMenu.classList.add('mobile-open');
                        mobileToggle.innerHTML = '✕';
                        mobileToggle.style.transform = 'rotate(180deg)';
                    }
                });
                
                // Add hover effect to mobile toggle
                mobileToggle.addEventListener('mouseenter', () => {
                    mobileToggle.style.transform = 'translateY(-2px) scale(1.05)';
                    mobileToggle.style.boxShadow = '0 4px 15px rgba(124, 58, 237, 0.4)';
                });
                
                mobileToggle.addEventListener('mouseleave', () => {
                    const isOpen = navMenu.classList.contains('mobile-open');
                    mobileToggle.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
                    mobileToggle.style.boxShadow = '0 2px 8px rgba(124, 58, 237, 0.3)';
                });
            }
        } else {
            // Remove mobile toggle on desktop
            const existingToggle = document.querySelector('.mobile-menu-toggle');
            if (existingToggle) {
                existingToggle.remove();
            }
            navMenu.classList.remove('mobile-open');
        }
    };

    // Initialize mobile menu on load and resize
    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);

    // Add loading animation
    const addLoadingAnimation = () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    };

    addLoadingAnimation();

    // Search functionality
    const searchBars = document.querySelectorAll('.search-bar');
    const searchBtns = document.querySelectorAll('.search-btn');
    
    searchBars.forEach(searchBar => {
        searchBar.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
        
        // Add glass-morphism focus effect
        searchBar.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-1px)';
        });
        
        searchBar.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
    
    searchBtns.forEach(searchBtn => {
        searchBtn.addEventListener('click', function() {
            const searchInput = this.previousElementSibling;
            performSearch(searchInput.value);
        });
    });
    
    function performSearch(query) {
        if (query.trim()) {
            // Add a subtle animation to show search is happening
            const searchContainers = document.querySelectorAll('.search-container');
            searchContainers.forEach(container => {
                container.style.background = 'rgba(124, 58, 237, 0.2)';
                setTimeout(() => {
                    container.style.background = 'rgba(255, 255, 255, 0.15)';
                }, 300);
            });
            
            // For demo purposes, show an alert
            alert(`Searching for: "${query}"\n\nThis is a demo search functionality.`);
        }
    }

    // Contact form handling (placeholder)
    const handleContactLinks = () => {
        const contactLinks = document.querySelectorAll('a[href="#contact"]');
        contactLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Contact form would open here. For now, please email directly at: marcis.pinnis@tilde.lv');
            });
        });
    };

    handleContactLinks();

    // Handle navigation button clicks for demo messages
    const handleNavButtonClicks = () => {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const buttonText = this.textContent.trim();
                
                let message = '';
                switch(buttonText) {
                    case 'OCR':
                        message = 'OCR Module Coming Soon!\n\nOptical Character Recognition functionality will be available here. This feature will allow you to extract text from images and documents in Tamil and other languages.';
                        break;
                    case 'AR/VR':
                        message = 'AR/VR Module Coming Soon!\n\nAugmented and Virtual Reality features will be integrated here. Experience immersive Tamil language learning and computing in 3D environments.';
                        break;
                    case 'TLM':
                        message = 'TLM Module Coming Soon!\n\nTamil Language Model interface will be available here. Interact directly with our advanced Tamil computing platform for natural language processing tasks.';
                        break;
                    default:
                        message = 'Feature Coming Soon!\n\nThis module is currently under development and will be available in future updates.';
                }
                
                alert(message);
            });
        });
    };

    handleNavButtonClicks();

    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            if (!this.classList.contains('btn-secondary')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // Stats counter animation
    const animateStats = () => {
        const stats = document.querySelectorAll('.stat-number');
        
        const animateCounter = (element, target) => {
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = element.dataset.original || target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current) + '+';
                }
            }, 16);
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = entry.target.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    entry.target.dataset.original = text;
                    
                    if (number) {
                        animateCounter(entry.target, number);
                    }
                    
                    statsObserver.unobserve(entry.target);
                }
            });
        });

        stats.forEach(stat => {
            statsObserver.observe(stat);
        });
    };

    animateStats();

    // Developer Modal Functionality
    const modal = document.getElementById('developerModal');
    const providers = document.querySelectorAll('.provider[data-developer]');
    const closeModal = document.querySelector('.close-modal');
    
    // Open modal when provider is clicked
    providers.forEach(provider => {
        provider.addEventListener('click', function() {
            const developerId = this.getAttribute('data-developer');
            const developer = developerData[developerId];
            
            if (developer) {
                // Populate modal with developer data
                document.getElementById('modal-name').textContent = developer.name;
                document.getElementById('modal-designation').textContent = developer.designation;
                document.getElementById('modal-avatar').src = developer.image;
                document.getElementById('modal-avatar').alt = `Photo of ${developer.name}`;
                document.getElementById('modal-expertise').textContent = developer.expertise;
                document.getElementById('modal-research').textContent = developer.research;
                document.getElementById('modal-contact').textContent = developer.contact;
                
                // Show modal
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
                
                // Add click animation to provider
                this.style.transform = 'translateY(-4px) scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
        
        // Add keyboard accessibility
        provider.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Make providers focusable
        provider.setAttribute('tabindex', '0');
        provider.setAttribute('role', 'button');
        provider.setAttribute('aria-label', `View details for ${this.textContent}`);
    });
    
    // Close modal functionality
    const closeModalFunction = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
    
    // Close when X is clicked
    closeModal.addEventListener('click', closeModalFunction);
    
    // Close when clicking outside modal
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunction();
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModalFunction();
        }
    });
    
    // Add smooth scroll behavior when modal opens
    modal.addEventListener('scroll', function() {
        const scrolled = this.scrollTop;
        const modalContent = this.querySelector('.modal-content');
        modalContent.style.transform = `translateY(${scrolled * 0.1}px)`;
    });
});

// Utility functions
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Add parallax effect to header
const addParallaxEffect = () => {
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', debounce(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            header.style.transform = `translateY(${rate}px)`;
        }, 10));
    }
};

addParallaxEffect();