// HTML要素の取得
const timer = document.getElementById('timer');
const score = document.getElementById('score');
const message = document.getElementById('message');
const button = document.getElementById('button');

// ゲームの状態を管理する変数
const TIME_LIMIT = 5;
let timeLeft = TIME_LIMIT;
let clickCount = 0;
let highScore = 0;

// クリックを取得してゲーム開始
button.addEventListener('click', () => {
  if (button.innerText === 'START') {
    startCountdown();
  } else if (button.innerText === 'CLICK!') {
    inGameClickCount();
  }
});

// 開始カウントダウン
function startCountdown() {
    timeLeft = TIME_LIMIT;
    clickCount = 0;
    let countdown = 3;

    button.disabled = true;
    button.innerText = `READY`;
    timer.innerText = `Time: ${timeLeft}`;
    score.innerText = `Score: ${clickCount}`;
    message.innerText = `ゲーム開始まで ${countdown} 秒`;

    const interval = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            message.innerText = `ゲーム開始まで ${countdown} 秒`;
        } else {
            clearInterval(interval);
            startGame();
            updateTimer();
        }
    }, 1000);
}

// ゲーム開始
function startGame() {
    clickCount = 0;
    button.disabled = false;
    button.innerText = 'CLICK!';
    timer.innerText = `Time: ${timeLeft}`;
    score.innerText = `Score: ${clickCount}`;
    message.innerText = 'ボタンを連打しよう！';
}

// ゲーム中のクリック処理
function inGameClickCount() {
    clickCount++;
    score.innerText = `Score: ${clickCount}`;
    if (highScore && clickCount > highScore) {
        message.innerText = 'ハイスコア達成！';
        message.classList.add('high-score');
    }
}

// ゲーム中のタイマー処理
function updateTimer() {
    timeLeft = TIME_LIMIT;
    const interval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            timer.innerText = `Time: ${timeLeft}`;
        } else {
            clearInterval(interval);
            endGame();
        }
    }, 1000);
}

// ゲーム終了
function endGame() {
    button.disabled = true;

    // ハイスコアの更新
    if (clickCount > highScore) {
        highScore = clickCount;
    }
    message.innerText = `High Score: ${highScore}`;
    message.classList.remove('high-score');
    button.innerText = 'FINISH';

    // 再開処理
    let countdown = 3;
    const interval = setInterval(() => {
        countdown--;
        if (countdown <= 0) {
            clearInterval(interval);
            button.innerText = 'START';
            button.disabled = false;
        }
    }, 1000);
}

