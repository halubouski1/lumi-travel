const destinationsSection = document.querySelector('.destinations');

if (destinationsSection) {
    const sliderElement = destinationsSection.querySelector('#destinations-slider');
    const descriptionElement = destinationsSection.querySelector('.destinations__description');
    // const progressElement = destinationsSection.querySelector('.destinations__scale-progress');
    const directionButtons = Array.from(destinationsSection.querySelectorAll('.destinations__direction'));

    const destinationsContent = {
        'saint-tropez': {
            summary: 'Handpicked residences for those who appreciate privacy and premium comfort',
            slides: [
                {
                    image: './assets/img/insights1.webp',
                    title: 'Villas with complete privacy and seamless concierge support',
                    text: 'Quiet addresses near the bay, selected for comfort and intimate atmosphere.',
                },
                {
                    image: './assets/img/categories1.webp',
                    title: 'Sunrise terraces crafted for slow mornings and sea horizons',
                    text: 'Every stay is composed around rhythm, light and effortless service.',
                },
                {
                    image: './assets/img/itemsSlider1.webp',
                    title: 'Sophisticated hideaways balancing design and discretion',
                    text: 'Spaces where every detail supports rest, elegance and privacy.',
                },
            ],
        },
        ramatuelle: {
            summary: 'Rustic-chic estates hidden among pines and coastal vineyards',
            slides: [
                {
                    image: './assets/img/insights2.webp',
                    title: 'Countryside retreats with direct access to secluded beaches',
                    text: 'Private villas that blend local character with refined contemporary comfort.',
                },
                {
                    image: './assets/img/categories2.webp',
                    title: 'Garden residences curated for long summer gatherings',
                    text: 'A calm setting for slow living, curated dining and private moments.',
                },
                {
                    image: './assets/img/itemsSlider2.webp',
                    title: 'Minimalist sanctuaries surrounded by Mediterranean nature',
                    text: 'Thoughtfully chosen homes where architecture follows landscape.',
                },
            ],
        },
        gassin: {
            summary: 'Elevated residences with panoramic views over the Gulf',
            slides: [
                {
                    image: './assets/img/insights3.webp',
                    title: 'Hilltop homes with wide terraces and sunset viewpoints',
                    text: 'A collection of properties selected for perspective and peace.',
                },
                {
                    image: './assets/img/categories3.webp',
                    title: 'Refined interiors inspired by contemporary Riviera aesthetics',
                    text: 'Soft palettes, natural textures and discreet premium service.',
                },
                {
                    image: './assets/img/itemsSlider3.webp',
                    title: 'Private compounds designed for families and close friends',
                    text: 'Comfort-led layouts with elegant social spaces and quiet zones.',
                },
            ],
        },
        grimaud: {
            summary: 'Canal-side and hillside homes with timeless Provençal charm',
            slides: [
                {
                    image: './assets/img/insights4.webp',
                    title: 'Waterfront residences paired with private mobility service',
                    text: 'Stay close to the harbor while preserving comfort and tranquility.',
                },
                {
                    image: './assets/img/categories4.webp',
                    title: 'Elegant villas where tradition meets modern functionality',
                    text: 'Carefully restored addresses with elevated hospitality standards.',
                },
                {
                    image: './assets/img/itemsSlider4.webp',
                    title: 'Family-ready homes with generous outdoor living zones',
                    text: 'Designed for relaxed days and memorable evenings together.',
                },
            ],
        },
        'la-croix-valmer': {
            summary: 'Coastal escapes with immediate access to wild beaches and coves',
            slides: [
                {
                    image: './assets/img/categories5.webp',
                    title: 'Sea-facing residences made for restorative coastal retreats',
                    text: 'A quiet collection near nature trails and crystal-clear water.',
                },
                {
                    image: './assets/img/categories6.webp',
                    title: 'Design-led villas with shaded patios and soft natural light',
                    text: 'Premium comfort arranged around open air and calm movement.',
                },
                {
                    image: './assets/img/newCollection.webp',
                    title: 'Low-density hideaways emphasizing serenity and privacy',
                    text: 'Ideal for a slower pace and meaningful, uninterrupted rest.',
                },
            ],
        },
        'saint-jean-cap-ferrat': {
            summary: 'Iconic peninsula addresses known for prestige and intimacy',
            slides: [
                {
                    image: './assets/img/catalogCards/co-1-1.webp',
                    title: 'Legendary waterfront villas with curated concierge programs',
                    text: 'A rare portfolio crafted for the most discerning travelers.',
                },
                {
                    image: './assets/img/catalogCards/co-1-2.webp',
                    title: 'Architectural residences with private wellness experiences',
                    text: 'Each stay combines sophistication, comfort and absolute discretion.',
                },
                {
                    image: './assets/img/catalogCards/co-1-3.webp',
                    title: 'Garden estates balancing grandeur and personal tranquility',
                    text: 'Large private grounds designed for seamless luxury living.',
                },
            ],
        },
        'villefranche-sur-mer': {
            summary: 'Bay-view apartments and villas close to historic waterfront life',
            slides: [
                {
                    image: './assets/img/catalogCards/co-2-1.webp',
                    title: 'Residence collection above the harbor with cinematic vistas',
                    text: 'Ideal for cultural stays with intimate sea-facing comfort.',
                },
                {
                    image: './assets/img/catalogCards/co-2-2.webp',
                    title: 'Contemporary homes connected to art and gastronomy routes',
                    text: 'A refined base for discovering Riviera heritage with ease.',
                },
                {
                    image: './assets/img/catalogCards/co-2-3.webp',
                    title: 'Quiet hillside villas with immediate access to the coast',
                    text: 'Balanced itineraries between secluded rest and vibrant promenades.',
                },
            ],
        },
        courchevel: {
            summary: 'Alpine chalets with tailored winter and wellness programs',
            slides: [
                {
                    image: './assets/img/singleNews2.webp',
                    title: 'Slope-side chalets with private spa and ski concierge',
                    text: 'Seamless mountain journeys designed around comfort and pace.',
                },
                {
                    image: './assets/img/singleNews3.webp',
                    title: 'Contemporary alpine residences for family winter escapes',
                    text: 'Warm materials, panoramic views and deeply personal service.',
                },
                {
                    image: './assets/img/singleNews4.webp',
                    title: 'Prestige addresses in prime altitude locations',
                    text: 'Exclusive homes combining sport, relaxation and privacy.',
                },
            ],
        },
        meribel: {
            summary: 'Forest-framed mountain homes for authentic alpine immersion',
            slides: [
                {
                    image: './assets/img/returns-mobile.webp',
                    title: 'Cosy chalets with modern comfort and private chef options',
                    text: 'An ideal setting for tranquil mornings and active winter days.',
                },
                {
                    image: './assets/img/news/news1.webp',
                    title: 'Mountain residences with direct access to alpine routes',
                    text: 'A curated selection focused on warmth, function and style.',
                },
                {
                    image: './assets/img/news/news2.webp',
                    title: 'Timber-and-stone homes designed for long seasonal stays',
                    text: 'Thoughtful layouts where shared moments and privacy coexist.',
                },
            ],
        },
    };

    const makeSlideMarkup = (slide) => {
        return `
      <div class="swiper-slide destinations__slide">
        <img src="${slide.image}" alt="Residence" class="destinations__slide-image" />
        <p class="destinations__slide-title">${slide.title}</p>
        <p class="destinations__slide-text">${slide.text}</p>
      </div>
    `;
    };

    const initialDirection =
        directionButtons.find((button) => button.classList.contains('is-active'))?.dataset.direction ||
        directionButtons[0]?.dataset.direction;

    if (!sliderElement || !window.Swiper || !initialDirection) {
        // no-op if dependencies or markup are missing
    } else {
        const initialSlides = destinationsContent[initialDirection]?.slides || [];
        const sliderTrack = sliderElement.querySelector('.destinations__slider-track');

        if (sliderTrack) {
            sliderTrack.innerHTML = initialSlides.map(makeSlideMarkup).join('');
        }

        const destinationsSlider = new Swiper(sliderElement, {
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 450,
            navigation: {
                nextEl: '.destinations__control_next',
                prevEl: '.destinations__control_prev',
            },
            allowTouchMove: true,
            simulateTouch: true,
        });

        // const setScale = (buttonIndex) => {
        //     if (!progressElement || directionButtons.length === 0) return;
        //     const ratio = (buttonIndex + 1) / directionButtons.length;
        //     progressElement.style.transform = `scaleY(${ratio})`;
        // };

        const setDirection = (directionKey, buttonIndex) => {
            const destination = destinationsContent[directionKey];
            if (!destination) return;

            if (descriptionElement) {
                descriptionElement.textContent = `[${destination.summary}]`;
            }

            // if (backgroundElement) {
            //     backgroundElement.src = destination.background;
            //     backgroundElement.alt = directionKey;
            // }

            destinationsSlider.removeAllSlides();
            destinationsSlider.appendSlide(destination.slides.map(makeSlideMarkup));
            destinationsSlider.slideTo(0, 0);
            destinationsSlider.update();

            // setScale(buttonIndex);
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
    }
}
