function mayorQue(a, b) {
  if (a > b) {
    return a;
  } else if (b > a) {
    return b;
  } else {
    return "Son iguales";
  }
}


console.log(mayorQue(10, 5)); 
console.log(mayorQue(3, 8)); 
console.log(mayorQue(7, 7)); 