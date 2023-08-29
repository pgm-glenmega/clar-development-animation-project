import gsap from 'gsap';

export const listAnimation = () => { 
    const $lists = document.querySelectorAll('[data-animation="list"]');

    $lists.forEach(($list) => {
        const $listItem = $list.querySelectorAll('[data-child="list__item"]')

        gsap.from($listItem, {
            x: -10,
            opacity: 0,
            scrollTrigger: {
                trigger: $list,
                start: "bottom bottom",
                end: "top top",
                toggleActions: "restart none restart none",
            },
            stagger: .1
        });
    })

}