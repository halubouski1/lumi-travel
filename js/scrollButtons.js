const heroScrollButtons = document.querySelectorAll('.hero__btn');
console.log('heroScrollButtons: ', heroScrollButtons);
const footerScrollButton = document.querySelector('.footer__btn');

const smoothScrollTo = (targetScrollPosition) => {
    if (window.lenis) {
        window.lenis.scrollTo(targetScrollPosition);
        return;
    }

    window.scrollTo({
        top: targetScrollPosition,
        behavior: 'smooth',
    });
};

heroScrollButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        console.log('fdsf');
        event.preventDefault();

        const currentBlock = button.closest('.hero, .section, section, main > *');
        console.log('currentBlock: ', currentBlock);
        const nextBlock = currentBlock?.nextElementSibling;
        console.log('nextBlock: ', nextBlock);

        const targetScrollPosition = nextBlock
            ? nextBlock.getBoundingClientRect().top + window.scrollY
            : window.scrollY + window.innerHeight;

        smoothScrollTo(targetScrollPosition);
    });
});

if (footerScrollButton) {
    footerScrollButton.addEventListener('click', (event) => {
        event.preventDefault();
        smoothScrollTo(0);
    });
}
