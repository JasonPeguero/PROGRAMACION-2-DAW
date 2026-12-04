<?php 
$Nombre = "Juan";
$Apellidos = "Perez";
$Edad = "30";
$Ciudad = "Jerez";
$Altura = "1.90";

if($Edad >= 18){
    echo "Es mayor de edad";
} else {
    echo "No es mayor de edad";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <p><?php echo $Nombre; ?></p>
    <p><?php echo $Apellidos; ?></p>
    <p><?php echo $Edad; ?></p>
    <p><?php echo $Ciudad; ?></p>
    <p><?php echo $Altura; ?></p>
    
</body>
</html>