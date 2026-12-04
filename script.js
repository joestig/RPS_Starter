let playerName = prompt("What is your name?") || "Player";
document.getElementById("greeting").textContent = "Hello, " + playerName;
document.getElementById("playerLabel").textContent = playerName;
//scoring variables
let playerWins = 0;
let computerWins = 0;
const rps = ["rock", "paper", "scissors"];
//winner ? playerWins++ : computerWins++;
function playRound(playerChoice) {
    console.log("player " + playerChoice);
    document.getElementById("playerImg").src = `images/${playerChoice}.svg`;
    let computerChoice = rps[Math.floor(Math.random() * 3)];
    document.getElementById("computerImg").src = `images/${computerChoice}.svg`;
    console.log("opponent " + computerChoice);
    if (playerChoice !== computerChoice) {
        if (playerChoice === "rock") {
            if (computerChoice !== "paper") {
                playerWins++;
            } else {computerWins++;}
        }
        if (playerChoice === "paper") {
            if (computerChoice !== "scissors") {
                playerWins++;
            } else {computerWins++;}
        }
        if (playerChoice === "scissors") {
            if (computerChoice !== "rock") {
                playerWins++;
            } else {computerWins++;}
        }
    }

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;
}

for (const buttonName of rps) {
    console.log(buttonName);
    document.getElementById(buttonName + "Btn").addEventListener("click", (ev) => {
        playRound(buttonName);
    });
}