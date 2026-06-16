let navLinks = document.getElementById("nav-links");
let show = document.querySelector(".click-show");
let hide = document.querySelector(".click-hide");

show.addEventListener("click", function () {
    navLinks.style.right = "0";
});
hide.addEventListener("click", function () {
    navLinks.style.right = "-200px";
});
