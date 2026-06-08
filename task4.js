// TASK 4: Simple Number-Guessing Game
const secretId = 7; // The hardcoded answer

// This opens a pop-up box in the browser for the user to type their guess
let userGuess = prompt("Guess a number between 1 and 10:");

// Convert the text input from the prompt into a number
userGuess = Number(userGuess);

if (userGuess === secretId) {
    console.log("Congrats! You guessed the correct number.");
} else {
    console.log(`Wrong guess! The correct number was ${secretId}.`);
}