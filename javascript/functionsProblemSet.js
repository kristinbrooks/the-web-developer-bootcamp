// write isEven() which takes a single numeric argument and returns true if the number is even,
// and false otherwise

function isEven(num){
  if(num % 2 === 0){
    return true;
  }
  return false;
}

// write factorial() which takes a single numeric argument and returns the factorial of that number

function factorial(num){
  if(num === 0){
    return 1;
  }
  while(num > 0){
    num = num * (num - 1);
  }
  return num;
}


// write kebabToSnake() which takes a single kebab-cased string argument and returns the
// snake_cased version (i.e. replace '-'s with '_'s)

function kebabToSnake(kebabStr){
  let snakeStr = kebabStr.replace(/-/g, '_');
  return snakeStr;
}
