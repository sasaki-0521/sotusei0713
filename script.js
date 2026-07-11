//ローディング画面

const startBtn = document.getElementById("startBtn");//HTMLのstartBtnを取得
const loading = document.getElementById("loading");//HTMLのloadingを取得

startBtn.addEventListener("click", function(e) {//クリックされたときに動く
  e.preventDefault();//元々の動きを止める

  loading.style.display = "flex";//非表示➨表示

  setTimeout(function() {
    window.location.href = "home/index.html";//別ページに移動
  }, 5000);//５秒後
});

const dots = document.getElementById("dots");//HTMLのdotsを取得

let count = 0;//数を数える

setInterval(() => {//同じ処理を繰り返す
    dots.textContent = ".".repeat(count);//下記の数だけドットを表示
    count = (count + 1) % 4;//ドットを1ずつ増やし、0～3を繰り返す
}, 700);//0.7秒間