import gsap from 'gsap';

export const startLoad = (callback) => {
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

export default startLoad;