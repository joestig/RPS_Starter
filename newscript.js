let playerName = "Player";
let playerWins = 0;
let computerWins = 0;
let firstTo;
const byid = id => document.getElementById(id); //easier
const rps = ["rock", "paper", "scissors"];
byid("submitBtn").addEventListener("click", () => {
    let name = (byid("username").value).trim();

    if (name && name.length >= 3 && name.length <= 12 ) {
        playerName = name;
        firstTo = Math.ceil(byid("gameLength").value / 2);
        byid("gameOptions").classList.add("fade-out");
    }
});