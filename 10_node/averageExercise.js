// Node Exercise 2
// AVERAGE GRADE

// define new function named 'average'
// it takes a single parameter: an array of test scores (all numbers)
// it should return the average score in the array, rounded to the nearest whole number

function average(grades) {
  let total = 0;
  for(let i = 0; i < grades.length; i++) {
    total += grades[i];
  }
  let averageGrade = total/grades.length;
  let roundedAverage = Math.round(averageGrade);
  console.log(roundedAverage);
}

// examples given to run in video lecture
let scores = [90, 98, 89, 100, 100, 86, 94];
average(scores);  // should return 94

let scores2 = [40, 65, 77, 82, 80, 54, 73, 63, 95, 49];
average(scores2);  // should return 68

// run from command line using node
