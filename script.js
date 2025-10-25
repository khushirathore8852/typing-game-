const words = ["apple","banana","cherry","orange","grape","melon","kiwi","mango","peach","plum"];
let currentWordIndex = 0;
let score = 0;
let time = 60;
let typedWords = 0;

const wordDisplay = document.getElementById("wordDisplay");
const wordInput = document.getElementById("wordInput");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");

// Generate words
function displayWords() {
    wordDisplay.innerHTML = "";
    for(let i = 0; i < words.length; i++){
        const span = document.createElement("span");
        span.textContent = words[i];
        span.className = "word";
        wordDisplay.appendChild(span);
    }
}

displayWords();

// Timer
const timer = setInterval(() => {
    if(time > 0){
        time--;
        timeDisplay.textContent = time;
        wpmDisplay.textContent = Math.round((typedWords/ (60 - time)) * 60);
    } else {
        alert(`Time's up! Your score: ${score}, WPM: ${wpmDisplay.textContent}`);
        clearInterval(timer);
        wordInput.disabled = true;
    }
}, 1000);

// Check input
wordInput.addEventListener("input", () => {
    const currentSpan = wordDisplay.children[currentWordIndex];
    if(wordInput.value.trim() === currentSpan.textContent){
        currentSpan.classList.add("correct");
        score++;
        typedWords++;
        scoreDisplay.textContent = score;
        wordInput.value = "";
        currentWordIndex++;
        if(currentWordIndex >= words.length){
            displayWords();
            currentWordIndex = 0;
        }
    } else {
        if(!currentSpan.classList.contains("correct")){
            currentSpan.classList.add("incorrect");
        }
    }
});
