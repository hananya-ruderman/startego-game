import soldiers from "./soldier.js"

function createBoard() {
    let board = []
    let nonValue = 0

    for (let row = 0; row <= 9; row++) {
        let col = []
        board.push(col)
        for (let j = 0; j <= 9; j++) {
            col.push(nonValue)

        }

    }
    return board
}



function placeSoldiersInBoard(listOfSoldiers,listOfSoldiers2, board) {

        for (let i = 0; i < listOfSoldiers.length; i++){
            let needsPlacement = true
            while (needsPlacement){
                const randomNumBetween0And3 = Math.floor(Math.random() * 4)
                const randomNumBetween0AndRowLength = Math.floor(Math.random() * board.length)
                const idxrow = randomNumBetween0And3
                const idxcell = randomNumBetween0AndRowLength

                if (board[idxrow][idxcell] == 0) {
                    
                    board[idxrow][idxcell] = listOfSoldiers[i]
                    
                    needsPlacement = false

                }
            }
        }
                    
       for (let i = 0; i < listOfSoldiers2.length; i++){
            let needsPlacement = true
            while (needsPlacement){
                                
                function randInt(min, max) {
                return Math.floor(Math.random() * (max - min + 1)) + min;}
                const randomNumBetween6And9 = randInt(6,9)
                const randomNumBetween0AndRowLength = Math.floor(Math.random() * board.length)
                const idxrow = randomNumBetween6And9
                const idxcell = randomNumBetween0AndRowLength

                if (board[idxrow][idxcell] == 0) {
                    
                    board[idxrow][idxcell] = listOfSoldiers2[i]
                    
                    needsPlacement = false

                }
                }
    }    return board
}
        

function displeyBoard(board){
    for(let i = 0; i< board.length; i++ ){
        for(let j =0;j< board.length; j++){
            if(typeof(board[i][j] === "object")){
                
                if (board[i][j].owner == "computer"){

                board[i][j] = 1
            }}

}
} return board
}
                
   

export default { createBoard, placeSoldiersInBoard, displeyBoard}
