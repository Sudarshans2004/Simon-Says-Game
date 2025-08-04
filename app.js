let gameSeq = [];
let userSeq = [];

let btns = ["btn-1", "btn-2", "btn-3", "btn-4"]; // Updated IDs to match HTML

let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let highScore =0;

let h3 = document.querySelector("h3");


document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game Started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`#${randColor}`); 

    gameSeq.push(randColor);
    console.log("Game Sequence:", gameSeq);

    gameFlash(randbtn);
}

function checkAns() {
    let idx = userSeq.length - 1;

    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        updateHighScore();
        h2.innerHTML = `Game Over! Your score was <b>${level}</b>. Press any key to start again.`;

        document.body.style.backgroundColor = "red";

        setTimeout(() => {
            document.body.style.backgroundColor = "white";
        }, 150);
        resetGame();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id"); 
    userSeq.push(userColor);

    checkAns();
}

// Attach event listeners to buttons
let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", btnPress);
}

function resetGame() {
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}

function updateHighScore(){
    if(level>highScore){
        highScore=level;
        h3.innerHTML=`Highest score: <b> ${highScore} </b>`; 

    }
}
