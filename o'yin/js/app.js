document.getElementById('start-btn').addEventListener('click', () => {
    window.location.href = "quiz.html";
    startGame()
})

function startGame(){
    currentIndex = 0;
    
    showQuestion();
    startTimer();
}