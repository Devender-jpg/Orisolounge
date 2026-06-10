const header = document.querySelector('.header');

function handleHeader() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleHeader);
handleHeader();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            lenis.scrollTo(target, {
                offset: -100, // header height
                duration: 1.5
            });
        }
    });
});

const counterSection = document.querySelector('.counter-main');
const counters = document.querySelectorAll('.counter');

let started = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting && !started) {
            started = true;

            counters.forEach(counter => {
                const target = +counter.dataset.target;
                const suffix = counter.dataset.suffix || '';

                let count = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const updateCounter = () => {
                    count += increment;

                    if (count < target) {
                        counter.textContent = Math.floor(count) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + suffix;
                    }
                };

                updateCounter();
            });
        }

    });
}, {
    threshold: 0.5
});

observer.observe(counterSection);