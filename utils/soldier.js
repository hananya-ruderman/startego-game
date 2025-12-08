function createSoldiers(name = "computer") {
    let soldiersAmount = [1, 8, 5, 4, 4, 4, 3, 2, 1, 1, 1]
    let soldiersList = []
    for (let i = 0; i < soldiersAmount.length; i++) {
        for (let j = 0; j < soldiersAmount[i]; j++) {
            let soldier = {owner: name, value: i + 1 }
            soldiersList.push(soldier)
            


        }
    }
    console.log(soldiersList.length)
    return soldiersList
}

export default { createSoldiers }

let l=console.log(createSoldiers())
