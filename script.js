
const cells = document.querySelectorAll(".cell");
const gameStatus = document.getElementById("game-status");
const restartButton = document.getElementById("restart-button");

const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const scoreDraw = document.getElementById("score-draw");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function updateScoreboard() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;
}

function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = Number(clickedCell.dataset.cell);

    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.disabled = true;

    checkResult();
}

function checkResult() {
    let roundWon = false;

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            gameState[a] !== "" &&
            gameState[a] === gameState[b] &&
            gameState[b] === gameState[c]
        ) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        gameStatus.textContent = `Player ${currentPlayer} Wins!`;

        scores[currentPlayer]++;
        updateScoreboard();

        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        gameStatus.textContent = "It's a Draw!";

        scores.draw++;
        updateScoreboard();

        gameActive = false;
        return;
    }

    switchPlayer();
}

function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    gameStatus.textContent = `Player ${currentPlayer}'s Turn`;
}

function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];

    gameStatus.textContent = "Player X's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
    });
}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartGame);

updateScoreboard();
