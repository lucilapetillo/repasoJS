function contarOcurrencias(array, valor) {
  let contador = 0;

  for (let i = 0; i < array.length; i++) {
    if (array[i] === valor) {
      contador++;
    }
  }

  return contador;
}


console.log(contarOcurrencias([1, 2, 3, 1, 4, 1], 1)); 
console.log(contarOcurrencias(["a", "b", "a", "c", "a"], "a")); 