let time = 5;

let timer = setInterval(() => {
    time--;

document.querySelector('.quiz__content-time').innerHTML = `00:${time < 10 ? "0" + time : time}`;

    if (time <= 0) {
        clearInterval(timer);
        nextQuestion()
    }
}, 1000);