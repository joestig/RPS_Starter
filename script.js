// let playerName = prompt("What is your name?") || "Player";
// console.log(playerName);
document.getElementById("greeting").textContent = "Hello, " + playerName;
document.getElementById("playerLabel").textContent = playerName;
//scoring variables
let playerWins = 0;
let computerWins = 0;

//winner ? playerWins++ : computerWins++;

function playRound(playerChoice) {

}

for (const buttonName of ["rock", "paper", "scissors"]) {
    console.log(buttonName);
    document.getElementById(buttonName+"Btn").addEventListener("click", (ev) => {
        playRound(buttonName);
        console.log(buttonName);
    });
}