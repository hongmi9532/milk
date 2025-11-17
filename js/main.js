var swiper = new Swiper(".mySwiper", {
  slidesPerView: 3, // 기본: 웹
  spaceBetween: 30,
  freeMode: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    // 태블릿 (가로 기준)
    768: {
      slidesPerView: 3,
      spaceBetween: 24,
      centeredSlides: false
    },
    // 모바일
    0: {
      slidesPerView: 1,
      spaceBetween: 10,
      centeredSlides: true,   // 중앙 배치
    }
  }
});