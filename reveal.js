// 화면에 들어온 항목은 한 번만 표시합니다. 자바스크립트가 없어도 내용은 보입니다.
const items = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("waiting");
        observer.unobserve(entry.target);
      }
    });
  });

  items.forEach((item) => {
    if (item.getBoundingClientRect().top >= window.innerHeight) {
      item.classList.add("waiting");
      observer.observe(item);
    }
  });
}
