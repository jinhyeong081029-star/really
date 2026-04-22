$(function () {
    $(window).on('scroll', function () {
        console.log($(window).scrollTop());

        let num = $(window).scrollTop();

        if (num > 0) {
            $('.header').addClass('on')
        } else {
            $('.header').removeClass('on')
        }


        if (num > 800) {
            $('.to_top').addClass('on')
        } else {
            $('.to_top').removeClass('on')
        }
    });

    $('.to_top').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 1000)
    })
});

$(function () {
    lucide.createIcons();
});

$(function () {
    const main_visual_slide = new Swiper('.main_visual_slide', {
        effect: 'fade',   // 핵심
        loop: true,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false
        },

        fadeEffect: {
            crossFade: true   // 자연스럽게 겹치면서 전환
        },

        pagination: {
            el: '.main_visual .page',
            clickable: true,
        },

        navigation: {
            nextEl: '.main_visual .arrows .next',
            prevEl: '.main_visual .arrows .prev',
        },

        speed: 1000
    });


    const main_info_slide = new Swiper('.main_info_slide', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 24,
        breakpoints: {
            640: {
                slidesPerView: 2
            },
            1024: {
                slidesPerView: 3,
            }
        },

        pagination: {
            el: '.main_info .page',
            clickable: true,
        },

        navigation: {
            nextEl: '.main_info .arrows .next',
            prevEl: '.main_info .arrows .prev',
        },
    })
})