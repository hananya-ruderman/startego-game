import board from "../utils/board.js"
import input from "analiza-sync"

function initGame(theBoard, currentPlayer, enemy, turn = true){
    while (turn){
        let idxRow = +input("chooce row index between 0 and 9: ")
        let idxColumn = +input("chooce column index between 0 and 9: ")
        let currentCell = theBoard[idxRow][idxColumn]
        
        if (typeof (currentCell) == "object"){
            if (currentCell.owner == currentPlayer){
                let move = false
                while (!move){
                    let rowMove = +input("enter 1 if row plos, -1 if row minus, 0 if current row: ")
                    let columnMove = +input("enter 1 if column plos, -1 if column minus, 0 if current column: ")
                    if (typeof theBoard[idxRow+rowMove][idxColumn+columnMove] == "object" || typeof theBoard[idxRow+rowMove][idxColumn+columnMove] == "number"){
                    let nextMove = theBoard[idxRow+rowMove][idxColumn+columnMove]
                    
                        if (nextMove== 0){
                            theBoard[idxRow+rowMove].splice((idxColumn+columnMove), 1, currentCell)
                            theBoard[idxRow][idxColumn] = 0
                            move = true
                            turn = false
                        }
                        else if(nextMove.owner == currentPlayer ){
                            console.log("invalid move")
                            console.log(board.displeyBoard(theBoard))
                        }
                        else if (nextMove.owner == enemy){
                            const result = compareSoldiers(currentPlayer.value, enemy.value)
                            if (result == "player"){
                                theBoard[idxRow+rowMove].splice((idxColumn+columnMove), 1, currentCell)
                                theBoard[idxRow][idxColumn] = 0
                                console.log("you won")
                                move = true
                                turn = false
                            }
                            else if (result == "enemy"){
                                theBoard[idxRow].splice(idxColumn, 1, 0)
                                console.log("enemy won")
                                move = true
                                turn = false
                            }
                            else if (result == "war"){
                                theBoard[currentCell] = 0
                                theBoard[nextMove] = 0
                                console.log("same value, both removed")
                                move = true
                                turn = false
                            }
                            else if (result == "won"){
                               console.log(`game over!!! ${currentPlayer} won`) 
                               move = true
                               turn = false
                               game = false
                            }
                        }
                    }
                    else {
                       
                    }
                }
                console.log("invalid move")
                
                
            }
            else {
                console.log("you choose your enemy soldier, try again")
            }
            
            
        } else {
            console.log("you choose an ampty cell, try again")
        }
        
    console.log(board.displeyBoard(theBoard))
    turn = false
    } 
} 





function compareSoldiers(playerSoldier, enemySoldier){
    if (enemySoldier.value == 11) return "won" 
    else if (playerSoldier.value > enemySoldier.value) return "player"
    else if (enemySoldier.value > playerSoldier.value) return "enemy"
    else if (playerSoldier.value == enemySoldier.value) return "war"
}




export default {initGame}








































































































































































































