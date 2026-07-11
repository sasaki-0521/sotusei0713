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
  { text: "1色には、色相・明度・もう一つの要素があります。その要素は何でしょう？", answer: "彩度", image: "../image/1.png" },
  { text: "2赤・青・黄色など、それぞれの色の種類や違いを表すものを何というでしょう？", answer: "色相", image: "../image/2.png" },
  { text: "3同じ赤でも明るい赤や暗い赤があります。この明るさを表すものを何というでしょう？", answer: "明度", image: "../image/3.png" },
  { text: "4赤・青・黄色・緑など、色みを持つ色をまとめて何というでしょう？", answer: "有彩色", image: "../image/4.png" },
  { text: "5白・黒・灰色のように、色みを持たない色をまとめて何というでしょう？", answer: "無彩色", image: "../image/5.png" },
  { text: "6赤・オレンジ・黄色など、温かいイメージを与える色を何というでしょう？", answer: "暖色", image: "../image/6.png" },
  { text: "7青・水色・青緑など、涼しいイメージを与える色を何というでしょう？", answer: "寒色", image: "../image/7.png" },
  { text: "8緑や紫のように、暖色でも寒色でもない中間の色を何というでしょう？", answer: "中性色", image: "../image/8.png" },
  { text: "9色相環で正反対の位置にあり、お互いを引き立て合う関係の色を何というでしょう？", answer: "補色", image: "../image/9.png" },
  { text: "10色相環で隣同士に並んでいる、似た印象を持つ色を何というでしょう？", answer: "類似色", image: "../image/10.png" },
  { text: "11赤・青・黄の3色で、ほかの色を作る基本となる色をまとめて何というでしょう？", answer: "三原色", image: "../image/11.png" },
  { text: "12色の三原色の一つで、海や空を連想させる色は何色でしょう？", answer: "青", image: "../image/12.png" },
  { text: "13光の三原色は赤・緑・もう一つの色でできています。その色は何色でしょう？", answer: "青", image: "../image/13.png" },
  { text: "14光の三原色である赤・緑・青をすべて重ねると何色になるでしょう？", answer: "白", image: "../image/14.png" },
  { text: "15無彩色の中で最も明るく、光をすべて反射する色は何色でしょう？", answer: "白", image: "../image/15.png" },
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