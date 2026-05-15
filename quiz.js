function checkQuiz(correctAnswers) {

    let score = 0;

    for (let i = 0; i < correctAnswers.length; i++) {

        let answer = document.querySelector(`input[name="q${i+1}"]:checked`);

        if (answer && answer.value === correctAnswers[i]) {
            score++;
        }
    }

    let result = document.getElementById("quiz-result");

    if (score === correctAnswers.length) {
        result.innerText = "Perfekt! Alla rätt.";
    }
    else if (score > 0) {
        result.innerText = `Du fick ${score}/${correctAnswers.length} rätt.`;
    }
    else {
        result.innerText = "Försök igen!";
    }
}