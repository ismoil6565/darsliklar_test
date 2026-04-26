
let current = 0;
let score = 0;

const questionEl = document.getElementById("modalSavol");
const countEl = document.getElementById("countSavol");

const
btnA = document.getElementById("a"),
btnB = document.getElementById("b"),
btnC = document.getElementById("c"),
btnD = document.getElementById("d");


function loadQuestion() {
    let savol = savollar[current];
    
    questionEl.innerText = savol.question;
    countEl.innerText = `Savol : ${current + 1 } / 10`;
    
    btnA.innerText = savol.javob[0];
    btnB.innerText = savol.javob[1];
    btnC.innerText = savol.javob[2];
    btnD.innerText = savol.javob[3];
    
}


function checkAnswer(index) {
    
    let savol = savollar[current];

    if (index === savol.correct) {
        score++;
    }

    nextQuestion();
}
function nextQuestion() {
    current++;

    if (current < savollar.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}
function finishQuiz() {
    document.querySelector(".quiz__content").innerHTML = `
        <h2 class="end-title">Test tugadi  </h2>
        <p class="end-title">Natija: ${score} / ${savollar.length}</p>
    `;
}
loadQuestion();