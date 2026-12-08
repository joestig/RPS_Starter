const byid = id => document.getElementById(id); //easier
//let playerName = prompt("What is your name?") || "Player";
//scoring variables
let playerName = "Player";
let nameEntered = false;
let playerWins = 0;
let computerWins = 0;
const firstTo = 2;
const rps = ["rock", "paper", "scissors"];
byid("submitName").addEventListener("click", () => {
    const name = (byid('name').value).trim();
    if (name) {
        nameEntered = true;
        byid("name").remove();
        byid("nameLabel").remove();
        byid("submitName").remove();
        byid("greeting").classList.remove("d-none");
        playerName = name;
        byid("greeting").textContent = "Hello, " + playerName;
        byid("playerLabel").textContent = playerName;
    }
});
function playerWon() {
    playerWins++;
    byid("roundResult").textContent = (playerWins !== 2) ? playerName + " wins this round" : playerName + " wins!";
}

function computerWon() {
    computerWins++;
    byid("roundResult").textContent = (computerWins !== 2) ? "The computer wins this round" : "The computer wins!";
}

function playRound(playerChoice) {
    if (nameEntered) {
        //console.log("player " + playerChoice);
        byid("playerImg").src = `images/${playerChoice}.svg`;
        let computerChoice = rps[Math.floor(Math.random() * 3)];
        byid("computerImg").src = `images/${computerChoice}.svg`;
        //console.log("opponent " + computerChoice);
        if (playerChoice !== computerChoice) {
            if (playerChoice === "rock") {
                (computerChoice !== "paper") ? playerWon() : computerWon();
            }
            if (playerChoice === "paper") {
                (computerChoice !== "scissors") ? playerWon() : computerWon();
            }
            if (playerChoice === "scissors") {
                (computerChoice !== "rock") ? playerWon() : computerWon();
            }
        } else { byid("roundResult").textContent = "Tie" }
        byid("playerScore").textContent = playerWins;
        byid("computerScore").textContent = computerWins;
        if (Math.max(playerWins, computerWins) === firstTo) {
            byid("removeremoveremove").style.display = 'none';
            byid("winBanner").classList.remove("d-none");
            for (const buttonName of rps) {
                byid(buttonName + "Btn").style.display = "none";
            }
        }
    }
}

byid("resetBtn").addEventListener("click", () => {
    byid("playerImg").src = `images/mystery.svg`;
    byid("computerImg").src = `images/mystery.svg`;
    for (const buttonName of rps) {
        byid(buttonName + "Btn").style.display = "";
    }
    byid("removeremoveremove").style.display = '';
    byid("winBanner").classList.add("d-none");
    playerWins = 0;
    computerWins = 0;
    byid("playerScore").textContent = playerWins;
    byid("computerScore").textContent = computerWins;
    byid("roundResult").textContent = "New game"
});

for (const buttonName of rps) {
    //console.log(buttonName);
    byid(buttonName + "Btn").addEventListener("click", () => {
        playRound(buttonName);
    });
}