const chocies = ["rock","paper","scissors"];

const player = document.getElementById("player");
const computer = document.getElementById("computer");
const result = document.getElementById("result");

function PlayGame(PlayerChoice){
    const computerChoice = chocies[Math.floor(Math.random() * 3)];
    let gameResult = "";

    if(PlayerChoice === computerChoice){
        result = "Its a Tie";
    } else {
        switch (PlayerChoice) {
            case "rock":
                if (computerChoice === "scissors") {
                    gameResult = "You win";
                } else {
                    gameResult = "You Lose";
                }
                break;
            case "scissors":
                if(computerChoice === "paper"){
                    gameResult = "You win";
                } else {
                    gameResult = "You lose";
                }
                break;
            case "paper":
                if(computerChoice === "rock"){
                    gameResult = "You win";
                } else {
                    gameResult = "You lose";
                }
                break;
        }
    }

    player.textContent = `player ${PlayerChoice}`;
    computer.textContent = `computer ${computerChoice}`;
    result.textContent = gameResult;
}


