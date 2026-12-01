
const nombre = "Carlos";
const apellidos = "García Pérez";
let edad = 25;
let ciudad = "Madrid";
let altura = 1.78;
let esMayorDeEdad = true;

console.log("Nombre:", nombre);
console.log("Apellidos:", apellidos);
console.log("Edad:", edad, "años");
console.log("Ciudad:", ciudad);
console.log("Altura:", altura, "m");
console.log("¿Es mayor de edad?:", esMayorDeEdad);

const elementoInfo = document.getElementById("info-usuario");
elementoInfo.textContent = `Hola, me llamo ${nombre} y tengo ${edad} años.`;