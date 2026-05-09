const partnershipSection = document.querySelector('.partnership');

if (partnershipSection && window.Swiper) {
    const sliderElement = partnershipSection.querySelector('#partnership-slider');
    const trackContainer = partnershipSection.querySelector('.partnership__slider-track');


    if (sliderElement) {
        const slidesCount = sliderElement.querySelectorAll('.swiper-slide').length;

        trackContainer.innerHTML = '';
        for (let index = 0; index < slidesCount; index += 1) {
            const trackItem = document.createElement('div');
            trackItem.className = `partnership__slider-track-item ${index === 0 ? 'is-active' : ''}`;
            trackContainer.append(trackItem);
        }

        const trackItems = Array.from(trackContainer.querySelectorAll('.partnership__slider-track-item'));

        const setActiveTrack = (activeIndex) => {
            trackItems.forEach((item, index) => {
                item.classList.toggle('is-active', index === activeIndex);
            });
        };

        new Swiper(sliderElement, {
            slidesPerView: 1,
            spaceBetween: 100,
            speed: 500,
            allowTouchMove: true,
            simulateTouch: true,
            navigation: {
                nextEl: '.partnership-button_next',
                prevEl: '.partnership-button_prev',
            },
            on: {
                slideChange(swiper) {
                    setActiveTrack(swiper.activeIndex);
                },
            },
        });

    }
}

