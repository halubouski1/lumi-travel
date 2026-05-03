const destinationsSection = document.querySelector('.destinations');

if (destinationsSection) {
    const sliderElement = destinationsSection.querySelector('#destinations-slider');
    const directionButtons = Array.from(destinationsSection.querySelectorAll('.destinations__direction'));
    const tabletMediaQuery = window.matchMedia('(max-width: 768px)');
    const mobileSliderTemplate = document.querySelector('.destinations__mobile-slider-template');
    const slideTemplates = Array.from(
        document.querySelectorAll('.destinations__slides-template[data-direction]'),
    );

    let mobileSlider = null;

    const destroyMobileSlider = () => {
        if (mobileSlider) {
            mobileSlider.destroy(true, true);
            mobileSlider = null;
        }

        const existingMobileBlock = destinationsSection.querySelector('.destinations__mobile-slider-block');
        if (existingMobileBlock) {
            existingMobileBlock.remove();
        }
    };

    const renderMobileSlider = (activeButton, directionSlides) => {
        if (!activeButton) return;

        if (!tabletMediaQuery.matches) {
            destroyMobileSlider();
            return;
        }

        const activeItem = activeButton.closest('li');
        if (!activeItem) return;
        if (!mobileSliderTemplate) return;

        destroyMobileSlider();

        const templateRoot = mobileSliderTemplate.content.firstElementChild;
        if (!templateRoot) return;

        const mobileBlock = templateRoot.cloneNode(true);
        const mobileTrack = mobileBlock.querySelector('.destinations__slider-track');
        if (!mobileTrack) return;

        mobileTrack.innerHTML = directionSlides.join('');

        activeItem.append(mobileBlock);
        //animation
        requestAnimationFrame(() => {
            mobileBlock.classList.add('is-visible');
        });

        const mobileSliderElement = mobileBlock.querySelector('.destinations__slider-wrapper--mobile');
        const nextButton = mobileBlock.querySelector('.slider-button_next');
        const prevButton = mobileBlock.querySelector('.slider-button_prev');

        if (!mobileSliderElement || !nextButton || !prevButton) return;

        mobileSlider = new Swiper(mobileSliderElement, {
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 450,
            navigation: {
                nextEl: nextButton,
                prevEl: prevButton,
            },
            allowTouchMove: true,
            simulateTouch: true,
        });
    };

    const destinationsContent = slideTemplates.reduce((accumulator, template) => {
        const directionKey = template.dataset.direction;
        if (directionKey) {
            accumulator[directionKey] = template.innerHTML.trim();
        }
        return accumulator;
    }, {});

    const parseSlides = (slidesMarkup) => {
        if (!slidesMarkup) return [];
        const tempContainer = document.createElement('div');
        tempContainer.innerHTML = slidesMarkup;
        return Array.from(tempContainer.querySelectorAll('.destinations__slide')).map(
            (slide) => slide.outerHTML,
        );
    };

    const initialDirection =
        directionButtons.find((button) => button.classList.contains('is-active'))?.dataset.direction ||
        directionButtons[0]?.dataset.direction;

    if (!sliderElement || !window.Swiper || !initialDirection) {
    } else {
        const initialSlidesMarkup = destinationsContent[initialDirection] || '';
        const initialSlides = parseSlides(initialSlidesMarkup);
        const sliderTrack = sliderElement.querySelector('.destinations__slider-track');

        if (sliderTrack && initialSlides.length > 0) {
            sliderTrack.innerHTML = initialSlides.join('');
        }

        const destinationsSlider = new Swiper(sliderElement, {
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 450,
            navigation: {
                nextEl: '.slider-button_next',
                prevEl: '.slider-button_prev',
            },
            allowTouchMove: true,
            simulateTouch: true,
        });



        const setDirection = (directionKey, buttonIndex) => {
            const directionSlidesMarkup = destinationsContent[directionKey];
            if (!directionSlidesMarkup) return;
            const directionSlides = parseSlides(directionSlidesMarkup);
            if (directionSlides.length === 0) return;

            const activeButton = directionButtons[buttonIndex] || directionButtons[0];
            renderMobileSlider(activeButton, directionSlides);

            if (tabletMediaQuery.matches) {
                return;
            }


            destinationsSlider.removeAllSlides();
            destinationsSlider.appendSlide(directionSlides);
            destinationsSlider.slideTo(0, 0);
            destinationsSlider.update();

        };

        directionButtons.forEach((button, index) => {
            button.addEventListener('click', () => {
                directionButtons.forEach((directionButton) => {
                    directionButton.classList.remove('is-active');
                });

                button.classList.add('is-active');
                setDirection(button.dataset.direction, index);
            });
        });

        const initialIndex = directionButtons.findIndex(
            (button) => button.dataset.direction === initialDirection,
        );

        setDirection(initialDirection, initialIndex >= 0 ? initialIndex : 0);

        const handleViewportChange = () => {
            const activeButton =
                directionButtons.find((button) => button.classList.contains('is-active')) ||
                directionButtons[0];
            const activeDirection = activeButton?.dataset.direction;
            if (!activeDirection) return;
            const activeSlidesMarkup = destinationsContent[activeDirection] || '';
            const activeSlides = parseSlides(activeSlidesMarkup);
            if (activeSlides.length === 0) return;

            renderMobileSlider(activeButton, activeSlides);

            if (!tabletMediaQuery.matches) {
                destinationsSlider.removeAllSlides();
                destinationsSlider.appendSlide(activeSlides);
                destinationsSlider.slideTo(0, 0);
                destinationsSlider.update();
            }
        };

        tabletMediaQuery.addEventListener('change', handleViewportChange);
    }
}
