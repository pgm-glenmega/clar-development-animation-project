import gsap from 'gsap';

import {
    titleAnimation
} from "./title-animation";

// export const loadingAnimation = () => {

//     window.addEventListener('load', function () {

//         let loadingAnimation = document.querySelector('.loading-animation');
//         let content = document.querySelector('.content');
//         let loaderText = document.querySelector('.loader-text');


//         content.style.opacity = 0;


//         gsap.fromTo(loaderText, {
//             opacity: 0,
//             y: '50%'
//         }, {
//             opacity: 1,
//             y: '0%',
//             duration: 1
//         });

//         gsap.to(loadingAnimation, {
//             x: '100%',
//             duration: 1,
//             delay: 1.5,
//             onComplete: showContent
//         });

//         function showContent() {

//             loadingAnimation.style.display = 'none';

//             gsap.to(content, {
//                 opacity: 1,
//                 duration: 0.1,
//                 onComplete: titleAnimation
//             });
//         }
//     });
// };
export const initLoad = (callback) => {
    const $loadAnimation = document.getElementById("loading-animation");
    const $loaderText = document.querySelector(".loader-text");
    const timeline = gsap.timeline({
        onComplete: () => {
            callback();
        },
    });

    timeline
        .from($loaderText, {
            y: 500,
            delay: 0.3,
        })

        .to($loaderText, {
            y: -500,
            delay: 0.3,
        })

        .to($loadAnimation, {
            left: "100%",
        });
};

export default initLoad;