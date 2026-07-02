function getComputerChoice(){
    let value = Math.random()
    console.log(value)
    if (value <= 0.3) {
        return 'paper'
    }
    else if (value > 0.3 && value < 0.6) {
        return 'scissors'
    }
    else {
        return 'rock'
    }
}
console.log(getComputerChoice())


function getHumanChoice() {
    return prompt('rock/paper/scissors').toLowerCase()
}

console.log(getHumanChoice())

let humanScore = 0
let computerScore = 0

