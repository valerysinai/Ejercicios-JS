let vehiculos = [];

function registrarVehiculo(){

let nombre = document.getElementById("nombreVehiculo").value;

let vehiculo = {
nombre: nombre,
velocidad: 0
};

vehiculos.push(vehiculo);

actualizarLista();

document.getElementById("resultado").innerText =
"Vehículo registrado correctamente";
}

function actualizarLista(){

let select = document.getElementById("vehiculoSeleccionado");

select.innerHTML = "";

vehiculos.forEach((vehiculo, index) => {

let option = document.createElement("option");

option.value = index;
option.text = vehiculo.nombre;

select.appendChild(option);

});

}

function acelerar(){

let index = document.getElementById("vehiculoSeleccionado").value;

vehiculos[index].velocidad += 10;

mostrarEstado();
}

function frenar(){

let index = document.getElementById("vehiculoSeleccionado").value;

if(vehiculos[index].velocidad > 0){
vehiculos[index].velocidad -= 10;
}

mostrarEstado();
}

function mostrarEstado(){

let index = document.getElementById("vehiculoSeleccionado").value;

let vehiculo = vehiculos[index];

document.getElementById("resultado").innerText =
"Vehículo: " + vehiculo.nombre +
" | Velocidad actual: " + vehiculo.velocidad + " km/h";

}