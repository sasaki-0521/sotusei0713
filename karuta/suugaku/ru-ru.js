
document.addEventListener("keydown", (e) => {//キーボードのキーが押されたときに処理を実行
    if (e.key === "Enter") {//エンターキーが押されたか確認
        location.href = "index.html";//別ページへ移動
    }
});

//スマホ版
document.querySelector(".start").addEventListener("click", () => {//クリックされたときに処理を実行
    location.href = "index.html";//別ページへ移動
});

