// Tipos de Variables (var, let, const)

// Ejercicio 1.1
var nombre = "Jisell";
console.log(nombre);

nombre ="Karen";
console.log(nombre);


// Ejercicio 1.2
const nombre = "Jisell";
console.log(nombre);

nombre ="Karen";
console.log(nombre);
// Falló porque la variable const indica que el valor no debe cambiar, es fijo


// Ejercicio 1.3
if(falso){
    let edad = 21;
}

console.log(edad);

// No funciona porque estamos tratando de acceder a la variable fuera del bloque en la que esta definida
// Para que funcione, el console.log() debe estar adentro del bloque, donde si puede acceder a la variable

//Correcion
if(falso){
    let edad = 21;
console.log(edad);
}