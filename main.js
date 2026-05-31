console.log("Islomjonov Salohiddin");

const cube1 = document.querySelector(".cube1");
const run1 = document.querySelector(".run1");
const cube2 = document.querySelector(".cube2");
const run2 = document.querySelector(".run2");
const cube3 = document.querySelector(".cube3");
const run3 = document.querySelector(".run3");
const cube4 = document.querySelector(".cube4");
const run4 = document.querySelector(".run4");
const cube5 = document.querySelector(".cube5");
const run5 = document.querySelector(".run5");
const cube6 = document.querySelector(".cube6");
const run6 = document.querySelector(".run6");
const cube7 = document.querySelector(".cube7");
const run7 = document.querySelector(".run7");
const cube8 = document.querySelector(".cube8");
const run8 = document.querySelector(".run8");
const cube9 = document.querySelector(".cube9");
const run9 = document.querySelector(".run9");
const cube10 = document.querySelector(".cube10");
const run10 = document.querySelector(".run10");
const cube11 = document.querySelector(".cube11");
const run11 = document.querySelector(".run11");
const cube12 = document.querySelector(".cube12");
const run12 = document.querySelector(".run12");
const scrollUpBtn = document.querySelector(".scroll-up");
const scrollDownBtn = document.querySelector(".scroll-down");
const scrollTarget = document.scrollingElement || document.documentElement;
const cube13 = document.querySelector(".cube13");
const run13 = document.querySelector(".run13");
const cube14 = document.querySelector(".cube14");
const run14 = document.querySelector(".run14");
const cube15 = document.querySelector(".cube15");
const run15 = document.querySelector(".run15");

run1.addEventListener("click", () => {
  cube1.classList.toggle("sc1");
});

run2.addEventListener("click", () => {
  cube2.classList.toggle("sc2");
});

run3.addEventListener("click", () => {
  cube3.classList.toggle("scy");
});

run4.addEventListener("click", () => {
  cube4.classList.toggle("scx");
});

run5.addEventListener("click", () => {
  cube5.classList.toggle("rt");
});

run6.addEventListener("click", () => {
  cube6.classList.toggle("rtx");
});

run7.addEventListener("click", () => {
  cube7.classList.toggle("rty");
});

run8.addEventListener("click", () => {
  cube8.classList.toggle("rtt");
});

run9.addEventListener("click", () => {
  cube9.classList.toggle("trx");
});

run10.addEventListener("click", () => {
  cube10.classList.toggle("try");
});

run11.addEventListener("click", () => {
  cube11.classList.toggle("trz");
});

run12.addEventListener("click", () => {
  cube12.classList.toggle("trm");
});

///////////
scrollUpBtn?.addEventListener("click", () => {
  scrollTarget.scrollBy({ top: -300, behavior: "smooth" });
});

scrollDownBtn?.addEventListener("click", () => {
  scrollTarget.scrollBy({ top: 300, behavior: "smooth" });
});

const introCards = document.querySelectorAll(".intro_card");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);
introCards.forEach((card) => revealObserver.observe(card));
///////

run13.addEventListener("click", () => {
  cube13.classList.toggle("skx");
});

run14.addEventListener("click", () => {
  cube14.classList.toggle("sky");
});

run15.addEventListener("click", () => {
  cube15.classList.toggle("skxy");
});
