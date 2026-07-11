const game = document.getElementById("game");
const cards = document.getElementById("cards");
const question = document.getElementById("question");
const wrong = document.getElementById("wrong");
const timer = document.getElementById("timer");
const mistake = document.getElementById("mistake");
const combo = document.getElementById("combo");

const cardWidth = 60;
const cardHeight = 84;

const gameWidth = game.clientWidth;
const gameHeight = game.clientHeight;

let currentQuestion = 0;
let mistakeCount = 0;
let comboCount = 0;
let maxCombo = 0;
let score = 0;

let startTime = Date.now();
let timerInterval;

const questions = [
  { text: "1  8 + 7 = ?", answer: "15", image: "../image/1.png" },
  { text: "2  20 - 6 = ?", answer: "14", image: "../image/2.png" },
  { text: "3  6 × 4 = ?", answer: "24", image: "../image/3.png" },
  { text: "4  36 ÷ 6 = ?", answer: "6", image: "../image/4.png" },
  { text: "5  12 + 9 - 5 = ?", answer: "16", image: "../image/5.png" },
  { text: "6  7 × 3 + 2 = ?", answer: "23", image: "../image/6.png" },
  { text: "7  30 ÷ 5 + 8 = ?", answer: "14", image: "../image/7.png" },
  { text: "8  4 × 6 - 10 = ?", answer: "14", image: "../image/8.png" },
  { text: "9  3² + 7 = ?", answer: "16", image: "../image/9.png" },
  { text: "10  5² - 9 = ?", answer: "16", image: "../image/10.png" },
  { text: "11  1/2 + 1/2 = ?", answer: "1", image: "../image/11.png" },
  { text: "12  3/4 + 1/4 = ?", answer: "1", image: "../image/12.png" },
  { text: "13  5/6 + 1/6 = ?", answer: "1", image: "../image/13.png" },
  { text: "14  2/3 × 6 = ?", answer: "4", image: "../image/14.png" },
  { text: "15  3/5 × 10 = ?", answer: "6", image: "../image/15.png" },
];


function shuffle(array){
  array.sort(function(){
    return Math.random() - 0.5;
  });
}

let textIndex = 0;
let questionTimer;

function showQuestion(){
  clearInterval(questionTimer);

  const text = questions[currentQuestion].text;
  textIndex = 0;
  question.textContent = "";

  questionTimer = setInterval(function(){
    question.textContent = text.slice(0, textIndex);
    textIndex++;

    if(textIndex > text.length){
      clearInterval(questionTimer);
    }
  }, 100);
}

function startTimer(){
  timerInterval = setInterval(function(){
    const now = Date.now();
    const seconds = Math.floor((now - startTime) / 1000);

    timer.textContent = "時間　：" + seconds + "秒";
  }, 1000);
}

function startGame(){

startTime = Date.now();

shuffle(questions);
showQuestion();
startTimer();

const placedCards = [];

for(let i = 0; i < 15; i++){

  const card = document.createElement("img");

card.src = questions[i].image;
card.dataset.answer = questions[i].answer;
card.dataset.index = i;
card.classList.add("card");

  let x;
  let y;
  let overlap;
  let tryCount = 0;

  const padding = 40;
  const space = 40;

  do{
    x = padding + Math.random() * (gameWidth - cardWidth - padding * 2);
    y = 70 + Math.random() * (gameHeight - cardHeight - 140);
    overlap = false;

    for(let placed of placedCards){
      if(
        x < placed.x + cardWidth + space &&
        x + cardWidth + space > placed.x &&
        y < placed.y + cardHeight + space &&
        y + cardHeight + space > placed.y
      ){
        overlap = true;
        break;
      }
    }

    tryCount++;

  }while(overlap && tryCount < 10000);

  if(tryCount >= 10000){
    console.log("置けなかったカードがあります");
    continue;
  }

  placedCards.push({x, y});

  card.style.left = x + "px";
  card.style.top = y + "px";

  let angle;

  if(Math.random() < 0.25){
    angle = Math.random() * 40 + 70;
  }else{
    angle = Math.random() * 100 - 50;
  }

  card.style.transform = `rotate(${angle}deg)`;

  card.addEventListener("click", function(){

if(Number(card.dataset.index) === currentQuestion){

comboCount++;

const addPoint = 100 + (comboCount - 1) * 10;
score += addPoint;

document.getElementById("score").textContent =
  "スコア：" + score + "p";

if(comboCount > maxCombo){
  maxCombo = comboCount;
}

  combo.textContent = "コンボ：" + comboCount;

  card.remove();
  currentQuestion++;

if(currentQuestion < questions.length){
  showQuestion();
}else{
  clearInterval(questionTimer);
  clearInterval(timerInterval);

  
const clearTime = Math.floor((Date.now() - startTime) / 1000);

const finalScore = score - (mistakeCount * 50) - clearTime;

question.textContent = "クリア！";

document.getElementById("resultScore").textContent =
  "スコア = " + score + "pt";

document.getElementById("resultCombo").textContent =
  "コンボ = " + maxCombo;

document.getElementById("resultMiss").textContent =
  "ミス = " + mistakeCount + "問";

document.getElementById("resultTime").textContent =
  "タイム = " + clearTime + "秒";

document.getElementById("resultCalculation").innerHTML =
  score + "p - (" +
  mistakeCount +
  "ミス × 50) - " +
  clearTime +
  "秒<br><span class='finalScore'>= " +
  finalScore +
  "pt</span>";

document.getElementById("clearScreen").style.display = "block";

  timer.textContent = "時間：" + clearTime + "秒";
}

}else{

  mistakeCount++;
  mistake.textContent = "間違い：" + mistakeCount + "問";

  comboCount = 0;
  combo.textContent = "コンボ：0";

      wrong.style.display = "block";

      setTimeout(function(){
        wrong.style.display = "none";
      }, 500);

    }

  });

  cards.appendChild(card);
}

}

const obstacle = document.getElementById("obstacle");

const obstacleImages = [
  "../image/enemy.png",
  "../image/character.png",
];

function showObstacle(){

  const randomImage =
  obstacleImages[
    Math.floor(
      Math.random() * obstacleImages.length
    )
  ];

  obstacle.src = randomImage;

  const x =
  Math.random() * (gameWidth - 150);

  const y =
  Math.random() * (gameHeight - 150);

  obstacle.style.left = x + "px";
  obstacle.style.top = y + "px";

  obstacle.style.display = "block";

  setTimeout(function(){

    obstacle.style.display = "none";

  }, 1500);

}
setInterval(function(){

  showObstacle();

}, 5000);

const countdown = document.getElementById("countdown");

let count = 3;
countdown.textContent = count;

const countdownTimer = setInterval(() => {

    count--;

    if(count > 0){

        countdown.textContent = count;

    }else if(count === 0){

        countdown.textContent = "START!";

    }else{

        clearInterval(countdownTimer);

        countdown.style.display = "none";

        startGame();

    }

},1000);