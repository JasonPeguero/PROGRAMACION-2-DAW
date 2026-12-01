let num = 1;
if(num > 0){
    document.getElementById("message").textContent = "El numero es positivo";
} else if(num < 0){
    document.getElementById("message").textContent = "El numero es negativo";
} else{
    document.getElementById("message").textContent = "El numero es cero";
}