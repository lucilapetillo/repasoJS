function agruparPorCiudad(personas) {
  let resultado = {};

  for (let i = 0; i < personas.length; i++) {
    let ciudad = personas[i].ciudad;
    let nombre = personas[i].nombre;

    if (!resultado[ciudad]) {
      resultado[ciudad] = [];
    }

    resultado[ciudad].push(nombre);
  }

  return resultado;
}


const personas = [
  { nombre: "Juan", ciudad: "Madrid" },
  { nombre: "Ana", ciudad: "Barcelona" },
  { nombre: "Carlos", ciudad: "Madrid" },
  { nombre: "Luis", ciudad: "Sevilla" },
  { nombre: "Elena", ciudad: "Barcelona" }
];

console.log(agruparPorCiudad(personas));