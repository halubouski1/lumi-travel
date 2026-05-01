const clientsSection = document.querySelector('.clients');

if (clientsSection && window.Swiper) {
    const sliderElement = clientsSection.querySelector('#clients-slider');

    if (sliderElement) {
        new Swiper(sliderElement, {
            slidesPerView: 2.6,
            spaceBetween: 24,
            speed: 500,
            navigation: {
                nextEl: '.slider-button_next',
                prevEl: '.slider-button_prev',
            },
            allowTouchMove: true,
            simulateTouch: true,
            breakpoints: {
                1601: {
                    slidesPerView: 2.6,
                    spaceBetween: 33,
                },
                1441: {
                    slidesPerView: 2.6,
                    spaceBetween: 28,
                },
                1201: {
                    slidesPerView: 2.6,
                    spaceBetween: 24,
                },

                // 992: {
                //     slidesPerView: 1.55,
                //     spaceBetween: 16,
                // },
                // 768: {
                //     slidesPerView: 1.3,
                //     spaceBetween: 14,
                // },
                // 0: {
                //     slidesPerView: 1.08,
                //     spaceBetween: 10,
                // },
            },
        });
    }
}
