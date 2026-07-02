function getComputerChoice(){
    let value = Math.random()
    //console.log(value)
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
//console.log(getComputerChoice())


function getHumanChoice() {
    return prompt('rock/paper/scissors').toLowerCase()
}

//console.log(getHumanChoice())

let humanScore = 0
let computerScore = 0

function playGame() {
    function playRound(humanChoice, computerChoice) {
        switch (humanChoice) {
            case 'rock':
                if (computerChoice === 'rock') {
                    console.log("A draw!")
                    return humanScore++, computerScore++
                }
                else if (computerChoice === 'scissors') {
                    console.log("You win! Rock beats Scissors")
                    return humanScore++
                }
                else {
                    console.log("You win! Rock beats Paper")
                    return humanScore++
                }
                break;
            case 'scissors':
                if (computerChoice === 'scissors') {
                    console.log("A draw! scissors can't beat each other")
                    return humanScore++, computerScore++
                }
                else if (computerChoice === 'rock') {
                    console.log("You lose! Rock beats scissors")
                    return computerScore++
                }
                else {
                    console.log("You win! Scissors beats paper")
                    return humanScore++
                }
                break;
            case 'paper':
                if (computerChoice === 'paper') {
                    console.log("A draw! paper can't beat each other")
                    return humanScore++, computerScore++
                }
                else if (computerChoice === 'rock') {
                    console.log("You lose! Rock beats paper")
                    return computerScore++
                }
                else {
                    console.log("You lose! Scissors beats paper")
                    return computerScore++
                }
                break;
            default:
                console.log('You entered a wrong word')
        }
    }

    const humanChoice = getHumanChoice()
    const computerChoice = getComputerChoice()

    playRound(humanChoice, computerChoice)
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())

    console.log('Your score: ', humanScore)
    console.log('Computer score: ', computerScore)

    if (humanScore > computerScore) {
        console.log("You win")
    }
    else if (humanScore === computerScore) {
        console.log("It's a draw")
    }
    else {
        console.log("You lose")
    };

}

playGame()



