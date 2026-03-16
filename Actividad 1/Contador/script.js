let contador = 0;

const boton = document.getElementById("btnContador");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function () {

    contador++;

    resultado.textContent = "Clicks: " + contador;

});