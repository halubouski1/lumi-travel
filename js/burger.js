const burgerBtn = document.querySelector('.burger-button');
const burger = document.querySelector('.burger');
const closeBtn = document.querySelector('.burger__cross');
const panel = document.querySelector('.burger__panel');
const bodyB = document.body;
const htmlB = document.documentElement;
const menuLinks = document.querySelectorAll('.burger__navigation a');

if (burgerBtn && burger && closeBtn) {
  let scrollPosition = 0;

  const lockScroll = () => {
    scrollPosition = window.scrollY || window.pageYOffset;
    window.lenis?.stop();
    htmlB.classList.add('html--lock');
    bodyB.classList.add('body--lock');
    bodyB.style.position = 'fixed';
    bodyB.style.top = `-${scrollPosition}px`;
    bodyB.style.left = '0';
    bodyB.style.right = '0';
    bodyB.style.width = '100%';
  };

  const unlockScroll = () => {
    htmlB.classList.remove('html--lock');
    bodyB.classList.remove('body--lock');
    bodyB.style.position = '';
    bodyB.style.top = '';
    bodyB.style.left = '';
    bodyB.style.right = '';
    bodyB.style.width = '';
    window.scrollTo(0, scrollPosition);
    window.lenis?.start();
  };

  const openMenu = () => {
    if (burger.classList.contains('active')) return;
    burger.classList.add('active');
    burger.setAttribute('aria-hidden', 'false');
    burgerBtn.setAttribute('aria-expanded', 'true');
    lockScroll();
  };

  const closeMenu = () => {
    if (!burger.classList.contains('active')) return;
    burger.classList.remove('active');
    burger.setAttribute('aria-hidden', 'true');
    burgerBtn.setAttribute('aria-expanded', 'false');
    unlockScroll();
  };

  burgerBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  panel?.addEventListener('click', (event) => {
    event.stopPropagation();
  });

  menuLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      if (link.getAttribute('href') === '#') {
        event.preventDefault();
      }
      closeMenu();
    });
  });



  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && burger.classList.contains('active')) {
      closeMenu();
    }
  });
}
