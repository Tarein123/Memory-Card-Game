const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// menu 
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeIcon.src = "img/light.png";
} else {
    themeIcon.src = "img/dark.png";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeIcon.src = "img/light.png";
        menuIcon.src = "img/menu1.png"
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.src = "img/dark.png";
        menuIcon.src = "img/menu2.png"
        localStorage.setItem("theme", "light");
    }
});



