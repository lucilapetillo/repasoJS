function calcularTotal(carrito) {
  let total = 0;

  for (let i = 0; i < carrito.length; i++) {
    total += carrito[i].precio * carrito[i].cantidad;
  }

  return total;
}


const carrito = [
  { nombre: "Laptop", precio: 1000, cantidad: 2 },
  { nombre: "Mouse", precio: 50, cantidad: 3 },
  { nombre: "Teclado", precio: 80, cantidad: 1 }
];

console.log(calcularTotal(carrito)); 