class Circulo {
  constructor(radio) {
    this.radio = radio;
  }

  area() {
    return (Math.PI * this.radio ** 2).toFixed(2);
  }

  perimetro() {
    return (2 * Math.PI * this.radio).toFixed(2);
  }
}


const c = new Circulo(5);

console.log(c.area());      
console.log(c.perimetro());