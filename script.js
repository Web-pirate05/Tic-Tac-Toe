const wins = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

const Gameboard = function() {
    const board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    function placeMarker(index, marker) {
        if(index < 0 || index > 8) return false;
        if(board[index] === ""){
            board[index] = marker;
            return true;
        }
        return false;
    }

    function getBoard(){ return board; }

    function reset(){
        for(let i = 0; i < 9; i++) board[i] = "";
    }

    return {placeMarker, getBoard, reset};
}

function Player(name, marker) { return {name, marker}; }

const GameController = function(player1Name, player2Name){
    const gameboard = Gameboard();
    const player1 = Player(player1Name, "X");
    const player2 = Player(player2Name, "O");

    let currentPlayer = player1;
    let gameOver = false;

    function playRound(index) {
        if(gameOver) return;
        let put = gameboard.placeMarker(index, currentPlayer.marker);
        if(!put) return "invalid";

        if(checkWinner()){
            gameOver = true;
            return "win";
        }

        if (checkTie()) {
            gameOver = true;
            return "tie";
        }

        currentPlayer = currentPlayer === player1 ? player2 : player1;
        alert(currentPlayer.name + "'s turn");
        return "continue";
    }

    function checkTie() { return !gameboard.getBoard().includes(""); }

    function checkWinner() {
        const board = gameboard.getBoard();

        for(const marks of wins) {
            let currmark = currentPlayer.marker;
            if(board[marks[0]] === currmark && board[marks[1]] === currmark && board[marks[2]] === currmark) return true;
        }

        return false;
    }

    function restart() {
        gameboard.reset();
        currentPlayer = player1;
        gameOver = false;
    }

    function getCurrentPlayer() { return currentPlayer; }

    return { playRound, getBoard: gameboard.getBoard, restart, getCurrentPlayer };
}

const DisplayController = (() => {
    const form = document.querySelector("form");
    const cells = document.querySelectorAll(".cell");
    const box = document.querySelector("#box");
    const dialog = document.querySelector("dialog");
    const reset = document.querySelector("#reset");
    const close = document.querySelector("#close");

    let game;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const player1 = document.querySelector("#player1").value || "Player1";
        const player2 = document.querySelector("#player2").value || "Player2";

        game = GameController(player1, player2);

        dialog.showModal();
        render();
    });

    close.addEventListener("click", () => {
        dialog.close();
    });

    reset.addEventListener("click", () => {
        if (!game) return;
        game.restart();
        render();
    });

    function render() {
        const board = game.getBoard();

        cells.forEach((cell, index) => {
            cell.textContent = board[index];
        });
    }

    cells.forEach((cell) => {
        cell.addEventListener("click", () => {
            if (!game) return;

            const index = Number(cell.dataset.index);

            const result = game.playRound(index);

            render();

            if (result === "invalid") alert("Invalid move!");
            else if (result === "win") alert(game.getCurrentPlayer().name + " won!");
            else if (result === "tie") alert("It's a tie!");
        });
    });

})();