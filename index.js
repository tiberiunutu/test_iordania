const headerElem = document.getElementById("header");

window.addEventListener("scroll", ()=>{
    updateImage();
})

function updateImage() {
    headerElem.style.opacity= 1- window.pageYOffset / 700
    headerElem.style.backgroundSize = "140%"

}
