const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let board = ["", "", "", "", "", "", "", "", "",];
let currentPlayer = 'X';
let gameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];
function handlecellclick(e) {
    const index = e.target.dataset.index;
    if (board[index] !== "" || !gameActive || currentPlayer !== 'X') return;

    makeMove(index, 'X');
    if (checkWinner('X')) return endGame('You win');
    if (board.every(cell => cell !== "")) return endGame("It's a draw!");

    currentPlayer = 'O';
    statusText.textContent = "Computer's turn...";
    setTimeout(computerMove, 700);
}

function computerMove() {
    if (!gameActive) return;
    let emptyCells = board.map((v, i) => (v === "" ? i : null)).filter(v => v !== null);
    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex, 'O');

    if (checkWinner('O')) return endGame('Computer wins');
    if (board.every(cell => cell !== ""))return endGame("it's a draw!");

    currentPlayer = 'X';
    statusText.textContent = "Yourturn (X)";
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    cells[index].style.cursor = 'default'; 
}

function checkWinner(player) { 
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if(board[a] ===player && board[b] === player && board[c] === player) {
            cells[a].style.background = "#7FFFD4";
            cells[b].style.background = "#7FFFD4";
            cells[c].style.background = "#7FFFD4";
            return true;
        }
    }
    return false;
}

function endGame(message) {
    statusText.textContent = message;
    gameActive = false;
}


function resetGame() {
    board = ["", "", "", "", "", "", "", "", "",];
    cells.forEach(cell => {
        cell.textContent = "";
        cell.style.background = "white";
        cell.style.cursor = "pointer";
    });
    currentPlayer = 'X';
    gameActive = true;
    statusText.textContent = "Your turn (X)";
}

cells.forEach(cell =>
cell.addEventListener('click', handlecellclick));
resetBtn.addEventListener('click', resetGame);