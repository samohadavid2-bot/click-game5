
const clickbtn = document.querySelector('.clickbtn');
const score = document.querySelector('.score');
const title = document.querySelector('.title');
const restartbtn = document.querySelector('.restartbtn');
const hightScore = document.querySelector('.hightScore');
const popup = document.querySelector(".popup");
const pop = document.querySelector(".pop");



let points = 0;
//to now
let timeLeft = 10;
let timeActive = true;
let bestScoreEasy = 0;
let timer = setInterval(time, 1000);


bestScorePro = localStorage.getItem('bestScorePro');

if (bestScorePro) {
    bestScorePro = Number(bestScorePro);
    hightScore.innerHTML = "Your best score is:\t" + bestScorePro;
};





function addpoint() {
    if (timeActive) {
        points += 1
        score.innerHTML = points
        pop.currentTime = 0;
        pop.play();
    };

};

clickbtn.addEventListener("click", addpoint)

function time() {
    timeLeft--
    title.innerHTML = `pro Mode - you left ${timeLeft} sec`;

    if (timeLeft <= 0) {
        /*console.log("time is up")*/
        timeActive = false;
        clickbtn.disabled = true;
        clearInterval(timer)

        if (points >= bestScorePro) {
            bestScorePro = points;
            console.log(bestScorePro)
            localStorage.setItem("bestScorePro", bestScorePro)
            hightScore.innerHTML = "Your best score is: " + bestScorePro;
        }

        openPopup()
    };


};



function resetGame() {

    closePopup()

    points = 0;
    timeLeft = 10;
    timeActive = true;
    score.innerHTML = points;
    title.innerHTML = `Easy Mode - you left ${timeLeft} sec`;
    clickbtn.disabled = false;

    // start new timer
    clearInterval(timer);
    timer = setInterval(time, 1000);
};




function openPopup() {
    popup.classList.add("open-popup");
};

function closePopup() {
    popup.classList.remove("open-popup");
};


restartbtn.addEventListener('click', resetGame)

