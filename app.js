let boxes = document.querySelectorAll(".cell");
let msg = document.querySelector("#win-msg");
let winContainer = document.querySelector(".win-container");
let newGameBtn = document.querySelector("#new-game-button");
let resetBtn = document.querySelector("#reset-btn");
let OclickSound = new Audio("O-click.mp3");
let XclickSound = new Audio("X-click.mp3");
let winsound = new Audio("win.mp3");
let backgroundMusic = new Audio("music.mp3");
let drawSound = new Audio("gameover.mp3");
let muteBtn = document.querySelector("#mute-btn");
let gif = document.querySelector(".gif")


backgroundMusic.loop = true; // repeat forever
backgroundMusic.volume = 0.2;


document.body.addEventListener("click", () => {
    backgroundMusic.play();
}, 
{ once: true }); // baar baar click karne par music play nhi hoga sirf ek baar click karne par music play hona start hoga 


let isMusic = true;
muteBtn.addEventListener("click", ()=> {
    if(isMusic) {
        backgroundMusic.pause();
        muteBtn.innerText = "Unmute 🔊";
        isMusic = false;
    }
    else {
        backgroundMusic.play();
        muteBtn.innerText = "Mute 🔇";
        isMusic = true;
    }
})
let turnO = true;
const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
let disableBox = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};

let showWinner = (pos1Val, pattern) => {
    winContainer.classList.remove("hidden");
    if(pos1Val === 'O') {
        msg.classList.add("o");
        pattern.forEach(index => {
            boxes[index].classList.add("o-border");
        })
    }
    else {
        msg.classList.add("x");
        pattern.forEach(index => {
            boxes[index].classList.add("x-border");
        })
    }
    msg.innerText = `Congratulations, Winner is ${pos1Val}`;
    disableBox();
}

const checkWinner = () => {
    let isWinner = false;
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                winsound.play();
                showWinner(pos1Val, pattern);
                isWinner = true;
                return; // stop further checking
            }
        }
    }
    let count = 0;
    boxes.forEach((box) => {
        if(box.innerText != ""){
            count ++;
        }
    });

    if(count === 9 && !isWinner) {
        drawSound.play();
        msg.innerText = "It's a Draw !";
        winContainer.classList.remove("hidden");
        msg.classList.remove("o", "x");
        boxes.forEach(box => {
            box.classList.remove("o-border", "x-border");
        })
        gif.src = "draw-gif.gif";
    }
};


boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO) {
            OclickSound.currentTime = 0;
            OclickSound.play();
            box.innerText = "O";
            box.classList.add("o");
            turnO = false;
        }
        else {
            XclickSound.currentTime = 0;
            XclickSound.play();
            box.innerText = "X";
            box.classList.add("x");
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

const resetGame = () => {
    turnO = true;
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("o", "x");
        box.classList.remove("o-border", "x-border");
    }
    gif.src = "excited.gif";
    msg.classList.remove("o" ,"x");
    winContainer.classList.add("hidden");
};


resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);


