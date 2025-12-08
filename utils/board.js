import soldiers from "./soldier.js"

function createBoard(list) {
    let board = []
    let nonValue = 0

    for (let row = 0; row <= 9; row++) {
        let col = []
        for (let j = 0; j <= 9; j++) {
            if (row >= 0 && row <= 3 || row >= 6 && row <= 9) {
                let newCell = Math.floor(Math.random() * list.length)
                col.push(list[newCell])
            }
            else col.push(nonValue)
        } board.push(col)
    }
    return board
}

let l = soldiers.createSoldiers()
console.log(l.length)
console.log(createBoard(l))

// console.log(JSON.stringify(createBoard(l)).replaceAll(",[", ",\n["))
export default { createBoard }