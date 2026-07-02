let computerChoice

function getComputerChoice(){
    let value = Math.random()
    console.log(value)
    if (value <= 0.3) {
        computerChoice = 'Paper'
        return computerChoice
    }
    else if (value > 0.3 && value < 0.6) {
        computerChoice = 'Scissors'
        return computerChoice
    }
    else {
        computerChoice = 'Rock'
        return computerChoice
    }
}
getComputerChoice()

console.log(computerChoice)