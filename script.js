let playerName = prompt("What is your name?") || "Player";
console.log(playerName);
document.getElementById("greeting").textContent = "Hello, " + playerName;
document.getElementById("playerLabel").textContent = playerName;