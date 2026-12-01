function celsiusAFahrenheit(celsius) {
    const fahrenheit = (celsius * 9 / 5) + 32;
    return fahrenheit;
}

document.getElementById("resultado").innerHTML = celsiusAFahrenheit(25);