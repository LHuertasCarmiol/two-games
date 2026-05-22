const coinTab = document.getElementById("coinTab");
const guessTab = document.getElementById("guessTab");

const coinSection = document.getElementById("coinSection");
const guessSection = document.getElementById("guessSection");

function showCoinGame() {
    coinSection.classList.remove("hidden");
    guessSection.classList.add("hidden");

    coinTab.classList.add("active");
    guessTab.classList.remove("active");
}

function showGuessGame() {
    guessSection.classList.remove("hidden");
    coinSection.classList.add("hidden");

    guessTab.classList.add("active");
    coinTab.classList.remove("active");
}

coinTab.addEventListener("click", showCoinGame);
guessTab.addEventListener("click", showGuessGame);