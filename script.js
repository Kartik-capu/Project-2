let randomNumber;
let attempts;

function startGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1; // 1-100
  attempts = 0;
  document.getElementById("resultMessage").textContent = "";
  document.getElementById("attempts").textContent = "Attempts: 0";
  document.getElementById("playAgain").style.display = "none";
  document.getElementById("guessInput").value = "";
}

// Switch from welcome to game
document.getElementById("startGameBtn").addEventListener("click", function() {
  document.getElementById("welcomePage").style.display = "none";
  document.getElementById("gamePage").style.display = "flex";
  startGame();
});

// Submit Guess logic
document.getElementById("submitGuess").addEventListener("click", function() {
  const value = document.getElementById("guessInput").value.trim();
  const userGuess = Number(value);

  if (value === "" || Number.isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    document.getElementById("resultMessage").textContent = "Please enter a valid number between 1 and 100.";
    return;
  }

  attempts++;
  document.getElementById("attempts").textContent = "Attempts: " + attempts;

  if (userGuess < randomNumber) {
    document.getElementById("resultMessage").textContent = "Too low! Try again.";
  } else if (userGuess > randomNumber) {
    document.getElementById("resultMessage").textContent = "Too high! Try again.";
  } else {
    document.getElementById("resultMessage").textContent = "🎉 Congratulations! You guessed it!";
    document.getElementById("playAgain").style.display = "inline-block";
  }
});

// Play Again and Reset both start a fresh game
document.getElementById("playAgain").addEventListener("click", startGame);
document.getElementById("resetGame").addEventListener("click", startGame);

// Exit back to welcome (keeps separate backgrounds intact)
document.getElementById("exitGame").addEventListener("click", function() {
  document.getElementById("gamePage").style.display = "none";
  document.getElementById("welcomePage").style.display = "flex";
});
