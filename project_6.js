let First_btn = document.getElementById("Fbtn");
let First_img = document.getElementById("Fimg");
let First_prag = document.getElementById("Fp");

let Second_btn = document.getElementById("Sbtn");
let Second_img = document.getElementById("Simg");
let Second_prag = document.getElementById("Sp");

let Third_btn = document.getElementById("Tbtn");
let Third_img = document.getElementById("Timg");
let Third_prag = document.getElementById("Tp");

let Four_btn = document.getElementById("Fobtn");
let Four_img = document.getElementById("Foimg");
let Four_prag = document.getElementById("Fop");

First_btn.addEventListener("click", function () {
  if (First_img.src.match("icon-plus.svg")) {
    First_img.src = "images/icon-minus.svg";
  } else {
    First_img.src = "images/icon-plus.svg";
  }
  First_prag.classList.toggle("change");
});

Second_btn.addEventListener("click", function () {
  if (Second_img.src.match("icon-plus.svg")) {
    Second_img.src = "images/icon-minus.svg";
  } else {
    Second_img.src = "images/icon-plus.svg";
  }
  Second_prag.classList.toggle("change");
});

Third_btn.addEventListener("click", function () {
  if (Third_img.src.match("icon-plus.svg")) {
    Third_img.src = "images/icon-minus.svg";
  } else {
    Third_img.src = "images/icon-plus.svg";
  }
  Third_prag.classList.toggle("change");
});

Four_btn.addEventListener("click", function () {
  if (Four_img.src.match("icon-plus.svg")) {
    Four_img.src = "images/icon-minus.svg";
  } else {
    Four_img.src = "images/icon-plus.svg";
  }
  Four_prag.classList.toggle("change");
});
