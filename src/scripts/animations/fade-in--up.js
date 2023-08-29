import gsap from 'gsap';

export const fadeAnimation = () => {
    const $fadeElements = document.querySelectorAll('[data-animation="fade--in"]');

    $fadeElements.forEach(element => {
        gsap.from(
            element, {
                opacity: 0,
                y: 20,
                duration: 1,
                scrollTrigger: {
                    trigger: element,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: "restart none restart none",
                }
            }
        );
    });
}