var numero = parseInt(prompt("Ingrese un número entero positivo:"));

var factorial = 1;

if (numero < 0) {
    alert("El número debe ser positivo.");
} else {
    for (var i = 1; i <= numero; i++) {
        factorial = factorial * i;
    }

    alert("El factorial de " + numero + " es: " + factorial);
}