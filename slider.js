// LOADING
function loading() {
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loading").style.display = "none";
    }, 3000);
  });
}
loading();

// COUNTER
function countFun() {
  let count = 0;
  const countEle = document.getElementById("count");

  const timeVld = setInterval(() => {
    count++;
    countEle.innerHTML = count;

    if (count === 5) {
      clearInterval(timeVld);
    }
  }, 1000);
}
countFun();

// SLIDER DATA
const slide = [
  {
    id: 1,
    image:
      "https://cdn.pixabay.com/photo/2017/07/24/19/57/tiger-2535888_640.jpg",
  },
  {
    id: 2,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9YYh5Fk1u9VsWWr1MhkyQeOzeNbtnnMO96g&s",
  },
  {
    id: 3,
    image:
      "https://ik.imagekit.io/ikmedia/blog/ghost/content/images/2019/12/image-optimization.jpg",
  },
];

let index = 0;

const box = document.getElementById("slide");
const dotsContainer = document.getElementById("dots");

// CREATE DOTS
slide.forEach((_, i) => {
  const dot = document.createElement("div");

  dot.classList.add("dot");

  dot.addEventListener("click", () => {
    index = i;
    showSlide();
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// SHOW SLIDE
function showSlide() {
  box.innerHTML = "";

  const img = document.createElement("img");

  img.src = slide[index].image;

  box.appendChild(img);

  dots.forEach((dot) => dot.classList.remove("active"));

  dots[index].classList.add("active");
}

// NEXT SLIDE
function nextSlide() {
  index = (index + 1) % slide.length;

  showSlide();
}

// PREVIOUS SLIDE
function prevSlide() {
  index = (index - 1 + slide.length) % slide.length;

  showSlide();
}

// AUTO SLIDER
setInterval(() => {
  nextSlide();
}, 3000);

showSlide();