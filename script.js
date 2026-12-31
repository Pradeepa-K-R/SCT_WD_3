let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let isVsAI = false;
let aiTimer = null;
let scores = { X: 0, O: 0, Draws: 0 };

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function startGame(aiMode) {
    isVsAI = aiMode;
    document.getElementById('gameModeText').innerText = aiMode ? "Player vs Computer" : "Player vs Player";
    document.getElementById('menuView').classList.remove('active');
    document.getElementById('gameView').classList.add('active');
    resetBoard();
}

function goToMenu() {
    clearTimeout(aiTimer);
    aiTimer = null;
    gameActive = false;
    document.getElementById('gameView').classList.remove('active');
    document.getElementById('menuView').classList.add('active');
}

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');
    if (board[index] !== "" || !gameActive || (isVsAI && currentPlayer === "O")) return;

    processMove(index);

    if (gameActive && isVsAI && currentPlayer === "O") {
        aiTimer = setTimeout(aiMove, 600);
    }
}

function processMove(index) {
    board[index] = currentPlayer;
    const cell = document.querySelector(`[data-index="${index}"]`);
    cell.innerText = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    if (checkWin()) {
        endGame(false);
    } else if (board.every(cell => cell !== "")) {
        endGame(true);
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        updateTurnUI();
    }
}

function aiMove() {
    aiTimer = null;
    if (!gameActive || !isVsAI || currentPlayer !== 'O') return;
    let empty = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
    if (empty.length > 0) {
        processMove(empty[Math.floor(Math.random() * empty.length)]);
    }
}

function checkWin() {
    return winConditions.some(condition => {
        return condition.every(index => board[index] === currentPlayer);
    });
}

function endGame(draw) {
    gameActive = false;
    const info = document.getElementById('turnInfo');
    if (draw) {
        scores.Draws++;
        info.innerText = "It's a Draw!";
        info.style.color = "#64748b";
    } else {
        scores[currentPlayer]++;
        info.innerText = `Player ${currentPlayer} Wins!`;
    }
    updateScoreBoard();
}

function updateTurnUI() {
    const info = document.getElementById('turnInfo');
    info.innerText = `Player ${currentPlayer}'s turn`;
    info.style.color = currentPlayer === "X" ? "var(--primary-blue)" : "var(--primary-red)";
}

function updateScoreBoard() {
    document.getElementById('scoreX').innerText = scores.X;
    document.getElementById('scoreO').innerText = scores.O;
    document.getElementById('scoreDraw').innerText = scores.Draws;
}

function resetBoard() {
    clearTimeout(aiTimer);
    aiTimer = null;
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    updateTurnUI();
    document.querySelectorAll('.cell').forEach(c => {
        c.innerText = "";
        c.classList.remove('x', 'o');
    });
}

document.querySelectorAll('.cell').forEach(c => c.addEventListener('click', handleCellClick));