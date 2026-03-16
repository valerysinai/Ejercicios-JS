const input = document.getElementById("tareaInput");
const boton = document.getElementById("btnAgregar");
const lista = document.getElementById("lista");

boton.addEventListener("click", function(){

    const texto = input.value;

    if(texto !== ""){

        const li = document.createElement("li");
        li.textContent = texto + " ";

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btn-eliminar";

        btnEliminar.addEventListener("click", function(){
            li.remove();
        });

        li.appendChild(btnEliminar);

        lista.appendChild(li);

        input.value = "";
    }

});