// write a function printReverse() that takes an array as an argument and prints the elements in
// the array in the reverse order (don't reverse the array itself)

function printReverse(arr) {
  for(let i = arr.length - 1; i === 0; i--){
    console.log(arr[i]);
  }
}

// write a function isUniform() which takes an array as an argument and returns true if all the
// elements in the array are identical

function isUniform(arr){
  let comparisonElement = arr[0];
  for(let i = 1; i < arr.length; i++){
    if(comparisonElement !== arr[i]){
      return false;
    }
  }
  return true;
}

// write a function sumArray() that accepts an array of numbers (assumed) and returns the sum of all
// numbers in the array

function sumArray(numArray){
  let sum = 0;
  numArray.forEach(function(num){
    sum += num;
  });
  return sum;
}

// write a function max() that accepts an array of numbers (assumed) and returns the maximum
// number in the array

function max1(numArray){      // simpler syntax but does an unnecessary comparison with index 0
  let max = numArray[0];
  numArray.forEach(function(num){
    if(num > max){
      max = num;
    }
  });
  return max;
}

function max2(numArray){
  let max = numArray[0];
  for(let i = 1; i < numArray.length; i++){
    if(numArray[i] > max){
      max = numArray[i];
    }
  }
  return max;
}
