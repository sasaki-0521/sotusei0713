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
  { text: "1失敗しても、その経験を次に生かすことを表すことわざは？", answer: "失敗は成功のもと", image: "../image/1.png" },
  { text: "2一つ良いことがあると、さらに良いことが続くことを表すことわざは？", answer: "一石二鳥", image: "../image/2.png" },
  { text: "3急いでいるときほど落ち着いて行動したほうがよいということを表すことわざは？", answer: "急がば回れ", image: "../image/3.png" },
  { text: "4どんなに上手な人でも失敗することがあるということを表すことわざは？", answer: "猿も木から落ちる", image: "../image/4.png" },
  { text: "5人にはそれぞれ得意・不得意があるということを表すことわざは？", answer: "十人十色", image: "../image/5.png" },
  { text: "6努力を続ければ必ず成果が出るということを表すことわざは？", answer: "石の上にも三年", image: "../image/6.png" },
  { text: "7見た目だけでは本当のことは分からないということを表すことわざは？", answer: "人は見かけによらぬもの", image: "../image/7.png" },
  { text: "8余計なことをすると、かえって悪い結果になることを表すことわざは？", answer: "藪をつついて蛇を出す", image: "../image/8.png" },
  { text: "9何度も同じ失敗を繰り返してはいけないということを表すことわざは？", answer: "二度あることは三度ある", image: "../image/9.png" },
  { text: "10相手の立場になって考えることが大切だという意味のことわざは？", answer: "情けは人のためならず", image: "../image/10.png" },
  { text: "11小さな努力でも積み重ねれば大きな成果になるということを表すことわざは？", answer: "塵も積もれば山となる", image: "../image/11.png" },
  { text: "12どんな名人にも初心者だった頃があることを表すことわざは？", answer: "弘法にも筆の誤り", image: "../image/12.png" },
  { text: "13準備をしっかりしておけば心配はいらないということを表すことわざは？", answer: "備えあれば憂いなし", image: "../image/13.png" },
  { text: "14相手にしたことは、いずれ自分に返ってくるということを表すことわざは？", answer: "因果応報", image: "../image/14.png" },
  { text: "15一度始めたことは最後までやり抜くことが大切だという意味に近いことわざは？", answer: "初心忘るべからず", image: "../image/15.png" },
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