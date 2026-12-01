let num1 = 5;
let num2 = 9;
let num3 = 4;
if (num1 > num2 && num1 > num3){
    document.getElementById("message").textContent = "El numero mayor es:" + num1;
} else if (num2 > num1 && num2 > num3){
        document.getElementById("message").textContent = "El numero mayor es:" + num2;
} else {
        document.getElementById("message").textContent = "El numero mayor es:" + num3;

}