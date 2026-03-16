const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    if(nombre.value === "" || correo.value === "" || edad.value === ""){
        mensaje.textContent = "Debe completar todos los campos";
        mensaje.className = "error";
    } else {
        mensaje.textContent = "Formulario enviado correctamente";
        mensaje.className = "ok";
    }

});