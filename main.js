import input from "analiza-sync"
import board from "./utils/board.js"
import soldiers from "./utils/soldier.js"
import theGame from "./game/game-logic.js"

console.log("welcome to startego")
let usreName = input("please enter your name: ")
let computer = "computer"
const theBoard = board.createBoard()
const playerSoldiers = soldiers.createSoldiers(usreName)
const computerSoldiers = soldiers.createSoldiers()
const playBoard = board.placeSoldiersInBoard(computerSoldiers, playerSoldiers, theBoard)
const displayBoardForPlayer = board.displeyBoard(theBoard)
console.log(displayBoardForPlayer)
let game = true
while (game){
    theGame.initGame(playBoard, usreName, computer)
    game = false
}
