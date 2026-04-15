/* --- MOBILE MENU LOGIC --- */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

/* --- MODAL (POP-UP) LOGIC --- */
const modalTriggers = document.querySelectorAll('.card-link');
const closeButtons = document.querySelectorAll('.close-modal');

// Open Modals
modalTriggers.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault(); 
        const modalId = button.getAttribute('data-modal'); 
        const modal = document.getElementById(modalId);
        if(modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        }
    });
});

// Close all Modals via 'X'
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal-overlay');
        if(modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; 
        }
    });
});

// Close all Modals via outside click
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});