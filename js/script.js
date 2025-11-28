$(document).ready(function () {
    $('.slider-flow').slick({
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        dots: false,
        infinite: true,
        appendArrows: $('.slider-arrows-custom'),
        prevArrow: '<button type="button" class="slick-prev custom-arrow"><img src="images/arrow_prev.png" alt="Previous"></button>',
        nextArrow: '<button type="button" class="slick-next custom-arrow"><img src="images/arrow_next.png" alt="Next"></button>',
        responsive: [{
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }]
    });
});




$('.site-header-navbtn').on('click', () => {
    $('body').toggleClass('is-nav-open');
});

$('.site-header-nav').on('click', 'a', () => {
    $('body').removeClass('is-nav-open');
});

        $(document).ready(function(){
            // メインスライダーの初期化
            $('#main-slider').slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
                fade: true,
                asNavFor: '#thumbnail-nav', // ナビゲーションとして使用するスライダーを指定
                infinite: true,
            });

            // サムネイルスライダーの初期化
            $('#thumbnail-nav').slick({
                slidesToShow: 6, // サムネイルの表示数
                slidesToScroll: 1,
                asNavFor: '#main-slider', // 連携するメインスライダーを指定
                dots: false,
                centerMode: false,
                focusOnSelect: true, // クリックでメインスライダーを切り替える
                infinite: true,
                arrows: false,
                responsive: [
                    {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 4,
                        }
                    },
                    {
                        breakpoint: 600,
                        settings: {
                            slidesToShow: 4,
                        }
                    }
                ]
            });
        });