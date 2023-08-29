import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);



export const circlesAnimation = () => {

    const $circle = document.querySelectorAll("[data-animation='circle-animation']");
    const $trigger = document.querySelector("[data-animation='svg__element']");

    gsap.set($circle, {
        scale: 0.2
    });

    gsap.to($circle, {
        scale: 1,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
            trigger: $trigger,
            start: "top 50%",
            bottom: "bottom bottom",
            toggleActions: "restart none restart none",
        },
    });
};
export default circlesAnimation;