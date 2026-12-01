let num1= 10;
let num2 = 9;
const suma = num1 + num2;
const resta = num1 - num2;
const multiplicacion = num1 * num2;
const division = num1 / num2;
const resto = num1 % num2;

console.log("suma", suma);
console.log("resta", resta);
console.log("multiplicacion", multiplicacion);
console.log("division", division);
console.log("resto", resto);

document.getElementById("suma").innerHTML = suma;
document.getElementById("resta").innerHTML = resta;
document.getElementById("multiplicacion").innerHTML = multiplicacion;
document.getElementById("division").innerHTML = division;
document.getElementById("resto").innerHTML = resto;