document.addEventListener('DOMContentLoaded', () => {
    // Scroll handling for nav transparency
    const topNav = document.querySelector('.top-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            topNav.style.background = 'rgba(5, 0, 10, 0.8)';
            topNav.style.backdropFilter = 'blur(10px)';
        } else {
            topNav.style.background = 'transparent';
            topNav.style.backdropFilter = 'none';
        }
    });

    // Add hover sound/haptic effect simulation for the hex button
    const hexBtn = document.querySelector('.hex-btn');
    hexBtn.addEventListener('mouseenter', () => {
        hexBtn.style.transform = 'scale(1.1) rotate(5deg)';
    });
    hexBtn.addEventListener('mouseleave', () => {
        hexBtn.style.transform = 'scale(1) rotate(0deg)';
    });

    // Project card parallax-ish effect
    const projectItems = document.querySelectorAll('.project-item');
    window.addEventListener('scroll', () => {
        projectItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const isInView = (rect.top < window.innerHeight && rect.bottom >= 0);
            if (isInView) {
                const img = item.querySelector('img');
                const scrollSpeed = 0.1;
                const yPos = (window.innerHeight - rect.top) * scrollSpeed;
                img.style.transform = `scale(1.2) translateY(-${yPos}px)`;
            }
        });
    });

    // Form submission feedback
    const ctaBtn = document.querySelector('.btn-signal');
    ctaBtn.addEventListener('click', (e) => {
        if (ctaBtn.href.includes('mailto')) return;
        e.preventDefault();
        alert('Signal transmitted to Jiah Lee. Awaiting neural response...');
    });
});
