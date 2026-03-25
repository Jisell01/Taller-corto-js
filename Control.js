// Operadores, Condicionales, Ciclos y Excepciones

// Ejercicio 4.1 - Operadores de comparacion

console.log(10 === "10");  //Compara de forma mas segura
console.log(10 == "10");   // No compara, convierte los datos


// Ejercicio 4.2 - Operador %

let numero = 7;
if (numero % 2 === 0){
    console.log("Es par");
}else{
    console.log("Es impar");
}

// Ejercicio 4.3 - Ciclo for

for (let i=1; i <= 5; i++){
console.log(i);
}

// Ejercicio 4.4 - Ciclo try catch

try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Ocurrió un problema:", error.message);
}

