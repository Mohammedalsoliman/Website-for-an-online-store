// إضافة تأثير تفعيل الرابط الحالي لكل من النافبار العلوي والسفلي
// هذا الكود اختياري لمحاكاة سلوك حقيقي، يمكن حذفه أو تعديله.
document.addEventListener("DOMContentLoaded", function () {
    // تحديد جميع الروابط في navbar العلوي والسفلي
    const navLinks = document.querySelectorAll(".navbar .nav-link");
    // إضافة مستمع حدث لكل رابط
    navLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            // منع السلوك الافتراضي فقط للروابط التي تحمل href="#"
            // حتى لا يختفي المحتوى ولكن عملياً يمكن تعديله حسب الحاجة.
            if (this.getAttribute("href") === "#") {
                e.preventDefault();
            }
            // إزالة الـ active من جميع الروابط في نفس النطاق (الأب المشترك)
            const parentContainer = this.closest(".navbar");
            if (parentContainer) {
                const allLinks = parentContainer.querySelectorAll(".nav-link");
                allLinks.forEach((link) => link.classList.remove("active"));
                this.classList.add("active");
            }
        });
    });
});

// swiper
const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: false,
    // If we need pagination
    // pagination: {
    //     el: '.swiper-pagination',
    // },
    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    // And if we need scrollbar
    scrollbar: {
        el: '.swiper-scrollbar',
    },
    breakpoints: {
        300: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        450: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 40,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 40,
        },
    },
});

// init Isotope
var $products = $('.all-products').isotope({
    // options
    originLeft: false
});
// filter items on button click
$('.filter-button-group').on('click', 'button', function () {
    var filterValue = $(this).attr('data-filter');
    $products.isotope({ filter: filterValue });
});
