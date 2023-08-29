import gsap from 'gsap';

import {
  ScrollTrigger
} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const pinAnimation = () => {
  const $pinContainers = document.querySelectorAll('[data-animation="pin"]')

  $pinContainers.forEach(($pinContainer) => {
    const $pinItem = $pinContainer.querySelector('[data-child="pin"]'); //in foreach geen selectorAll
    gsap.to($pinItem, {
      y: window.innerHeight - $pinItem.scrollHeight,
      scrollTrigger: {
        trigger: $pinContainer,
        start: 'top top',
        end: 'bottom bottom',
        pin: $pinItem,
        scrub:true,
        markers: true
      }
    })
  })
}