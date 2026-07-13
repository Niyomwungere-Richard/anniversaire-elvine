const quizData = [
  {
    q: "Quelle est la couleur préférée d'Elvine dans sa tenue du 14 juillet ?",
    options: ["Vert anis", "Bleu marine", "Orange", "Violet"],
    answer: 0
  },
  {
    q: "Quel jour fête-t-elle son anniversaire ?",
    options: ["1er juillet", "14 juillet", "25 décembre", "10 août"],
    answer: 1
  },
  {
    q: "Comment dit-on « Joyeux anniversaire » en kirundi ?",
    options: ["Murakoze cyane", "Isabukuru nziza y'amavuko", "Amahoro yawe", "Ni akaryoshe"],
    answer: 1
  },
  {
    q: "Sur les photos, que porte-t-elle en accessoire près des yeux ?",
    options: ["Une casquette", "Des lunettes", "Un bandana", "Une écharpe"],
    answer: 1
  },
  {
    q: "Quelle ambiance domine ce site d'anniversaire ?",
    options: ["Sombre et minimaliste", "Rose pastel et doré", "Noir et rouge", "Bleu glacial"],
    answer: 1
  }
];

let current = 0;
let score = 0;

const questionText = document.getElementById('questionText');
const optionsWrap = document.getElementById('optionsWrap');
const feedback = document.getElementById('feedback');
const progressBar = document.getElementById('progressBar');
const quizBody = document.getElementById('quizBody');
const quizResult = document.getElementById('quizResult');
const resultTitle = document.getElementById('resultTitle');
const resultText = document.getElementById('resultText');

function renderQuestion(){
  feedback.textContent = '';
  const item = quizData[current];
  questionText.textContent = `${current+1}. ${item.q}`;
  progressBar.style.width = `${(current/quizData.length)*100}%`;
  optionsWrap.innerHTML = '';
  item.options.forEach((opt, idx)=>{
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.addEventListener('click', ()=>selectAnswer(idx, btn));
    optionsWrap.appendChild(btn);
  });
}

function selectAnswer(idx, btn){
  const item = quizData[current];
  const buttons = optionsWrap.querySelectorAll('button');
  buttons.forEach(b=>b.disabled = true);

  if(idx === item.answer){
    btn.classList.add('correct');
    feedback.textContent = 'Bonne réponse ! 🎉';
    score++;
  } else {
    btn.classList.add('wrong');
    buttons[item.answer].classList.add('correct');
    feedback.textContent = 'Pas tout à fait, mais on continue !';
  }

  setTimeout(()=>{
    current++;
    if(current < quizData.length){
      renderQuestion();
    } else {
      showResult();
    }
  }, 1100);
}

function showResult(){
  progressBar.style.width = '100%';
  quizBody.style.display = 'none';
  quizResult.style.display = 'block';
  resultTitle.textContent = `${score} / ${quizData.length} bonnes réponses`;
  resultText.textContent = score === quizData.length
    ? "Score parfait ! Tu connais Elvine par cœur 🥳"
    : "Merci d'avoir joué — c'était pour le fun avant tout !";
}

document.getElementById('restartBtn').addEventListener('click', ()=>{
  current = 0; score = 0;
  quizBody.style.display = 'block';
  quizResult.style.display = 'none';
  renderQuestion();
});

renderQuestion();
