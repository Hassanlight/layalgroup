const light = document.querySelector(".cursor-light");
const core = document.querySelector(".cursor-core");

let mouseX = 0;
let mouseY = 0;

let lightX = 0;
let lightY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  lightX += (mouseX - lightX) * 0.08;
  lightY += (mouseY - lightY) * 0.08;

  if (light) {
    light.style.left = lightX + "px";
    light.style.top = lightY + "px";
  }

  if (core) {
    core.style.left = mouseX + "px";
    core.style.top = mouseY + "px";
  }

  requestAnimationFrame(animate);
}

animate();

const hoverables = document.querySelectorAll("a, button, .card, .brand");

hoverables.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    document.body.classList.add("hover-active");
  });

  el.addEventListener("mouseleave", () => {
    document.body.classList.remove("hover-active");
  });
});

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

const parallaxItems = document.querySelectorAll(".parallax");

function updateParallax() {
  const scrollY = window.scrollY;

  parallaxItems.forEach((item) => {
    const speed = parseFloat(item.dataset.speed) || 0;
    item.style.transform = `translateY(${scrollY * speed}px)`;
  });
}

window.addEventListener("scroll", () => requestAnimationFrame(updateParallax));
updateParallax();
