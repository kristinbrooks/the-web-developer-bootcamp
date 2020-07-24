// toggle the body's background color between purple and white when a button is clicked

let button = document.querySelector('button');
let body = document.querySelector('body');

button.addEventListener('click', function(){
  body.classList.toggle('changeBackgroundColor')
});
