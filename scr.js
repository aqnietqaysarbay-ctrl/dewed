let minus = document.getElementById("minus");
let plus = document.getElementById("plus");
let number = document.getElementById("number");

let counter = 0;

minus.addEventListener("click", function () {
  if (counter > 0) {
    counter--;
    number.textContent = counter;
  }
});

plus.addEventListener("click", function () {
  counter++;
  number.textContent = counter;
});

let mainimg = document.querySelector(".mainimg");
let one = document.querySelector(".one");
one.addEventListener("click", function () {
  mainimg.src = "images/image-product-1.jpg";
});
let two = document.querySelector(".two");
two.addEventListener("click", function () {
  mainimg.src = "images/image-product-2.jpg";
});
let three = document.querySelector(".three");
three.addEventListener("click", function () {
  mainimg.src = "images/image-product-3.jpg";
});
let four = document.querySelector(".four");
four.addEventListener("click", function () {
  mainimg.src = "images/image-product-4.jpg";
});

let burger = document.querySelector(".bur");
let menu = document.querySelector(".menu");
menu.addEventListener("click", function () {
  burger.classList.toggle("burr");
});
let close = document.querySelector(".close");
close.addEventListener("click", function () {
  burger.classList.remove("burr");
});

let rightcopy = document.querySelector(".rightcopy");
mainimg.addEventListener("click", function () {
  rightcopy.classList.add("rightcopynext");
});

let closecopy = document.querySelector(".closecopy");
closecopy.addEventListener("click", function () {
  rightcopy.classList.remove("rightcopynext");
});
