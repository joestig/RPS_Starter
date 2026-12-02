// let playerName = prompt("What is your name?") || "Player";
// console.log(playerName);
// document.getElementById("greeting").textContent = "Hello, " + playerName;
// document.getElementById("playerLabel").textContent = playerName;
//scoring variables
let playerWins = 0;
let computerWins = 0;
const rps = ["rock", "paper", "scissors"];
//winner ? playerWins++ : computerWins++;
function playRound(playerChoice) {
    let computerChoice = rps[Math.floor(Math.random() * 3)];
    document.getElementById("computerImg").src = `images/${computerChoice}.svg`;
    document.getElementById("playerImg").src = `images/${playerChoice}.svg`;
    console.log("opponent " + computerChoice);
    console.log("player " + playerChoice);
    if (playerChoice !== computerChoice) {
        if (playerChoice === "rock") {
            if (computerChoice !== "paper") {
                playerWins++;
            } else {computerWins++;}
        }
    } else {
        console.log("tie");
    }

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore") = computerWins;
}

for (const buttonName of rps) {
    console.log(buttonName);
    document.getElementById(buttonName + "Btn").addEventListener("click", (ev) => {
        playRound(buttonName);
    });
}