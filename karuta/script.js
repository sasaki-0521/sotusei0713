//ハンバーガーメニュー

let isOpen = false;//false = 閉じている

hamburger.addEventListener("click", function(){//ハンバーガーメニューがクリックされたら実行

    if(isOpen){//メニューが開いているか確認
        menu.style.left = "-250px";
        isOpen = false;//メニューを閉じているとき
    }else{
        menu.style.left = "0";
        isOpen = true;//メニューを開いているとき
    }

});