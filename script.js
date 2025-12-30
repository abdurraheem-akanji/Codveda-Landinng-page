const menu = document.getElementById("menuBtn")
const nav = document.getElementById("nav-links")



menu.addEventListener("click", () => {
    nav.classList.toggle("show")
})