const precio = 150;
const iva = 21;

const precioIVA = precio * (iva/100);
const precioF = precio + precioIVA;
const precioDescuento = precioF * 0.10;

document.getElementById("precioIVA").innerHTML = precioIVA;
document.getElementById("precioF").innerHTML = precioF;
document.getElementById("precioDescuento").innerHTML = precioDescuento;
