const conciergeMonthsSection = document.querySelector('.calendar');

if (conciergeMonthsSection && window.Swiper) {
    const monthButtons = Array.from(conciergeMonthsSection.querySelectorAll('.calendar__tab-item'));
    const monthTemplates = Array.from(
        document.querySelectorAll('.calendar__month-template[data-month]'),
    );
    const monthSliderElement = conciergeMonthsSection.querySelector('#concierge-months-slider');
    const monthSliderTrack = conciergeMonthsSection.querySelector('.calendar_slider-track');
    const monthEventsList = conciergeMonthsSection.querySelector('#concierge-months-events');
    const monthControls = conciergeMonthsSection.querySelector('.calendar__controls');
    const monthSliderNextButton = conciergeMonthsSection.querySelector('.calendar__controls .slider-button_next');
    const monthSliderPrevButton = conciergeMonthsSection.querySelector('.calendar__controls .slider-button_prev');
    const tabsContainer = conciergeMonthsSection.querySelector('#concierge-months-tabs');
    const tabsTrack = conciergeMonthsSection.querySelector('.calendar__tab-list');
    const tabletMediaQuery = window.matchMedia('(max-width: 768px)');
    const mobileSliderTemplate = document.querySelector('.calendar__mobile-slider-template');

    let monthTabsSlider = null;
    let monthContentSlider = null;
    let mobileSlider = null;

    const templatesByMonth = monthTemplates.reduce((accumulator, template) => {
        const month = template.dataset.month;
        if (month) accumulator[month] = template;
        return accumulator;
    }, {});

    monthButtons.forEach((button) => {
        const month = button.dataset.month;
        const template = templatesByMonth[month];
        const countNode = button.querySelector('.calendar__tab-count');
        const eventsCount = template
            ? template.content.querySelectorAll('.concierge-months__events li').length
            : 0;

        if (countNode) {
            countNode.textContent = `[${eventsCount}]`;
        }
    });

    const initTabsSliderIfNeeded = () => {
        if (!tabsContainer || !tabsTrack) return;

        const shouldSlider = tabsTrack.scrollWidth > tabsContainer.clientWidth + 2;

        if (shouldSlider && !monthTabsSlider) {
            monthTabsSlider = new Swiper(tabsContainer, {
                slidesPerView: 'auto',
                spaceBetween: 16,
                freeMode: true,
                allowTouchMove: true,
            });

            const activeIndex = monthButtons.findIndex((button) => button.classList.contains('is-active'));
            if (activeIndex >= 0) {
                monthTabsSlider.slideTo(activeIndex, 0, false);
            }
        }

        if (!shouldSlider && monthTabsSlider) {
            monthTabsSlider.destroy(true, true);
            monthTabsSlider = null;
        }

        if (monthTabsSlider) {
            monthTabsSlider.update();
        }
    };

    const destroyMobileSlider = () => {
        if (mobileSlider) {
            mobileSlider.destroy(true, true);
            mobileSlider = null;
        }

        const existingMobileBlock = conciergeMonthsSection.querySelector('.calendar__mobile-slider-block');
        if (existingMobileBlock) {
            existingMobileBlock.remove();
        }
    };

    const renderMobileSlider = (activeEventItem, eventSlides) => {
        if (!activeEventItem || !tabletMediaQuery.matches || !mobileSliderTemplate) {
            destroyMobileSlider();
            return;
        }

        destroyMobileSlider();

        const templateRoot = mobileSliderTemplate.content.firstElementChild;
        if (!templateRoot) return;

        const mobileBlock = templateRoot.cloneNode(true);
        const mobileTrack = mobileBlock.querySelector('.calendar_slider-track');
        if (!mobileTrack) return;

        mobileTrack.innerHTML = eventSlides.join('');
        activeEventItem.insertAdjacentElement('afterend', mobileBlock);

        requestAnimationFrame(() => {
            mobileBlock.classList.add('is-visible');
        });

        const mobileSliderElement = mobileBlock.querySelector('.calendar_slider--mobile');
        const mobileNextButton = mobileBlock.querySelector('.slider-button_next');
        const mobilePrevButton = mobileBlock.querySelector('.slider-button_prev');

        if (!mobileSliderElement || !mobileNextButton || !mobilePrevButton) return;

        requestAnimationFrame(() => {
            mobileSlider = new Swiper(mobileSliderElement, {
                slidesPerView: 1,
                spaceBetween: 0,
                speed: 450,
                navigation: {
                    nextEl: mobileNextButton,
                    prevEl: mobilePrevButton,
                },
                allowTouchMove: true,
                simulateTouch: true,
            });
            mobileSlider.update();
        });
    };

    const renderMonth = (monthKey) => {
        if (!monthSliderTrack || !monthEventsList || !monthSliderElement) return;

        destroyMobileSlider();

        const template = templatesByMonth[monthKey];
        if (!template) {
            monthSliderTrack.innerHTML = '';
            monthEventsList.innerHTML = '<li><span>No events yet</span><time>—</time></li>';
            if (monthContentSlider) {
                monthContentSlider.destroy(true, true);
                monthContentSlider = null;
            }
            if (monthControls) {
                monthControls.hidden = true;
            }
            monthSliderElement.hidden = true;
            return;
        }

        const sourceEventNodes = Array.from(template.content.querySelectorAll('.concierge-months__events li'));
        const sourceSlideNodes = Array.from(template.content.querySelectorAll('.calendar__slide'));

        if (sourceEventNodes.length === 0) {
            monthSliderTrack.innerHTML = '';
            monthEventsList.innerHTML = '<li><span>No events yet</span><time>—</time></li>';
            if (monthContentSlider) {
                monthContentSlider.destroy(true, true);
                monthContentSlider = null;
            }
            if (monthControls) {
                monthControls.hidden = true;
            }
            monthSliderElement.hidden = true;
            return;
        }


        monthEventsList.innerHTML = sourceEventNodes.map((node) => node.outerHTML).join('');
        const eventsItems = Array.from(monthEventsList.querySelectorAll('li'));

        eventsItems.forEach((item, index) => {
            item.dataset.eventIndex = String(index);
            item.tabIndex = 0;
            item.setAttribute('role', 'button');
        });

        const slidesByEvent = new Map();
        eventsItems.forEach((_, index) => {
            slidesByEvent.set(String(index), []);
        });

        sourceSlideNodes.forEach((slideNode, slideIndex) => {
            const explicitEvent = slideNode.dataset.eventIndex;
            const eventIndex = explicitEvent && slidesByEvent.has(explicitEvent)
                ? explicitEvent
                : String(Math.min(slideIndex, Math.max(eventsItems.length - 1, 0)));

            const group = slidesByEvent.get(eventIndex);
            if (group) {
                group.push(slideNode.outerHTML);
            }
        });


        const setActiveEvent = (eventIndex) => {
            eventsItems.forEach((item) => item.classList.remove('is-active'));
            const activeEvent = eventsItems[eventIndex] || eventsItems[0];
            if (activeEvent) activeEvent.classList.add('is-active');
        };

        const renderEventSlider = (eventIndex) => {
            const key = String(eventIndex);
            const eventSlides = slidesByEvent.get(key) || [];
            const slidesMarkup = eventSlides.length > 0 ? eventSlides : [];

            if (monthContentSlider) {
                monthContentSlider.destroy(true, true);
                monthContentSlider = null;
            }

            if (slidesMarkup.length === 0) {
                monthSliderTrack.innerHTML = '';
                if (monthControls) {
                    monthControls.hidden = true;
                }
                monthSliderElement.hidden = true;
                destroyMobileSlider();
                setActiveEvent(eventIndex);
                return;
            }

            const activeEventItem = eventsItems[eventIndex] || eventsItems[0] || null;
            renderMobileSlider(activeEventItem, slidesMarkup);

            if (tabletMediaQuery.matches) {
                if (monthContentSlider) {
                    monthContentSlider.destroy(true, true);
                    monthContentSlider = null;
                }
                monthSliderTrack.innerHTML = '';
                if (monthControls) {
                    monthControls.hidden = true;
                }
                monthSliderElement.hidden = true;
                setActiveEvent(eventIndex);
                return;
            }

            destroyMobileSlider();

            monthSliderElement.hidden = false;
            if (monthControls) {
                monthControls.hidden = false;
            }

            monthSliderTrack.innerHTML = slidesMarkup.join('');

            const eventDate = eventsItems[eventIndex]?.querySelector('time')?.textContent?.trim() || '';
            Array.from(monthSliderTrack.querySelectorAll('.calendar__slide')).forEach((slide) => {
                const image = slide.querySelector('.calendar__slide-image');
                if (!image) return;

                let dateBadge = slide.querySelector('.calendar__slide-date');
                if (!dateBadge) {
                    dateBadge = document.createElement('span');
                    dateBadge.className = 'calendar__slide-date';
                    image.insertAdjacentElement('afterend', dateBadge);
                }
                dateBadge.textContent = eventDate;
            });

            monthContentSlider = new Swiper(monthSliderElement, {
                slidesPerView: 1,
                spaceBetween: 0,
                speed: 450,
                navigation: {
                    nextEl: monthSliderNextButton,
                    prevEl: monthSliderPrevButton,
                },
            });

            setActiveEvent(eventIndex);
        };

        eventsItems.forEach((item, index) => {
            const onSelectEvent = () => {
                renderEventSlider(index);
            };

            item.addEventListener('click', onSelectEvent);
            item.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectEvent();
                }
            });
        });

        renderEventSlider(0);
    };

    const setActiveMonth = (monthKey, index) => {
        monthButtons.forEach((button) => button.classList.remove('is-active'));

        const nextButton =
            monthButtons.find((button) => button.dataset.month === monthKey) || monthButtons[index];
        if (!nextButton) return;

        nextButton.classList.add('is-active');
        renderMonth(monthKey);

        if (monthTabsSlider && Number.isInteger(index)) {
            monthTabsSlider.update();
            monthTabsSlider.slideTo(index, 300, false);
        }
    };

    monthButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            setActiveMonth(button.dataset.month, index);
        });
    });

    const initialMonth =
        monthButtons.find((button) => button.classList.contains('is-active'))?.dataset.month ||
        monthButtons[0]?.dataset.month;

    if (initialMonth) {
        setActiveMonth(initialMonth, monthButtons.findIndex((button) => button.dataset.month === initialMonth));
    }

    initTabsSliderIfNeeded();
    window.addEventListener('load', initTabsSliderIfNeeded);
    window.addEventListener('resize', initTabsSliderIfNeeded);
    tabletMediaQuery.addEventListener('change', () => {
        const activeMonthButton =
            monthButtons.find((button) => button.classList.contains('is-active')) || monthButtons[0];
        const activeMonth = activeMonthButton?.dataset.month;
        if (!activeMonth) return;

        setActiveMonth(activeMonth, monthButtons.findIndex((button) => button.dataset.month === activeMonth));
    });
}
