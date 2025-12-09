document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.screenY > 100) {
        nav.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        nav.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

const observerOption = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 200);
            });
        }
    });
}, observerOption);

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.animation = 'floating 1s ease-in-out infinte';
    });
    card.addEventListener('mouseleave', function() {
        this.style.animation = 'none';
    });
});

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', function() {
    navLinks.classList.toggle('active');
});

document.addEventListener('DOMContentLoaded', function() {
    const cvImage = document.querySelector('.cv-image');
    if (cvImage) {
        cvImage.addEventListener('click', function() {
            const modal = document.createElement('div');
            modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            cursor: pointer;
            `;

            const fullImage = document.createElement('img');
            fullImage.src = this.src;
            fullImage.style.cssText = `
            max-width: 95%;
            max-height: 95%;
            border-radius: 10px;
            box-shadow: 0 0 50px rgba(0, 255, 136, 0.5);
            `;

            modal.appendChild(fullImage);
            document.body.appendChild(modal);

            modal.addEventListener('click', () => modal.remove());
        });
    }
});

const lest = document.querySelectorAll('li');
lest.forEach((li) => {
    li.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});