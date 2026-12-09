// logic for the Tic Tac Toe game
const cells = document.querySelectorAll(".cell");
const gameStatus = document.getElementById("game-status");
const restartButton = document.getElementById("restart-button");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = Number(clickedCell.dataset.cell);

    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.disabled = true;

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
