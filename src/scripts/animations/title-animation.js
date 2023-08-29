import gsap from "gsap";
import {
    ScrollTrigger
} from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const $fadeTitles = document.querySelectorAll("[data-animation='moveUpTitle']");

export const fadeUpTitle = () => {
    $fadeTitles.forEach(e => {
        gsap.from(e, {
            y: 150,
            opacity: 0,
            rotate: 5,
            scrollTrigger: {
                trigger: e,
                toggleActions: "restart none restart none",
            }
        })
    });
}

export default fadeUpTitle;