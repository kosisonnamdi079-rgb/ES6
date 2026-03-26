function betterThanAverage(classPoints, yourPoints) {
  // Your code here
   // Calculate the average of classmates' scores
  const average = classPoints.reduce((sum, score) => sum + score, 0) / classPoints.length;
  
  // Compare your score with the average
  return yourPoints > average;
}

function digitize(n) {
  //code here
    return String(n).split("").reverse().map(Number);
}

function boolToWord( bool ){
  //...
  return bool ? "Yes" : "No";
}

function solution(str){
    return str.split("").reverse().join("");
}

function stringToArray(string){

	// code code code
   return string.split(" ");

}

function repeatStr (n, s) {
    return s.repeat(n);
}

function paperwork(n, m) {
   // If either n or m is negative, return 0
  if (n < 0 || m < 0) {
    return 0;
  }
  // Otherwise, multiply n by m
  return n * m;
}

function evenOrOdd(number) {
   return number % 2 === 0 ? "Even" : "Odd";
}

function areYouPlayingBanjo(name) {
  // Implement me
  if (name[0].toLowerCase() === 'r') {
    return name + " plays banjo";
  } else {
    return name + " does not play banjo";
  }
  return name;
}

function seqToOne(n){
  //your code here
    let result = [];
  
  if (n >= 1) {
    // Count down from n to 1
    for (let i = n; i >= 1; i--) {
      result.push(i);
    }
  } else {
    // Count up from n to 1
    for (let i = n; i <= 1; i++) {
      result.push(i);
    }
  }
  
  return result;
}

function seqToOne(n){
  //your code here
   let result = [];
  
  if (n >= 1) {
    // Count down from n to 1
    for (let i = n; i >= 1; i--) {
      result.push(i);
    }
  } else {
    // Count up from n to 1
    for (let i = n; i <= 1; i++) {
      result.push(i);
    }
  }
  
  return result;
}

function seqToOne(n){
  //your code here
   const result = [];
  
  if (n > 1) {
    for (let i = n; i >= 1; i--) {
      result.push(i);
    }
  } else {
    for (let i = n; i <= 1; i++) {
      result.push(i);
    }
  }
  
  return result;
}

function seqToOne(n){
  //your code herE
  let result = [];
  
  if (n > 1) {
    // descending from n to 1
    for (let i = n; i >= 1; i--) {
      result.push(i);
    }
  } else {
    // ascending from n to 1
    for (let i = n; i <= 1; i++) {
      result.push(i);
    }
  }
  
  return result;
}