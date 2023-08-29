import gsap from 'gsap';

import {
  ScrollTrigger
} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const elementAttributes = ($el, color, backgroundColor, $sliders) => {
  gsap.to($el, {
    color: color,
  })

  gsap.to($sliders, {
    backgroundColor: backgroundColor,
  })
}

export const sliderAnimation = () => {
  const $sliders = document.querySelectorAll("[data-animation='horizontal-slider']");

  $sliders.forEach(($slider) => {
    const $sliderContent = $slider.querySelector("[data-child='horizontal-slider']");

    const sliderContainer = gsap.to($sliderContent, {
      x: window.innerWidth - $sliderContent.scrollWidth - window.innerWidth, // 2de innerwidth zodat de slider volledig van het scherm weggaat
      scrollTrigger: {
        trigger: $slider,
        start: 'top top',
        end: 'bottom top',
        pin: $slider,
        scrub: true,
        onLeaveBack: () => elementAttributes($sliderChildren, '#082a9B', '#fff', $sliders)
      }
    })
    const $sliderChildren = $sliderContent.querySelectorAll("[data-child='slider-child']");
    $sliderChildren.forEach(($sliderChild) => {
      const color = $sliderChild.dataset.color ? $sliderChild.dataset.color : '#082a9B';
      const backgroundColor = $sliderChild.dataset.background ? $sliderChild.dataset.background : '#FFFFFF';

      ScrollTrigger.create({
        trigger: $sliderChild,
        containerAnimation: sliderContainer, //opzoeken!!
        start: 'start 40%',
        end: 'end 30%',
        onEnter: () => elementAttributes($sliderChildren, color, backgroundColor, $sliders),
        onEnterBack: () => elementAttributes($sliderChildren, color, backgroundColor, $sliders),
      })
    })
  })
};