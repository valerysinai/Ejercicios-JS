const num1 = document.getElementById("numero1");
const num2 = document.getElementById("numero2");
const button = document.getElementById("btnSumar");
const resultado = document.getElementById("resultado");

button.addEventListener("click", function() {
    let valor1 = Number(num1.value);
    let valor2 = Number(num2.value);

    let suma = valor1 + valor2;

    resultado.textContent = "La suma es: " + suma;

});