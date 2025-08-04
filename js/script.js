$(document).ready(function () {
    const swiper = new Swiper(".swiper-container-h", {
      direction: "horizontal",
      effect: "slide",
      autoplay: {
        delay: 8000, // auto-slide interval
        disableOnInteraction: false, // keep autoplay after interaction
        pauseOnMouseEnter: true // pause when cursor is over slider
      },
      parallax: true,
      speed: 1600,
      rtl: true,
      loop: true,
      loopFillGroupWithBlank: true,
      keyboard: {
        enabled: true,
        onlyInViewport: true
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },
      pagination: {
        el: ".swiper-pagination",
        type: "progressbar"
      }
    });
  
    // Optional: explicitly pause/resume on hover (for older Swiper versions)
    const container = document.querySelector(".swiper-container-h");
    container.addEventListener("mouseenter", () => swiper.autoplay.stop());
    container.addEventListener("mouseleave", () => swiper.autoplay.start());
  });

  

//   navigation
// underline position logic
const navItems = document.querySelectorAll(".nav-item");
const underline = document.querySelector(".underline");

function updateUnderline(el) {
  if (!el) return;
  const a = el.querySelector("a");
  const rect = a.getBoundingClientRect();
  const parentRect = a.closest(".nav-wrapper").getBoundingClientRect();
  underline.style.width = rect.width + "px";
  underline.style.transform = `translateX(${rect.left - parentRect.left}px)`;
}

// init
document.addEventListener("DOMContentLoaded", () => {
  updateUnderline(document.querySelector(".nav-item.active"));
});

// hover + click
navItems.forEach(item => {
  item.addEventListener("mouseenter", () => updateUnderline(item));
  item.addEventListener("click", e => {
    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    updateUnderline(item);
  });
});
document.querySelector(".nav-wrapper").addEventListener("mouseleave", () => {
  updateUnderline(document.querySelector(".nav-item.active"));
});

// auto-cycle active menu
let idx = 0;
const cycle = () => {
  navItems.forEach(i => i.classList.remove("active"));
  const current = navItems[idx % navItems.length];
  current.classList.add("active");
  updateUnderline(current);
  idx++;
};
let cycleInterval = setInterval(cycle, 6000);
navItems.forEach(item => {
  item.addEventListener("mouseenter", () => clearInterval(cycleInterval));
  item.addEventListener("mouseleave", () => {
    clearInterval(cycleInterval);
    cycleInterval = setInterval(cycle, 6000);
  });
});

// hamburger / side menu toggle
const hamburger = document.querySelector(".hamburger");
const sideMenu = document.querySelector(".side-menu");
const closeBtn = document.querySelector(".close-btn");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  sideMenu.classList.toggle("open");
});
closeBtn.addEventListener("click", () => {
  hamburger.classList.remove("active");
  sideMenu.classList.remove("open");
});

// video gallery
document.addEventListener("DOMContentLoaded", () => {
	let currentIndex = 0;

	const background = document.querySelector(".rotating-slider__background");
	const slider = document.querySelector(".rotating-slider__wrapper");
	const title = document.querySelector(".rotating-slider__list");
	const liveRegion = document.querySelector(".rotating-slider__live");

	const slides = [...document.querySelectorAll(".rotating-slider__slide")];

	const navigation = {
		prev: document.querySelector(".rotating-slider__prev"),
		next: document.querySelector(".rotating-slider__next")
	};

	const updateBackground = () => {
		const activeSlide = slides[currentIndex];
		const activeImage = activeSlide.querySelector("img");

		background.style.backgroundImage = `url(${activeImage.src})`;
	};

	const updateTitle = () => {
		const items = slides.map((slide) => slide.getAttribute("data-title"));

		title.innerHTML = "";

		items.forEach((item) => {
			const span = document.createElement("span");

			span.textContent = item;

			title.appendChild(span);
		});

		title.style.transform = `translateY(-${currentIndex * 52}px)`;
	};

	const updateNavigation = () => {
		navigation.prev.classList.toggle("hidden", currentIndex === 0);
		navigation.next.classList.toggle(
			"hidden",
			currentIndex === slides.length - 1
		);

		if (currentIndex === 0) {
			navigation.prev.setAttribute("disabled", "");
		} else {
			navigation.prev.removeAttribute("disabled");
		}

		if (currentIndex === slides.length - 1) {
			navigation.next.setAttribute("disabled", "");
		} else {
			navigation.next.removeAttribute("disabled");
		}
	};

	const updateSlider = () => {
		slides.forEach((slide, index) => {
			slide.classList.toggle("active", index === currentIndex);

			const isFocus = index >= currentIndex - 1 && index <= currentIndex + 1;

			slide.tabIndex = isFocus ? 0 : -1;

			slide.setAttribute("aria-hidden", !isFocus);

			slide.style.pointerEvents = isFocus ? "auto" : "none";
		});

		slider.style.transform = `translateX(-${currentIndex * 270}px)`;

		updateBackground();
		updateTitle();
		updateNavigation();
		updateLiveRegion();
	};

	navigation.prev.addEventListener("click", () => {
		if (currentIndex <= 0) return;

		currentIndex--;

		updateSlider();
	});

	navigation.next.addEventListener("click", () => {
		if (currentIndex >= slides.length - 1) return;

		currentIndex++;

		updateSlider();
	});

	slides.forEach((slide, index) => {
		slide.addEventListener("keydown", (e) => {
			if (e.code === "Enter") {
				if (Math.abs(index - currentIndex) <= 1) {
					currentIndex = index;

					updateSlider();
				}
			}
		});
	});

	const updateLiveRegion = () => {
		const currentSlide = slides[currentIndex];
		const title = currentSlide.getAttribute("data-title");

		liveRegion.textContent = `Slide ${currentIndex + 1} ${title}`;
	};

	updateSlider();
});

// listing

// Seleccionar todas las tarjetas y definir la distancia de stick
const cards = gsap.utils.toArray(".c-card");
const lastCardIndex = cards.length - 1;

// Crear el ScrollTrigger para la primera y última tarjeta
const firstCardST = ScrollTrigger.create({
  trigger: cards[1],
  start: "center center"
});

const lastCardST = ScrollTrigger.create({
  trigger: cards[cards.length - 1],
  start: "center center"
});

// Iterar sobre cada tarjeta
cards.forEach((card, index) => {
  const scale = index === lastCardIndex ? 1 : 0.5;
  const scaleDown = gsap.to(card, {
    scale: scale,
  });

  ScrollTrigger.create({
    trigger: card,
    start: "top top",
    end: () => lastCardST.start,
    pin: true,
    pinSpacing: false,
    scrub: 0.5,
    ease: "none",
    animation: scaleDown,
    toggleActions: "restart none none reverse"
  });
});

// image gallery js

$(function(){
  
    var swiper = new Swiper('.carousel-gallery .swiper-container', {
      effect: 'slide',
      speed: 900,
      slidesPerView: 3,
      spaceBetween: 20,
      simulateTouch: true,
      autoplay: {
        delay: 5000,
        stopOnLastSlide: false,
        disableOnInteraction: false
      },
      pagination: {
        el: '.carousel-gallery .swiper-pagination',
        clickable: true
      },
      breakpoints: {
        // when window width is <= 320px
        320: {
          slidesPerView: 1,
          spaceBetween: 5
        },
        // when window width is <= 480px
        425: {
          slidesPerView: 2,
          spaceBetween: 10
        },
        // when window width is <= 640px
        768: {
          slidesPerView: 3,
          spaceBetween: 20
        }
      }
    }); /*http://idangero.us/swiper/api/*/
  
    
  
});

// teams

//Team Slider

       
$('#customers-teams').owlCarousel({
    loop: true,
    center: true,
    items: 4,
            nav: true,
    margin: 0,
    autoplay: true,
    dots:false,
    autoplayTimeout: 4500,
              checkVisibility: true,
    responsive: {
      0: {
        items: 1
      },
      768: {
        items: 2
      },
      1170: {
        items: 4
      }
    }
});




