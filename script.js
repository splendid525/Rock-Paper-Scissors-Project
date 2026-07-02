let computerChoice

function getComputerChoice(){
    let value = Math.random()
    console.log(value)
    if (value <= 0.3) {
        computerChoice = 'paper'
        return computerChoice
    }
    else if (value > 0.3 && value < 0.6) {
        computerChoice = 'scissors'
        return computerChoice
    }
    else {
        computerChoice = 'rock'
        return computerChoice
    }
}
getComputerChoice()
console.log(computerChoice)

let humanChoice

function getHumanChoice() {
    humanChoice = prompt('rock/paper/scissors').toLowerCase()
    return humanChoice
}
getHumanChoice()
console.log(humanChoice)

let humanScore = 0
let computerScore = 0