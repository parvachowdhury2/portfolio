document.addEventListener('DOMContentLoaded', () => {

    // Animate Hero Title Letters
    const title = document.querySelector('.mega-title');
    // Simple logic to wrap letters logic would be complex to inject without splitting HTML. 
    // relying on CSS hover for now for simplicity and performance.

    // GSAP reveal for cards
    gsap.from('.job-card', {
        scrollTrigger: {
            trigger: '.experience-grid',
            start: 'top 80%'
        },
        y: 100,
        opacity: 0,
        rotation: 10,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.7)'
    });

    // Button Hover wiggle
    const buttons = document.querySelectorAll('.btn-brutal');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, { rotation: Math.random() * 10 - 5, duration: 0.1, yoyo: true, repeat: 1 });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { rotation: 0, duration: 0.2 });
        });
    });

});
