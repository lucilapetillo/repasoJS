class Estudiante {
  constructor(nombre, calificaciones) {
    this.nombre = nombre;
    this.calificaciones = calificaciones;
  }

  promedio() {
    let suma = 0;

    for (let i = 0; i < this.calificaciones.length; i++) {
      suma += this.calificaciones[i];
    }

    return suma / this.calificaciones.length;
  }
}


const estudiante = new Estudiante("Ana", [90, 80, 100, 70]);
console.log(estudiante.promedio()); 