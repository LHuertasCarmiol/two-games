const coinChoices = ["heads", "tails"];
const coinImages = ["images/heads.jpg", "images/tails.jpg"];
const coinCounts = [0, 0]; // [wins, losses]

const coinChoiceButtons = document.getElementById("coinChoiceButtons");
const coinImage = document.getElementById("coinImage");
const coinMessage = document.getElementById("coinMessage");
const coinScore = document.getElementById("coinScore");

function updateCoinScore() {
    coinScore.innerHTML = `Wins = ${coinCounts[0]} &nbsp;&nbsp; Losses = ${coinCounts[1]}`;
}

coinChoiceButtons.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") {
        return;
    }

    const userChoice = event.target.getAttribute("data-choice");

    const randomIndex = Math.floor(Math.random() * 2);
    const tossResult = coinChoices[randomIndex];
    coinImage.src = coinImages[randomIndex];

    let message = "";

    if (userChoice === tossResult) {
        coinCounts[0]++;

        if (userChoice === "heads") {
            message =
                "You chose Heads<br>" +
                "The toss is Heads<br>" +
                "You chose wisely!";
        } else {
            message =
                "You chose Tails<br>" +
                "The toss is Tails<br>" +
                "You chose wisely!";
        }
    } else {
        coinCounts[1]++;

        if (userChoice === "heads") {
            message =
                "You chose Heads<br>" +
                "The toss is Tails<br>" +
                "Sorry, wrong choice";
        } else {
            message =
                "You chose Tails<br>" +
                "The toss is Heads<br>" +
                "Sorry, wrong choice";
        }
    }

    coinMessage.innerHTML = message;
    updateCoinScore();
});