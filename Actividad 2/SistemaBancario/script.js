let cuentas = [];

function crearCuenta() {

let nombre = document.getElementById("nombreCliente").value;

if(nombre === ""){
alert("Ingrese un nombre");
return;
}

let cuenta = {
nombre: nombre,
saldo: 0
};

cuentas.push(cuenta);

actualizarClientes();

document.getElementById("resultado").innerText =
"Cuenta creada para " + nombre;
}

function actualizarClientes(){

let select = document.getElementById("clienteSeleccionado");

select.innerHTML = "";

cuentas.forEach((cuenta, index) => {

let option = document.createElement("option");

option.value = index;
option.text = cuenta.nombre;

select.appendChild(option);

});

}

function depositar(){

let index = document.getElementById("clienteSeleccionado").value;
let monto = Number(document.getElementById("monto").value);

cuentas[index].saldo += monto;

document.getElementById("resultado").innerText =
"Depósito realizado. Saldo actual: $" + cuentas[index].saldo;

}

function retirar(){

let index = document.getElementById("clienteSeleccionado").value;
let monto = Number(document.getElementById("monto").value);

if(monto > cuentas[index].saldo){

document.getElementById("resultado").innerText =
"No hay saldo suficiente";

return;

}

cuentas[index].saldo -= monto;

document.getElementById("resultado").innerText =
"Retiro realizado. Saldo actual: $" + cuentas[index].saldo;

}

function consultarSaldo(){

let index = document.getElementById("clienteSeleccionado").value;

document.getElementById("resultado").innerText =
"Saldo actual: $" + cuentas[index].saldo;

}