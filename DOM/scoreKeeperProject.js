let p1Button = document.querySelector('#p1');
let p1Score = 0;
let p1Display = document.querySelector('#p1Display');

let p2Button = document.getElementById('p2');
let p2Score = 0;
let p2Display = document.getElementById('p2Display');

let resetButton = document.querySelector('#reset');

let numInput = document.querySelector('input');
let winningScoreDisplay = document.querySelector('p span');

let gameOver = false;
let winningScore = 5;

p1Button.addEventListener('click', function(){
  if(!gameOver){
    p1Score++;
    console.log(p1Score, winningScore);
    if(p1Score === winningScore){
      gameOver = true;
      p1Display.classList.add('winner');
    }
    p1Display.textContent = p1Score.toString();
  }
});

p2Button.addEventListener('click', function(){
  if(!gameOver){
    p2Score++;
    if(p2Score === winningScore){
      gameOver = true;
      p2Display.classList.add('winner');
    }
    p2Display.textContent = p2Score.toString();
  }
});

resetButton.addEventListener('click', function(){
  resetGame()
});

numInput.addEventListener('change', function(){
  winningScoreDisplay.textContent = numInput.value;
  winningScore = Number(numInput.value);
  resetGame();
});

function resetGame() {
  p1Score = 0;
  p1Display.textContent = p1Score.toString();
  p1Display.classList.remove('winner');

  p2Score = 0;
  p2Display.textContent = p2Score.toString();
  p2Display.classList.remove('winner');

  gameOver = false;
};
