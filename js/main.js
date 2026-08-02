/* ========================================
   MAIN.JS - BODFITNESS
   ======================================== */

// ========================================
// MENU MOBILE
// ========================================

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Fermer le menu au clic sur un lien
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Fermer le menu au clic à l'extérieur
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ========================================
// VALIDATION DES NOMS
// ========================================

function formatFirstName(input) {
    let value = input.value;
    value = value.replace(/[^A-Za-zÀ-ÿ\s\-']/g, '');
    
    if (value.length > 0) {
        value = value.toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')
            .split('-')
            .map(part => part.charAt(0).toUpperCase() + part.slice(1))
            .join('-');
    }
    
    input.value = value;
    validateNameField(input, 'prénom');
}

function formatLastName(input) {
    let value = input.value;
    value = value.replace(/[^A-Za-zÀ-ÿ\s\-']/g, '');
    
    if (value.length > 0) {
        value = value.toUpperCase();
    }
    
    input.value = value;
    validateNameField(input, 'nom');
}

function validateNameField(input, fieldName) {
    const errorId = input.id + 'Error';
    const errorElement = document.getElementById(errorId);
    const value = input.value.trim();
    const nameRegex = /^[A-Za-zÀ-ÿ\s\-']+$/;
    
    if (value.length === 0) {
        input.setCustomValidity('Le ' + fieldName + ' est requis');
        if (errorElement) {
            errorElement.textContent = 'Le ' + fieldName + ' est requis';
            errorElement.style.display = 'block';
        }
    } else if (!nameRegex.test(value)) {
        input.setCustomValidity('Veuillez n\'utiliser que des lettres');
        if (errorElement) {
            errorElement.textContent = 'Veuillez n\'utiliser que des lettres';
            errorElement.style.display = 'block';
        }
    } else if (value.length < 2) {
        input.setCustomValidity('Le ' + fieldName + ' doit contenir au moins 2 lettres');
        if (errorElement) {
            errorElement.textContent = 'Le ' + fieldName + ' doit contenir au moins 2 lettres';
            errorElement.style.display = 'block';
        }
    } else {
        input.setCustomValidity('');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }
}

// Événements de validation des noms
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');

if (firstNameInput) {
    firstNameInput.addEventListener('blur', function() {
        formatFirstName(this);
        validateNameField(this, 'prénom');
    });
}

if (lastNameInput) {
    lastNameInput.addEventListener('blur', function() {
        formatLastName(this);
        validateNameField(this, 'nom');
    });
}

// ========================================
// VALIDATION EMAIL
// ========================================

function validateEmailDomain(input) {
    const email = input.value;
    const errorId = input.id + 'Error';
    const errorElement = document.getElementById(errorId);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@(mail\.com|gmail\.com|yahoo\.fr)$/;
    
    if (email.length === 0) {
        input.setCustomValidity('L\'adresse email est requise');
        if (errorElement) {
            errorElement.textContent = 'L\'adresse email est requise';
            errorElement.style.display = 'block';
        }
    } else if (!emailRegex.test(email)) {
        input.setCustomValidity('Veuillez utiliser @mail.com, @gmail.com ou @yahoo.fr');
        if (errorElement) {
            errorElement.textContent = 'Veuillez utiliser @mail.com, @gmail.com ou @yahoo.fr';
            errorElement.style.display = 'block';
        }
    } else {
        input.setCustomValidity('');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }
}

const emailInput = document.getElementById('email');
const contactEmailInput = document.getElementById('contactEmail');

if (emailInput) {
    emailInput.addEventListener('blur', function() {
        validateEmailDomain(this);
    });
}

if (contactEmailInput) {
    contactEmailInput.addEventListener('blur', function() {
        validateEmailDomain(this);
    });
}

// ========================================
// VALIDATION TÉLÉPHONE
// ========================================

function setupPhoneValidation(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    input.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
        validatePhoneNumber(this);
    });
    
    input.addEventListener('blur', function() {
        validatePhoneNumber(this);
    });
}

function validatePhoneNumber(input) {
    const phone = input.value;
    const errorId = input.id + 'Error';
    const errorElement = document.getElementById(errorId);
    
    if (phone.length === 0) {
        input.setCustomValidity('Le numéro de téléphone est requis');
        if (errorElement) {
            errorElement.textContent = 'Le numéro de téléphone est requis';
            errorElement.style.display = 'block';
        }
    } else if (phone.length < 10) {
        input.setCustomValidity('Le numéro doit contenir 10 chiffres');
        if (errorElement) {
            errorElement.textContent = 'Le numéro doit contenir 10 chiffres';
            errorElement.style.display = 'block';
        }
    } else {
        input.setCustomValidity('');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }
}

// Initialiser la validation téléphone
setupPhoneValidation('phone');
setupPhoneValidation('contactPhone');

// ========================================
// GESTION DU FORMULAIRE DE RENDEZ-VOUS
// ========================================

const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    // Date par défaut (demain)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
    const sessionDateInput = document.getElementById('sessionDate');
    if (sessionDateInput) {
        sessionDateInput.value = tomorrowFormatted;
    }
    
    // Date minimum (aujourd'hui)
    const today = new Date().toISOString().split('T')[0];
    if (sessionDateInput) {
        sessionDateInput.setAttribute('min', today);
    }
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les éléments
        const firstName = document.getElementById('firstName');
        const lastName = document.getElementById('lastName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const serviceType = document.getElementById('serviceType');
        const sessionDate = document.getElementById('sessionDate');
        const message = document.getElementById('message');
        
        // Valider tous les champs
        if (firstName) validateNameField(firstName, 'prénom');
        if (lastName) validateNameField(lastName, 'nom');
        if (email) validateEmailDomain(email);
        if (phone) validatePhoneNumber(phone);
        
        // Vérifier la validité
        const inputs = [email, phone, firstName, lastName, serviceType, sessionDate];
        let firstInvalidInput = null;
        
        for (const input of inputs) {
            if (input && !input.checkValidity()) {
                firstInvalidInput = input;
                break;
            }
        }
        
        if (firstInvalidInput) {
            firstInvalidInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalidInput.focus();
            return;
        }
        
        // Récupérer les données
        const firstNameValue = firstName ? firstName.value.trim() : '';
        const lastNameValue = lastName ? lastName.value.trim() : '';
        const emailValue = email ? email.value.trim() : '';
        const phoneValue = phone ? phone.value.trim() : '';
        const serviceTypeValue = serviceType ? serviceType.value : '';
        const sessionDateValue = sessionDate ? sessionDate.value : '';
        const messageValue = message ? message.value.trim() : '';
        
        // Formater la date
        const formattedDate = new Date(sessionDateValue).toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const serviceTypeText = serviceType ? 
            document.querySelector('#serviceType option[value="' + serviceTypeValue + '"]').textContent : '';
        const formattedPhone = phoneValue.replace(/(\d{2})(?=\d)/g, '$1 ');
        
        // Créer le message WhatsApp
        const whatsappMessage = 'Bonjour, je souhaite prendre un rendez-vous pour un coaching sportif.%0A%0A' +
            '*Nom complet:* ' + firstNameValue + ' ' + lastNameValue + '%0A' +
            '*Email:* ' + emailValue + '%0A' +
            '*Téléphone:* ' + formattedPhone + '%0A' +
            '*Service souhaité:* ' + serviceTypeText + '%0A' +
            '*Date souhaitée:* ' + formattedDate + '%0A' +
            '*Message:* ' + (messageValue || 'Aucun message supplémentaire');
        
        // Numéro WhatsApp
        const whatsappNumber = '22961031538';
        const whatsappUrl = 'https://wa.me/' + whatsappNumber + '?text=' + whatsappMessage;
        window.open(whatsappUrl, '_blank');
        
        // Réinitialiser le formulaire
        setTimeout(function() {
            bookingForm.reset();
            if (sessionDateInput) {
                sessionDateInput.value = tomorrowFormatted;
            }
            if (firstName) {
                firstName.focus();
            }
        }, 1000);
    });
}

// ========================================
// GESTION DU FORMULAIRE DE CONTACT
// ========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('contactName');
        const email = document.getElementById('contactEmail');
        const phone = document.getElementById('contactPhone');
        const subject = document.getElementById('contactSubject');
        const message = document.getElementById('contactMessage');
        
        // Valider les champs
        if (name) validateNameField(name, 'nom');
        if (email) validateEmailDomain(email);
        if (phone) validatePhoneNumber(phone);
        
        // Vérifier la validité
        const inputs = [name, email, phone, subject, message];
        let firstInvalidInput = null;
        
        for (const input of inputs) {
            if (input && !input.checkValidity()) {
                firstInvalidInput = input;
                break;
            }
        }
        
        if (firstInvalidInput) {
            firstInvalidInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalidInput.focus();
            return;
        }
        
        const nameValue = name ? name.value.trim() : '';
        const emailValue = email ? email.value.trim() : '';
        const phoneValue = phone ? phone.value.trim() : '';
        const subjectValue = subject ? subject.value : '';
        const messageValue = message ? message.value.trim() : '';
        
        const subjectText = subject ? 
            document.querySelector('#contactSubject option[value="' + subjectValue + '"]').textContent : '';
        const formattedPhone = phoneValue.replace(/(\d{2})(?=\d)/g, '$1 ');
        
        const whatsappMessage = 'Bonjour, je vous contacte depuis le site BodFitness.%0A%0A' +
            '*Nom:* ' + nameValue + '%0A' +
            '*Email:* ' + emailValue + '%0A' +
            '*Téléphone:* ' + formattedPhone + '%0A' +
            '*Sujet:* ' + subjectText + '%0A' +
            '*Message:* ' + messageValue;
        
        const whatsappNumber = '22961031538';
        const whatsappUrl = 'https://wa.me/' + whatsappNumber + '?text=' + whatsappMessage;
        window.open(whatsappUrl, '_blank');
        
        contactForm.reset();
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// ANIMATIONS AU SCROLL
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
        if (entry.isIntersecting) {
            setTimeout(function() {
                entry.target.classList.add('animate-card');
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer les éléments à animer
document.querySelectorAll('.service-card, .testimonial-card, .info-card, .about-img, .service-card-full, .testimonial-card-full').forEach(function(card) {
    observer.observe(card);
});

// ========================================
// GESTION DU REDIMENSIONNEMENT
// ========================================

let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        if (window.innerWidth > 767) {
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        }
    }, 250);
});

// ========================================
// INITIALISATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les animations
    document.querySelectorAll('.animate-card').forEach(function(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
    });
    
    // Vérifier la largeur de l'écran au chargement
    if (window.innerWidth <= 767) {
        document.body.classList.add('mobile-view');
    }
    
    // Forcer le formatage des noms existants
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const contactName = document.getElementById('contactName');
    
    if (firstName && firstName.value) {
        formatFirstName(firstName);
    }
    if (lastName && lastName.value) {
        formatLastName(lastName);
    }
    if (contactName && contactName.value) {
        formatFirstName(contactName);
    }
});

// ========================================
// PRÉVENTION DU ZOOM SUR IOS
// ========================================

document.addEventListener('touchstart', function() {}, { passive: true });