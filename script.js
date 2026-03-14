function openImage(src){

let lightbox = document.getElementById("lightbox");
let img = document.getElementById("lightbox-img");

img.src = src;
lightbox.style.display = "flex";

}

function closeImage(){

document.getElementById("lightbox").style.display = "none";

}
