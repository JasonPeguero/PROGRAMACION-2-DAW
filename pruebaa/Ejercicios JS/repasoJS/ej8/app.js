let nota = 7.5;
if(nota >= 9){
    document.getElementById("message").textContent = "Sobresaliente";
} else if(nota >= 7 && nota < 9){
        document.getElementById("message").textContent = "Notable";

} else if (nota >= 6 && nota < 7 ){
        document.getElementById("message").textContent = "bien";

}
else if (nota >= 5 && nota < 6){
        document.getElementById("message").textContent = "aprobado";
} else {
        document.getElementById("message").textContent = "suspenso";

}
