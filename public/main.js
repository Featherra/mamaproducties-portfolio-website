const termAR = document.getElementById("observerAR");
const termXR = document.getElementById("observerXR");
const termVR = document.getElementById("observerVR");
const headsetImg = document.getElementById("vrHeadset");
const cards = document.querySelectorAll(".cardInner");
const swiperSection = document.querySelector("#fourthSection");

const observeAR = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    entries[0].target.classList.add("show");
  } else {
    entries[0].target.classList.remove("show");
  }
}, {});
observeAR.observe(termAR);

const observeXR = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    entries[0].target.classList.add("show");
  } else {
    entries[0].target.classList.remove("show");
  }
}, {});
observeXR.observe(termXR);

const observeVR = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    entries[0].target.classList.add("show");
  } else {
    entries[0].target.classList.remove("show");
  }
}, {});
observeVR.observe(termVR);

const toggleAnimation = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    entries[0].target.classList.add("show");
  } else {
    entries[0].target.classList.remove("show");
  }
}, {});
toggleAnimation.observe(headsetImg);

const playGif = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.src = entry.target.dataset.src;
  });
}, {});
document.querySelectorAll(".gif").forEach((gif) => playGif.observe(gif));

cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-flipped");
  });
});

const swiperTop = new Swiper(".swiper-top", {
  // parameters
  direction: "horizontal",
  speed: 9000,
  slidesPerView: 6,
  loop: true,
  freeMode: true,
  freeModeMomentum: false,
  autoplay: {
    delay: 1,
    disableOnInteraction: false,
  },

  // And if we need the scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
    draggable: true,
  },
});

const swiperBottom = new Swiper(".swiper-bottom", {
  // parameters
  direction: "horizontal",
  speed: 9000,
  slidesPerView: 6,
  loop: true,
  freeMode: true,
  freeModeMomentum: false,
  autoplay: {
    delay: 1,
    reverseDirection: true,
    disableOnInteraction: false,
  },

  // And if we need the scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
    draggable: true,
  },
});

const observeSwiper = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      swiperTop.autoplay.start();
      swiperBottom.autoplay.start();
    } else {
      swiperTop.autoplay.stop();
      swiperBottom.autoplay.stop();
    }
  },
  { threshold: 0.3 },
);

observeSwiper.observe(swiperSection);

document.addEventListener("DOMContentLoaded", () => {
  new Rellax(".rellax", {
    speed: -2,
    center: false,
    wrapper: null,
    round: true,
    vertical: true,
    horizontal: false,
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("contactOverlay");
  const contactBtn = document.querySelector(".contactBtn");
  const closeBtn = overlay.querySelector(".closeBtn");
  const form = overlay.querySelector("form");
  const successMsg = overlay.querySelector(".formSuccess");

  function openForm() {
    overlay.classList.add("active");
    form.style.display = "block";
    successMsg.style.display = "none";
  }

  function closeForm() {
    overlay.classList.remove("active");
    form.reset();
    form.style.display = "block";
    successMsg.style.display = "none";
  }

  contactBtn.addEventListener("click", openForm);
  closeBtn.addEventListener("click", closeForm);

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop redirect

    const data = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    })
      .then(() => {
        form.style.display = "none";
        successMsg.style.display = "block";
      })
      .catch(() => {
        alert("Something went wrong. Please try again later.");
      });
  });
});

//Changes the year automatically
document.getElementById("copyrCrntYear").textContent = new Date().getFullYear();
