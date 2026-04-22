let body = document.querySelector(".body");
let container = document.querySelector(".container");
let left = document.querySelector(".left");
let title = document.querySelector(".title");
let famTitle = document.querySelector(".famta");
let btn = document.querySelector(".btn");
let photo = document.querySelector(".photo");
let aboutme = document.querySelector(".aboutme");
let famlist = document.querySelector(".famli");

body.style.backgroundColor = "darkblue";
body.style.display = "flex";
body.style.justifyContent = "center";
body.style.alignItems = "center";
body.style.minHeight = "100vh";

container.style.backgroundColor = "midnightblue";
container.style.padding = "40px";
container.style.display = "flex";
container.style.alignItems = "center";
container.style.gap = "40px";

left.style.display = "flex";
left.style.flexDirection = "column";

title.style.color = "gold";
famTitle.style.color = "gold";
aboutme.style.color = "white";
famlist.style.color = "white";

btn.style.marginTop = "20px";
btn.style.padding = "12px 30px";
btn.style.backgroundColor = "gold";
btn.style.border = "none";

photo.style.width = "260px";
photo.style.height = "320px";
