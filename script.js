const card = document.querySelector("#card");
const img = document.querySelector("img");
const title = document.querySelector("h1");
const desc = document.querySelector("p");

img.src = "https://i.pinimg.com/736x/a7/af/dc/a7afdc95094f683c41eb957ed491d63f.jpg";
title.textContent = "Kingdom Come Deliverance 2";
desc.textContent = "Kingdom Come Deliverance 2 is an action RPG game developed by Warhorse Studios. It is set in a medieval world and features a deep storyline and immersive gameplay.";

card.style.backgroundColor = "rgb(43, 42, 42)";
card.style.color = "#ffffff";
card.style.padding = "30px";
card.style.textAlign = "center";
card.style.fontFamily = "sans-serif";
card.style.maxWidth = "500px";
card.style.borderRadius = "12px";

img.style.width = "100%";
img.style.height = "auto";
img.style.borderRadius = "6px";

document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.margin = "0";