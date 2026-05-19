const heroScrollButtons = document.querySelectorAll('.hero__btn');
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
        event.preventDefault();

        const currentBlock = button.closest('.hero, .section, section, main > *');
        const nextBlock = currentBlock?.nextElementSibling;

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
