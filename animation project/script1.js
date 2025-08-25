// Custom cursor animation
const cursor = document.getElementById("cursor");
const cursorBlur = document.getElementById("cursor-blur");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.pageX + "px";
  cursor.style.top = e.pageY + "px";

  cursorBlur.style.left = e.pageX - 50 + "px";
  cursorBlur.style.top = e.pageY - 50 + "px";
});

// GSAP animations
gsap.from("#nav img, #nav h4", {
  y: -50,
  opacity: 0,
  duration: 1,
  stagger: 0.2
});

gsap.from("#page1 h1, #page1 h2, #page1 p", {
  opacity: 0,
  y: 30,
  duration: 1,
  stagger: 0.3
});
