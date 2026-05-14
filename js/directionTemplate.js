const hotelsSection = document.querySelector('.hotels');

if (hotelsSection && window.Swiper) {
    const sliderElement = hotelsSection.querySelector('#d-template-slider');

    // const trackContainer = hotelsSection.querySelector('.hotels__slider-track');


    if (sliderElement) {
        const slidesCount = sliderElement.querySelectorAll('.swiper-slide').length;

        // trackContainer.innerHTML = '';
        // for (let index = 0; index < slidesCount; index += 1) {
        //     const trackItem = document.createElement('div');
        //     trackItem.className = `partnership__slider-track-item ${index === 0 ? 'is-active' : ''}`;
        //     trackContainer.append(trackItem);
        // }

        // const trackItems = Array.from(trackContainer.querySelectorAll('.partnership__slider-track-item'));

        // const setActiveTrack = (activeIndex) => {
        //     trackItems.forEach((item, index) => {
        //         item.classList.toggle('is-active', index === activeIndex);
        //     });
        // };

        new Swiper(sliderElement, {
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 500,
            allowTouchMove: true,
            simulateTouch: true,
            navigation: {
                nextEl: '.slider-button_next',
                prevEl: '.slider-button_prev',
            },
            pagination: {
                el: '.slider__pagination',
                type: 'progressbar',
            },
            breakpoints: {
                992: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
            }

            // on: {
            //     slideChange(swiper) {
            //         setActiveTrack(swiper.activeIndex);
            //     },
            // },
        });

    }
}

