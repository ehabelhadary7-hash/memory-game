// Start button & get player name
document.querySelector(".control-buttons span").onclick = function () {
let yourName = prompt("Whats Your Name?");
if (yourName == null || yourName == "") {
    document.querySelector(".name span").innerHTML = "Unknown";
} else {
    document.querySelector(".name span").innerHTML = yourName;
}
document.querySelector(".control-buttons").remove();
startTimer();
};

// Variables that will be initialized on DOMContentLoaded
let timerDisplay;
let popupLose;
let popupWin;
let restartLoseButton;
let restartWinButton;
let celebrationMode;

let totalTimerInMinutes = 3;
let timeRemaining = totalTimerInMinutes * 60;
let timerInterval;

// Wait DOM ready to query elements
document.addEventListener("DOMContentLoaded", () => {
timerDisplay = document.getElementById("timer");
popupLose = document.getElementById("popup-lose");
popupWin = document.getElementById("popup-win");
restartLoseButton = document.getElementById("restart-lose");
restartWinButton = document.getElementById("restart-win");
  // Make sure the id in HTML is exactly 'celebration-mode'
celebrationMode = document.getElementById("celebration-mode");

restartLoseButton.addEventListener("click", restartGame);
restartWinButton.addEventListener("click", restartGame);
});

function updateTimerDisplay() {
const minutes = Math.floor(timeRemaining / 60);
const seconds = timeRemaining % 60;

timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

function startTimer() {
  // hide popups
if (popupLose) popupLose.classList.add("hidden");
if (popupWin) popupWin.classList.add("hidden");
if (celebrationMode) celebrationMode.classList.add("hidden");

  timeRemaining = totalTimerInMinutes * 60;
updateTimerDisplay();

clearInterval(timerInterval);
timerInterval = setInterval(() => {
    timeRemaining--;
    updateTimerDisplay();

    if (timeRemaining <= 0) {
    endGame(false);
    }
}, 1000);
}

function endGame(hasWon) {
clearInterval(timerInterval);

if (hasWon) {
    if (popupWin) popupWin.classList.remove("hidden");
    startCelebration();
} else {
    if (popupLose) popupLose.classList.remove("hidden");
}
}

function restartGame() {
window.location.reload();
}

function startCelebration() {
if (!celebrationMode) return;
celebrationMode.classList.remove("hidden");
generateConfetti(40);
}

function generateConfetti(count) {
if (!celebrationMode) return;
  // clear previous confetti if any
celebrationMode.innerHTML = "";
for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    // use same class name as CSS: 'confetti'
    confetti.classList.add("confetti");
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
    confetti.style.animationDelay = `${Math.random() * 2}s`;
    celebrationMode.appendChild(confetti);
}
}

/* ----------------- memory game logic ----------------- */

let duration = 1000;
let blocksContainer = document.querySelector(".momry-game-blocks");
let blocks = Array.from(blocksContainer.children);

// create order array and shuffle it
let orderRange = Array.from(Array(blocks.length).keys());
shuffle(orderRange);

blocks.forEach((block, index) => {
block.style.order = orderRange[index];

block.addEventListener("click", function () {
    flipBlock(block);
});
});

function flipBlock(selectedBlock) {
  // prevent flipping already matched block
if (selectedBlock.classList.contains("has-match")) return;

selectedBlock.classList.add("is-flipped");
let allFlippedBlocks = blocks.filter((flippedBlock) =>
    flippedBlock.classList.contains("is-flipped")
);

if (allFlippedBlocks.length === 2) {
    stopClicking();
    checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1]);
}
}

function stopClicking() {
blocksContainer.classList.add("no-clicking");

setTimeout(() => {
    blocksContainer.classList.remove("no-clicking");
}, duration);
}

function checkMatchedBlocks(firstBlock, secondBlock) {
let triesElement = document.querySelector(".tries span");

if (firstBlock.dataset.techonology === secondBlock.dataset.techonology) {
    // matched
    firstBlock.classList.remove("is-flipped");
    secondBlock.classList.remove("is-flipped");

    firstBlock.classList.add("has-match");
    secondBlock.classList.add("has-match");

    document.getElementById("success").play();

    // win check: all blocks matched?
    if (document.querySelectorAll(".has-match").length === blocks.length) {
    endGame(true);
    }
} else {
    // not matched
    triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;

    setTimeout(() => {
    firstBlock.classList.remove("is-flipped");
    secondBlock.classList.remove("is-flipped");
    }, duration);
    document.getElementById("error").play();
}
}

function shuffle(array) {
let current = array.length,
    temp,
    random;

while (current > 0) {
    random = Math.floor(Math.random() * current);
    current--;

    temp = array[current];
    array[current] = array[random];
    array[random] = temp;
}

return array;
}
