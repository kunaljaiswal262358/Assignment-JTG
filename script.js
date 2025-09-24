const toggler = document.querySelector(".nav-toggler");
const navItems = document.querySelector(".nav-items");

toggler.addEventListener("click", () => {
  const isOpen = navItems.classList.toggle("nav-open");

  toggler.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    document.querySelector('.nav-items').classList.remove('.nav-open')
  }
});

const swiper = new Swiper(".swiper", {
  loop: true,
  slidesPerView: 1,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 3.5,
      spaceBetween: 25,
    },
  },
});
