
/*--------------ハンバーガー,#g-nav--------------*/

const openbtn = document.querySelector(".openbtn");
const navi = document.querySelector("#g-nav");
const naviLinks = document.querySelectorAll("#g-nav a");
const circle = document.querySelector(".circle");

openbtn.addEventListener("click", () => {
    toggleNavi();
    if(openbtn.classList.contains("active")) {
        openbtn.setAttribute("area-expanded", "true");
    } else {
        openbtn.setAttribute("area-expanded", "false");
    }
});

function toggleNavi() {
    openbtn.classList.toggle("active");
    navi.classList.toggle("panelactive");
    circle.classList.toggle("circleactive");
}

naviLinks.forEach(naviLink => {
    naviLink.addEventListener("click", ()=> {
        openbtn.classList.remove("active");
        navi.classList.remove("panelactive");
        circle.classList.remove("circleactive");
        openbtn.setAttribute("area-expanded", "false");
    });
});