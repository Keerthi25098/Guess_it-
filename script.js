// Get elements
let guessnumber = document.getElementById("guessnumber");
let result = document.getElementById("result");
let scoreText = document.getElementById("score");

// Game variables
let round = 1;
let maxRounds = 3;
let score = 0;
let randomnum = Math.floor(Math.random() * 10) + 1;
console.log("Random number:", randomnum);

// Update score display
scoreText.textContent = `Your Score: ${score}`;

// Button click
document.getElementById("btn").addEventListener("click", function () {

    if (round > maxRounds) {
        result.innerHTML = `<img src="assets/game-over.gif" class="result-img">`;
        return;
    }

    let enterednum = Number(guessnumber.value);

    // Validate input
    if (!enterednum || enterednum < 1 || enterednum > 10) {
        alert("Please enter a number between 1 and 10");
        return;
    }

    // Check guess
    if (enterednum === randomnum) {
        score++;
        result.innerHTML = `
            <div>Round ${round}</div>
            <img src="assets/win.gif" class="result-img">
        `;
    } else {
        result.innerHTML = `
            <div>Round ${round}</div>
            <img src="assets/sad.gif" class="result-img">
        `;
    }

    // Update score
    scoreText.textContent = `Your Score: ${score}`;

    // Move to next round
    round++;

    if (round <= maxRounds) {
        randomnum = Math.floor(Math.random() * 10) + 1;
        console.log("Next random number:", randomnum);
    }

    // Clear input for next round
    guessnumber.value = "";
});
