const btnRojo = document.getElementById("rojo");
const btnAzul = document.getElementById("azul");
const btnVerde = document.getElementById("verde");

//Cambiar a Rojo
btnRojo.addEventListener("click", function () {
    document.body.style.backgroundColor = "red";
});

// Cambiar a Azul
btnAzul.addEventListener("click", function () {
    document.body.style.backgroundColor = "blue";
});

// Cambiar a Verde
btnVerde.addEventListener("click", function () {
    document.body.style.backgroundColor = "green";
});