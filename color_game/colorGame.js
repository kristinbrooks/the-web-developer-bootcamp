let numSquares = 6;
let colors = generateRandomColors(6);
let squares = document.querySelectorAll('.square');
let pickedColor = pickColor();
let colorDisplay = document.getElementById('colorDisplay');
let messageDisplay = document.querySelector('#message');
let h1 = document.querySelector('h1');
let resetButton = document.getElementById('reset');
let easyButton = document.getElementById('easy');
let hardButton = document.getElementById('hard');

easyButton.addEventListener('click', function() {
  easyButton.classList.add('selected');
  hardButton.classList.remove('selected');
  numSquares = 3;
  colors = generateRandomColors(numSquares);
  pickedColor = pickColor();
  colorDisplay.textContent = pickedColor;
  for(let i = 0; i < squares.length; i++) {
    if(colors[i]) {
      squares[i].style.backgroundColor = colors[i];
    } else {
      squares[i].style.display ='none';
    }
  }
})

hardButton.addEventListener('click', function() {
  hardButton.classList.add('selected');
  easyButton.classList.remove('selected');
  numSquares = 6;
  colors = generateRandomColors(numSquares);
  pickedColor = pickColor();
  colorDisplay.textContent = pickedColor;
  for(let i = 0; i < squares.length; i++) {
    squares[i].style.backgroundColor = colors[i];
    squares[i].style.display ='block';
  }
})

resetButton.addEventListener('click', function() {
  // generate all new colors
  colors = generateRandomColors(numSquares);
  // pick a new random color from array
  pickedColor = pickColor();
  // change colorDisplay to match pickedColor
  colorDisplay.textContent = pickedColor;
  // change colors of squares
  for(let i = 0; i < squares.length; i++) {
    squares[i].style.backgroundColor = colors[i];
  }
  h1.style.backgroundColor = 'steelblue';
  resetButton.textContent = 'New Colors';
});

colorDisplay.textContent = pickedColor;

for(let i = 0; i < squares.length; i++) {
  // add initial colors
  squares[i].style.backgroundColor = colors[i];
  // add click listeners
  squares[i].addEventListener('click', function () {
    // grab color of clicked square
    let clickedColor = this.style.backgroundColor;
    // compare color to pickedColor
    if(clickedColor === pickedColor) {
      messageDisplay.textContent = 'Correct!';
      changeColors(clickedColor);
      h1.style.backgroundColor = clickedColor;
      resetButton.textContent= 'Play Again?';
    } else {
      this.style.backgroundColor = '#232323';
      messageDisplay.textContent = 'Try Again';
    }
  });
}

function changeColors(color) {
  // loop through all squares
  squares.forEach(function(square) {
    // change each color to match given color
    square.style.backgroundColor = color;
  });
}

function pickColor() {
  let random = Math.floor(Math.random() * colors.length);
  return colors[random];
}

function generateRandomColors(num) {
  // make array
  let arr = [];
  // add num of colors to array
  for(let i = 0; i < num; i++) {
    // get random color and push it into array
    arr.push(randomColor());
  }
  return arr;
}

function randomColor() {
  // pick a 'red' from 0 - 255
  let red = Math.floor(Math.random() * 256);
  // pick a 'green' from 0 - 255
  let green = Math.floor(Math.random() * 256);
  // pick a 'blue' from 0 - 255
  let blue = Math.floor(Math.random() * 256);
  return 'rgb(' + red + ', ' + green + ', ' + blue + ')';
}
