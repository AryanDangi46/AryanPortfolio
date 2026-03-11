/*=============== TOGGLE MENU ===============*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-link');

/* Toggle menu show/hide */
if(navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
    });
}

/* Hide menu on link click */
navLinks.forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
}));

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id');

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link');
        } else {
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', scrollActive);

/*=============== CHANGE BACKGROUND HEADER ===============*/
function scrollHeader() {
    const header = document.getElementById('header');
    if(this.scrollY >= 50) header.classList.add('scroll-header'); 
    else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/*=============== SHOW SCROLL UP ===============*/ 
function scrollUp() {
    const scrollUp = document.getElementById('scroll-up');
    if(this.scrollY >= 350) scrollUp.classList.add('show-scroll'); 
    else scrollUp.classList.remove('show-scroll');
}
window.addEventListener('scroll', scrollUp);

/*=============== TYPING EFFECT ===============*/
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Typed !== 'undefined') {
        new Typed('.typing-text', {
            strings: [
                'MERN Stack Developer',
                'Software Engineer',
                'Tech Enthusiast',
                'Continuous Learner'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true
        });
    }
});

/*=============== CONTACT FORM ===============*/
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message');

const sendEmail = (e) => {
    e.preventDefault();

    // Serialize form data
    const formData = new FormData(contactForm);
    const dataObj = Object.fromEntries(formData);

    // Send data to Formspree using fetch
    fetch(contactForm.action, {
        method: 'POST',
        body: JSON.stringify(dataObj),
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            // Show success message
            contactMessage.style.color = 'var(--first-color)';
            contactMessage.textContent = 'Message sent successfully ✅';

            // Clear input fields after 5s
            setTimeout(() => {
                contactMessage.textContent = '';
            }, 5000);

            // Clear form
            contactForm.reset();
        } else {
            // Show error message
            response.json().then(data => {
                contactMessage.style.color = 'red';
                if (Object.hasOwn(data, 'errors')) {
                    contactMessage.textContent = data.errors.map(error => error.message).join(', ');
                } else {
                    contactMessage.textContent = 'Oops! There was a problem submitting your form ❌';
                }
                
                setTimeout(() => {
                    contactMessage.textContent = '';
                }, 5000);
            });
        }
    })
    .catch(error => {
        // Show network error message
        contactMessage.style.color = 'red';
        contactMessage.textContent = 'Oops! There was a problem submitting your form ❌';
        
        setTimeout(() => {
            contactMessage.textContent = '';
        }, 5000);
    });
};

if (contactForm) {
    contactForm.addEventListener('submit', sendEmail);
}