// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
let header = document.getElementById("header");
const dropBtn = document.querySelectorAll(".dropBtn");
const dropEvent = document.querySelectorAll(".dropEvent");
const dropCloses = document.querySelectorAll(".dropClose");
const overlay = document.getElementById("overlay");
const searchMenu = document.getElementById("searchMenu");

menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  header.classList.toggle("active");
  dropBtn.forEach((item) => {
    item.classList.remove("active");
  });
  dropEvent.forEach((item) => {
    item.classList.remove("active");
  });
  body.classList.remove("hidden");
  overlay.classList.remove("active");
  searchMenu.classList.remove("active");
  body.classList.remove("new");
  header.classList.remove("new");
};
window.addEventListener("click", function (e) {
  if (e.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
    dropBtn.forEach((item) => {
      item.classList.remove("active");
    });
    dropEvent.forEach((item) => {
      item.classList.remove("active");
    });
    body.classList.remove("hidden");
    overlay.classList.remove("active");
  }
});

// menu end
// scroll start
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end

if (searchMenu) {
  const searchBtn = document.getElementById("searchBtn");
  const searchClose = document.getElementById("searchClose");
  searchBtn.onclick = () => {
    searchMenu.classList.toggle("active");
    header.classList.toggle("new");
    body.classList.toggle("new");
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
  };
  searchClose.onclick = () => {
    searchMenu.classList.remove("active");
    header.classList.remove("new");
    body.classList.remove("new");
  };
  window.addEventListener("click", (event) => {
    if (event.target == searchMenu) {
      searchMenu.classList.remove("active");
      body.classList.remove("new");
      header.classList.remove("new");
    }
  });
}
// sliders
// $(function () {
//   $(".accomItem__slider").slick({
//     infinite: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: true,
//     dots: false,
//     fade: true,
//     speed: 600,
//     responsive: [
//       {
//         breakpoint: 930,
//         settings: {},
//       },
//     ],
//   });
// });
// $(function () {
//   $(".modallSlider").slick({
//     infinite: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: true,
//     dots: true,
//     fade: true,
//     speed: 600,
//   });
// });
var swiperRooms = new Swiper(".rooms__inner-slider", {
  slidesPerView: 3,
  watchSlidesProgress: true,
  loop: false,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    200: {
      slidesPerView: 1,
    },
    540: {
      slidesPerView: 2,
    },
    930: {
      slidesPerView: 3,
    },
  },
});
var swiperActivity = new Swiper(".activity__inner-slider", {
  slidesPerView: 1,
  effect: "fade",
  loop: false,
  watchSlidesProgress: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
var swiperAccom = new Swiper(".accomItem__slider", {
  slidesPerView: 1,
  effect: "fade",
  loop: true,
  watchSlidesProgress: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
var swiperModal = new Swiper(".modallSlider", {
  slidesPerView: 1,
  effect: "fade",
  loop: false,
  watchSlidesProgress: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
// drop start
dropBtn.forEach((e) => {
  onDropClick(dropBtn, dropEvent, e);
});
function onDropClick(dropBtns, dropItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-drop");
    let currentDrop = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      if (currentDrop) {
        currentDrop.classList.remove("active");
        currentBtn.classList.remove("active");
        overlay.classList.remove("active");
        body.classList.remove("hidden");
        header.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      dropBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      dropItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentDrop.classList.add("active");
      overlay.classList.add("active");
      body.classList.add("hidden");
      header.classList.add("active");
      searchMenu.classList.remove("active");
      body.classList.remove("new");
      header.classList.remove("new");
    }
    window.addEventListener("click", (event) => {
      if (event.target == overlay) {
        header.classList.remove("active");
        body.classList.remove("hidden");
        overlay.classList.remove("active");
        currentBtn.classList.remove("active");
        currentDrop.classList.remove("active");
      }
    });
  });
}
dropCloses.forEach((dropClose) => {
  dropClose.onclick = () => {
    dropBtn.forEach((item) => {
      item.classList.remove("active");
    });
    dropEvent.forEach((item) => {
      item.classList.remove("active");
    });
    body.classList.remove("hidden");
    overlay.classList.remove("active");
  };
});
