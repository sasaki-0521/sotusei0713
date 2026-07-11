//HTMLから取得
const game = document.getElementById("game");
const cards = document.getElementById("cards");
const question = document.getElementById("question");
const wrong = document.getElementById("wrong");
const timer = document.getElementById("timer");
const mistake = document.getElementById("mistake");
const combo = document.getElementById("combo");

//カードの大きさ
const cardWidth = 60;
const cardHeight = 84;

//ゲーム画面のレイアウト
const gameWidth = game.clientWidth;
const gameHeight = game.clientHeight;

//現在
let currentQuestion = 0;//現在の番号
let mistakeCount = 0;//現在のミス数
let comboCount = 0;//現在のコンボ数
let maxCombo = 0;//現在のMaxコンボ数
let score = 0;//現在のスコア

let startTime = Date.now();//ゲーム開始のタイムを記録
let timerInterval;//タイマーを管理する変数

//質問文
const questions = [
  { text: "『りんご』を英語で何というでしょう？", answer: "apple", image: "image/1.png" },
  { text: "『犬』を英語で何というでしょう？", answer: "dog", image: "image/2.png" },
  { text: "『学校』を英語で何というでしょう？", answer: "school", image: "image/3.png" },
  { text: "『本』を英語で何というでしょう？", answer: "book", image: "image/4.png" },
  { text: "『水』を英語で何というでしょう？", answer: "water", image: "image/5.png" },
  { text: "『太陽』を英語で何というでしょう？", answer: "sun", image: "image/6.png" },
  { text: "『月』を英語で何というでしょう？", answer: "moon", image: "image/7.png" },
  { text: "『先生』を英語で何というでしょう？", answer: "teacher", image: "image/8.png" },
  { text: "『友達』を英語で何というでしょう？", answer: "friend", image: "image/9.png" },
  { text: "『家族』を英語で何というでしょう？", answer: "family", image: "image/10.png" },
  { text: "『ありがとう』を英語で何というでしょう？", answer: "thank you", image: "image/11.png" },
  { text: "『こんにちは』を英語で何というでしょう？", answer: "hello", image: "image/12.png" },
  { text: "『赤』を英語で何というでしょう？", answer: "red", image: "image/13.png" },
  { text: "『青』を英語で何というでしょう？", answer: "blue", image: "image/14.png" },
  { text: "『猫』を英語で何というでしょう？", answer: "cat", image: "image/15.png" },
];

//データをシャッフルする関数
function shuffle(array){
  array.sort(function(){//データの順番を変更する
    return Math.random() - 0.5;//並び順をランダムに
  });
}

let textIndex = 0;
let questionTimer;

//問題文を表示する関数
function showQuestion(){
  clearInterval(questionTimer);//前のタイマーを止めるコード

  const text = questions[currentQuestion].text;//現在の問題文を取得
  textIndex = 0;//文字の表示を最初から始める
  question.textContent = "";//問題文を一度消すコード

  questionTimer = setInterval(function(){//文字を少しずつ表示するタイマー
    question.textContent = text.slice(0, textIndex);//問題文を0文字目から現在の文字数まで表示
    textIndex++;//次の文字を表示する準備

    if(textIndex > text.length){//文字の表示を終了
      clearInterval(questionTimer);
    }
  }, 100);//0.1秒ごとに
}

//ゲームの経過時間を表示するタイマー　
function startTimer(){
  timerInterval = setInterval(function(){//1秒ごとにタイマーを更新
    const now = Date.now();//現在の時間を表示
    const seconds = Math.floor((now - startTime) / 1000);//ゲーム開始から何秒経過したか
    //now - startTime　→ 経過時間をミリ秒で計算
    // 1000　→ ミリ秒を秒に変換
    //Math.floor()　→ 小数点以下を切り捨てて整数にする
    timer.textContent = "時間　：" + seconds + "秒";//時間を表示
  }, 1000);//1秒ごとにタイマーを更新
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