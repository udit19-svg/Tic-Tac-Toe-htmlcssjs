 let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// Reset Game
const resetGame = () => {
    turnO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// Box Click
boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            box.style.backgroundColor = "#0B3F44";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.backgroundColor = "#813A45";
            turnO = true;
        }

        box.disabled = true;
        count++;

        checkWinner();
    });
});

// Disable Boxes
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable Boxes
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "#ffffc7";
    }
};

// Winner Message
const showWinner = (winner) => {
    msg.innerText = `🎉 Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
// Highlight Winning Boxes
const highlightWinner = (pattern) => {
    for (let index of pattern) {
        boxes[index].style.backgroundColor = "#4CAF50"; // Green
        boxes[index].style.color = "white";
    }
};

// Draw Message
const gameDraw = () => {
    msg.innerText = "🤝 Game Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

// Winner Check
const checkWinner = () => {

    let isWinner = false;

    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {

            if (pos1Val === pos2Val && pos2Val === pos3Val) {

                isWinner = true;
                highlightWinner(pattern);   // Highlight Winning Boxes
                showWinner(pos1Val);
                return;
            }
        }
    }

    if (count === 9 && !isWinner) {
        gameDraw();
    }
};

// Buttons
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);