const cells = document.querySelectorAll(".cell");
const statusText=
document.getElementById("status");
const restartBtn = 
document.getElementById("restart");
let currentPlayer = "X";
let board = ["", "", "" ,"", "", "", "" , "" , ""];
let gameActive = true;
const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],


];
function handleClick(event){
    const clickedCell = event.target;
    const index=
    Array.from(cells).indexOf(clickedCell);
    if(board[index]!== "" || !gameActive){
        return;

    }
    board[index] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    checkWinner();

}
function checkWinner() {
    for (let combination of winningCombinations){
        const [a,b,c] = combination;
        if (
            board[a] !== "" &&
            board[a] === board[b]&&
            board[b] === board[c]


        ){
            statusText.textContent = "Player" + currentPlayer + "Wins!";
            gameActive = false;
            return;

        }
    }
    if(!board.includes("")){
        statusText.textContent = "Match Draw!";
        gameActive = false;
        return;

    }
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = "Player" + currentPlayer +"'s Turn";
}
function restartGame(){
    currentPlayer = "X";
    board = ["","","","","","","","",""];
    gameActive = true;
    cells.forEach(cell =>{
        cell.textContent= "";

    });
    statusText.textContent = "Player X's Turn";


}
cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});
restartBtn.addEventListener("click", restartGame);

