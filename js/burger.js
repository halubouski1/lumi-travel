const burgerBtn = document.querySelector('.burger-button');
const burger = document.querySelector('.burger');
const closeBtn = document.querySelector('.burger__cross');
const panel = document.querySelector('.burger__panel');
const body = document.body;
const html = document.documentElement;
const menuLinks = document.querySelectorAll('.burger__navigation a');

if (burgerBtn && burger && closeBtn) {
  let scrollPosition = 0;

  const lockScroll = () => {
    scrollPosition = window.scrollY || window.pageYOffset;
    window.lenis?.stop();
    html.classList.add('html--lock');
    body.classList.add('body--lock');
    body.style.position = 'fixed';
    body.style.top = `-${scrollPosition}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
  };

  const unlockScroll = () => {
    html.classList.remove('html--lock');
    body.classList.remove('body--lock');
    body.style.position = '';
    body.style.top = '';
    body.style.left = '';
    body.style.right = '';
    body.style.width = '';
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
