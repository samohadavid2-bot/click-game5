const easy = document.querySelector('.easybtn');
const medium = document.querySelector('.mediumbtn');
const hard = document.querySelector('.hardbtn');
const pro = document.querySelector('.probtn');
const audio = document.querySelector(".audio");
const volumeSlider = document.getElementById("volumeSlider");

volumeSlider.addEventListener("input", (e) => {
    audio.volume = e.target.value; 
});

easy.addEventListener("click", () => {
    location.href = "pages/easy.html"
})

medium.addEventListener("click", () => {
    location.href = "pages/medium.html"
})

hard.addEventListener("click", () => {
    location.href = "pages/hard.html"
})


pro.addEventListener("click", () => {
    location.href = "pages/pro.html"
})


audio.volume 
