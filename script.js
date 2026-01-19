// navbar
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("shrink");
  } else {
    navbar.classList.remove("shrink");
  }
});
// navbar end
const VISIBLE_COUNT = 4;
const STEP_INTERVAL = 2500;
const TRANSITION_DURATION = 0.9;

const slidesWrap = document.getElementById("slides");
const slidesContainer = document.getElementById("slidesContainer");
const bgLeft = document.getElementById("bgLeft");
const bgRight = document.getElementById("bgRight");

const bgPairs = [
  {
    left: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=60",
    right:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60",
  },
  {
    left: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60",
    right:
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=800&q=60",
  },
  {
    left: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=60",
    right:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=60",
  },
  {
    left: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=60",
    right:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=60",
  },
];

window.addEventListener("load", () => {
  const originalSlides = Array.from(slidesWrap.querySelectorAll(".slide"));
  const gap = 20;
  const singleSlideHeight = originalSlides[0].offsetHeight;
  const stepSize = singleSlideHeight + gap;

  slidesContainer.style.maxHeight = stepSize * VISIBLE_COUNT - gap + "px";
  slidesWrap.innerHTML += slidesWrap.innerHTML;
  const allSlides = slidesWrap.querySelectorAll(".slide");
  const totalUnique = originalSlides.length;

  bgLeft.style.backgroundImage = `url(${bgPairs[0].left})`;
  bgRight.style.backgroundImage = `url(${bgPairs[0].right})`;
  bgLeft.style.opacity = 1;
  bgRight.style.opacity = 1;

  let current = 0;
  function updateActive(index) {
    allSlides.forEach((s) => s.classList.remove("active"));
    allSlides[index].classList.add("active");
  }
  updateActive(0);

  function step() {
    gsap.to(slidesWrap, {
      y: `-=${stepSize}px`,
      duration: TRANSITION_DURATION,
      ease: "power2.inOut",
      onComplete: () => {
        current++;
        if (current >= totalUnique) {
          gsap.set(slidesWrap, { y: 0 });
          current = 0;
        }
        const idx = current % bgPairs.length;
        bgLeft.style.opacity = 0;
        bgRight.style.opacity = 0;
        setTimeout(() => {
          bgLeft.style.backgroundImage = `url(${bgPairs[idx].left})`;
          bgRight.style.backgroundImage = `url(${bgPairs[idx].right})`;
          bgLeft.style.opacity = 1;
          bgRight.style.opacity = 1;
        }, 250);
        updateActive(current);
      },
    });
  }

  let intervalId = setInterval(step, STEP_INTERVAL);
  slidesContainer.addEventListener("mouseenter", () =>
    clearInterval(intervalId)
  );
  slidesContainer.addEventListener("mouseleave", () => {
    clearInterval(intervalId);
    intervalId = setInterval(step, STEP_INTERVAL);
  });
});


// horizontal card
$(document).ready(function () {
  gsap.registerPlugin(ScrollTrigger);

  let horizontalSection = document.querySelector(".horizontal");

  console.log(horizontalSection.scrollWidth);

  gsap.to(".horizontal", {
    x: () => horizontalSection.scrollWidth * -1,
    xPercent: 100,
    scrollTrigger: {
      trigger: ".horizontal",
      start: "center center",
      end: "+=2000px",
      pin: "#horizontal-scoll",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
});
// horizontal card end


// AOS
AOS.init();
// AOS
