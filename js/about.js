const clientsSection = document.querySelector('.clients');

if (clientsSection && window.Swiper) {
    const sliderElement = clientsSection.querySelector('#clients-slider');

    if (sliderElement) {
        const nextButton = clientsSection.querySelector('.slider-button_next');
        const prevButton = clientsSection.querySelector('.slider-button_prev');

        new Swiper(sliderElement, {
            slidesPerView: 1.4,
            spaceBetween: 10,
            slidesOffsetAfter: 18,
            speed: 500,
            slidesPerGroup: 1,
            navigation: {
                nextEl: nextButton,
                prevEl: prevButton,
            },
            allowTouchMove: true,
            simulateTouch: true,
            breakpoints: {
                360: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                430: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                600: {
                    slidesPerView: 2.2,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                },
                992: {
                    slidesPerView: 2.4,
                    spaceBetween: 16,
                },
                1201: {
                    slidesPerView: 2.6,
                    spaceBetween: 24,
                    slidesOffsetAfter: 24,
                },
                1441: {
                    slidesPerView: 2.6,
                    spaceBetween: 28,
                    slidesOffsetAfter: 25,
                },
                1601: {
                    slidesPerView: 2.6,
                    spaceBetween: 33,
                    slidesOffsetAfter: 30,
                },
            },
        });
    }
}
