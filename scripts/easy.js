
const clickbtn = document.querySelector('.clickbtn');
const score = document.querySelector('.score');
const title = document.querySelector('.title');
const restartbtn = document.querySelector('.restartbtn');
const hightScore = document.querySelector('.hightScore');
const popup = document.querySelector(".popup");

let points = 0;
//to now
let timeLeft = 60;
let timeActive = true;
let bestScoreEasy = 0;
let timer = setInterval(time, 1000);


bestScoreEasy = localStorage.getItem('bestScore-easy');

if (bestScoreEasy) {
    bestScore = Number(bestScoreEasy);
    hightScore.innerHTML = "Your best score is:\t" + bestScoreEasy;
};





function addpoint() {
    if (timeActive) {
        points += 1
        score.innerHTML = points
    };

};

clickbtn.addEventListener("click", addpoint)

function time() {
    timeLeft--
    title.innerHTML = `Easy Mode - you left ${timeLeft} sec`;

    if (timeLeft <= 0) {
        /*console.log("time is up")*/
        timeActive = false;
        clickbtn.disabled = true;
        clearInterval(timer)

        if (points >= bestScore) {
            bestScoreEasy = points;
            console.log(bestScore)
            localStorage.setItem("bestScore-easy", bestScoreEasy)
            hightScore.innerHTML = "Your best score is: " + bestScoreEasy;
        }

        openPopup()
    };


};



function resetGame() {

    closePopup()

    points = 0;
    timeLeft = 60;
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

