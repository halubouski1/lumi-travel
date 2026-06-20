// preloader

const preloader = document.getElementById('preloader');
const preloaderStartTime = performance.now();
const minPreloaderTime = 1200;
const maxPreloaderTime = 2500;

let preloaderHideTimeoutId;
let preloaderMaxTimeoutId;

if (preloader) {
  document.body.style.overflow = 'hidden';
}

const hidePreloader = () => {
  if (!preloader) return;
  if (preloader.classList.contains('is-hidden')) return;

  clearTimeout(preloaderHideTimeoutId);
  clearTimeout(preloaderMaxTimeoutId);

  preloader.classList.add('is-hidden');
  document.body.style.overflow = '';
  setTimeout(() => preloader.remove(), 650);
};

if (preloader) {
  preloaderMaxTimeoutId = setTimeout(hidePreloader, maxPreloaderTime);
}

window.addEventListener(
  'load',
  () => {
    const elapsed = performance.now() - preloaderStartTime;
    const delay = Math.max(0, minPreloaderTime - elapsed);
    preloaderHideTimeoutId = setTimeout(hidePreloader, delay);
  },
  { once: true },
);

if (window.scrollY > 0) {
  window.scrollTo(0, 0); // Сбросить прокрутку в начало при загрузке
}

const classesToExclude = ['burger', 'modal'];

function getCurrentScale() {
  const body = document.body;
  const transform = window.getComputedStyle(body).transform;
  if (transform && transform !== 'none') {
    const matrix = transform.match(/matrix\(([^)]+)\)/);
    if (matrix) {
      const values = matrix[1].split(',');
      return parseFloat(values[0]) || 1;
    }
  }
  return 1;
}

// Переменная для отслеживания текущего масштаба
let currentScale = getCurrentScale();

// Инициализация Lenis с обновленными настройками
const lenis = new Lenis({
  duration: 2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  infinite: false,
  autoRaf: true,
  autoResize: true,
  syncTouch: false,

  // Функция предотвращения скролла для определенных элементов
  prevent: (node) => {
    return classesToExclude.some(
      (className) => node.classList.contains(className) || node.closest(`.${className}`),
    );
  },

  // Виртуальный скролл для обработки автоскейла
  virtualScroll: (e) => {
    const newScale = getCurrentScale();

    if (newScale !== currentScale) {
      currentScale = newScale;
    }

    if (currentScale !== 1) {
      e.deltaY = e.deltaY / currentScale;
      e.deltaX = e.deltaX / currentScale;
    }

    return true;
  },
});

window.lenis = lenis;

let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    currentScale = getCurrentScale();
    lenis.resize(); // Обновляем размеры Lenis
  }, 100);
});

window.addEventListener('load', () => {
  classesToExclude.forEach((className) => {
    document.querySelectorAll(`.${className}`).forEach((element) => {
      element.setAttribute('data-lenis-prevent', '');
    });
  });
});

lenis.on('scroll', (e) => {
  // console.log('Scroll event:', e);
});

// popup

const consultationTriggers = document.querySelectorAll('[data-modal-trigger]');
const consultationModal = document.querySelector('.modal');
const body = document.body;
const html = document.documentElement;

if (consultationTriggers.length && consultationModal) {
  const consultationCloseElement = consultationModal?.querySelector('[data-modal-close]');
  const consultationForm = consultationModal?.querySelector('.modal__form');

  const openConsultationModal = () => {
    if (!consultationModal) return;

    consultationModal.classList.add('is-open');

    html.classList.add('html--lock');
    body.classList.add('body--lock');

  };

  const closeConsultationModal = () => {
    if (!consultationModal) return;

    consultationModal.classList.remove('is-open');

    html.classList.remove('html--lock');
    body.classList.remove('body--lock');
  };

  consultationTriggers.forEach((trigger) => {

    trigger.addEventListener('click', openConsultationModal);

  });

  consultationCloseElement?.addEventListener('click', closeConsultationModal);

  consultationModal?.addEventListener('click', (event) => {
    if (event.target === consultationModal) {
      closeConsultationModal();
    }
  });

  consultationForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(consultationForm);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString(),
    })
      .then(() => {
        closeConsultationModal();
        consultationForm.reset();
      })
      .catch((error) => alert(error));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && consultationModal?.classList.contains('is-open')) {
      closeConsultationModal();
    }
  });
}



// WhatsApp widget — show after scrolling past hero
const whatsappWidget = document.querySelector('.whatsapp-widget');
if (whatsappWidget) {
  window.addEventListener('scroll', () => {
    whatsappWidget.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.75);
  }, { passive: true });
}

//Fade-in

gsap.utils.toArray('.fade-in').forEach((element) => {
  gsap.from(element, {
    opacity: 0,
    y: 40,
    duration: 1,
    scrollTrigger: {
      trigger: element,
      start: 'top 90%',
      toggleActions: 'play none none none',
    },
  });
});

window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});

//costumers gallery
const blocks = document.querySelectorAll('.costumers__block');

blocks.forEach((block) => {
  block.addEventListener('mouseenter', () => {
    blocks.forEach((b) => b.classList.remove('active'));
    block.classList.add('active');
  });
});



//Mask for phone
const phoneInputs = document.querySelectorAll('input[type="tel"]');

phoneInputs.forEach((input) => {
  if (!input) return;


  input.setAttribute("placeholder", "+1 (000)-000-00-00");

  function formatPhone(digits) {
    digits = digits.slice(0, 10);
    let result = "";

    if (digits.length > 0) {
      result = "+1 (" + digits.slice(0, 3);
    }
    if (digits.length >= 3) {
      result += ")-" + digits.slice(3, 6);
    }
    if (digits.length >= 6) {

      result += "-" + digits.slice(6, 8);
    }
    if (digits.length >= 8) {

      result += "-" + digits.slice(8, 10);
    }
    return result;
  }

  function getDigits(value) {
    return value.replace(/^\+1/, "").replace(/\D/g, "");
  }

  input.addEventListener("input", (e) => {
    const digits = getDigits(e.target.value);
    e.target.value = formatPhone(digits);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {
      const digits = getDigits(input.value);

      if (digits.length > 0) {
        e.preventDefault();
        input.value = formatPhone(digits.slice(0, -1));
      }
    }
  });
});