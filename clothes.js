let mensContainer = document.getElementById("mensContainer");
let womensContainer = document.getElementById("womensContainer");
let kidsContainer = document.getElementById("kidsContainer");
let mensFootwearContainer = document.getElementById("mensFootwearContainer");
let womensFootwearContainer = document.getElementById(
  "womensFootwearContainer"
);
let kidsFootwearContainer = document.getElementById("kidsFootwearContainer");

let mensBtn = document.getElementById("mensBtn");
let womensBtn = document.getElementById("womensBtn");
let kidsBtn = document.getElementById("kidsBtn");
let mensFootwearBtn = document.getElementById("mensFootwearBtn");
let womensFootwearBtn = document.getElementById("womensFootwearBtn");
let kidsFootwearBtn = document.getElementById("kidsFootwearBtn");

window.onload = () => {
  womensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  mensBtn.classList.toggle("active");
};

womensBtn.addEventListener("click", () => {
  womensContainer.style.display = "flex";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.add("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
});

mensBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "flex";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.add("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
});

kidsBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "flex";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.add("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
});

mensFootwearBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "flex";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.add("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.remove("active");
});

womensFootwearBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "flex";
  kidsFootwearContainer.style.display = "none";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.add("active");
  kidsFootwearBtn.classList.remove("active");
});

kidsFootwearBtn.addEventListener("click", () => {
  womensContainer.style.display = "none";
  mensContainer.style.display = "none";
  kidsContainer.style.display = "none";
  mensFootwearContainer.style.display = "none";
  womensFootwearContainer.style.display = "none";
  kidsFootwearContainer.style.display = "flex";
  womensBtn.classList.remove("active");
  mensBtn.classList.remove("active");
  kidsBtn.classList.remove("active");
  mensFootwearBtn.classList.remove("active");
  womensFootwearBtn.classList.remove("active");
  kidsFootwearBtn.classList.add("active");
});
