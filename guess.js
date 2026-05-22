let randomNumber = Math.floor(Math.random() * 100) + 1;
let guessCount = 0;
let guessList = [];

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const previousGuesses = document.getElementById("previousGuesses");
const guessResult = document.getElementById("guessResult");
const newGameBtn = document.getElementById("newGameBtn");

function resetGuessClasses() {
    guessResult.classList.remove("too-high", "too-low", "correct");
}

function endGuessGame() {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    newGameBtn.classList.remove("hidden");
}

function startNewGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    guessCount = 0;
    guessList = [];

    guessInput.disabled = false;
    guessBtn.disabled = false;
    guessInput.value = "";
    guessInput.focus();

    previousGuesses.textContent = "Previous guesses:";
    guessResult.textContent = "";
    resetGuessClasses();

    newGameBtn.classList.add("hidden");
}

function checkGuess() {
    const userGuess = Number(guessInput.value);

    if (userGuess < 1 || userGuess > 100 || guessInput.value === "") {
        alert("Please enter a number from 1 to 100.");
        return;
    }

    guessCount++;
    guessList.push(userGuess);

    previousGuesses.textContent = "Previous guesses: " + guessList.join(" ");

    resetGuessClasses();

    if (userGuess === randomNumber) {
        guessResult.textContent = "Congratulations! You got it right!";
        guessResult.classList.add("correct");
        endGuessGame();
    } else if (guessCount === 10) {
        guessResult.textContent = "GAME OVER! The number was " + randomNumber;
        guessResult.classList.add("too-high");
        endGuessGame();
    } else if (userGuess > randomNumber) {
        guessResult.textContent = "WRONG, that guess was too BIG";
        guessResult.classList.add("too-high");
    } else {
        guessResult.textContent = "WRONG, that guess was too small";
        guessResult.classList.add("too-low");
    }

    guessInput.value = "";
    guessInput.focus();
}

guessBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

newGameBtn.addEventListener("click", startNewGame);