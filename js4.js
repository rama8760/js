// -------------------------------
// 1️⃣ Button that changes text
// -------------------------------
let button = document.getElementById("myButton");
button.onclick = function() {
    button.innerText = "You Clicked Me!";
};

// -------------------------------
// 2️⃣ Box that changes color on hover
// -------------------------------
let box = document.getElementById("colorBox");

box.onmouseover = function() {
    box.style.backgroundColor = "green";
    box.innerText = "Mouse Over!";
};

box.onmouseout = function() {
    box.style.backgroundColor = "lightblue";
    box.innerText = "Hover over me";
};
