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
    let computerChoice = null;
    computerChoice = rps[Math.floor(Math.random() * 3)];
    console.log("opponent " + computerChoice);
    console.log("player " + playerChoice);
    if (playerChoice !== computerChoice) {
        (playerChoice === "rock" && computerChoice !== "paper") ? playerWins++ : computerWins++;
        (playerChoice === "paper" && computerChoice !== "scissors") ? playerWins++ : computerWins++;
        (playerChoice === "scissors" && computerChoice !== "rock") ? playerWins++ : computerWins++;
    } else {
        console.log("tie");
    }
}

for (const buttonName of rps) {
    console.log(buttonName);
    document.getElementById(buttonName + "Btn").addEventListener("click", (ev) => {
        playRound(buttonName);
    });
}