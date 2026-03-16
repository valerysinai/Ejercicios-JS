const input = document.getElementById("tareaInput");
const boton = document.getElementById("btnAgregar");
const lista = document.getElementById("lista");

boton.addEventListener("click", function () {

    const texto = input.value;

    const nuevoElemento = document.createElement("li");

    nuevoElemento.textContent = texto;

    lista.appendChild(nuevoElemento);

    input.value = "";

});