// Rock Paper Scissors Game
function getComputerChoice() {

    let randomNumber = parseInt(Math.random() * 10)%3;

    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter your choice (rock, paper, or scissors):").toLowerCase();
    return choice;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (humanChoice === "rock" && computerChoice === "scissors" ||
               humanChoice === "scissors" && computerChoice === "paper"){
        console.log("You win!");
        humanScore++;
    } else {
        console.log("You lose");
        computerScore ++;
    }
}

let humanScore = 0;
let computerScore = 0;

for (let i = 0; i<=4; i++ ){
    playRound(getHumanChoice(), getComputerChoice())
}

if (humanScore === computerScore){
    console.log(`Final result is a Tie! Human Score: ${humanScore} - Computer Score: ${computerScore}`);
} else if(humanScore >= computerScore) {
    console.log(`You Win! Human Score: ${humanScore} - Computer Score: ${computerScore}`);
} else {
    console.log(`You Lose! Human Score: ${humanScore} - Computer Score: ${computerScore}`);
}


