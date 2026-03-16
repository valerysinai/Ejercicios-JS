let inventario = [];

function registrarProducto(){

let nombre = document.getElementById("nombreProducto").value;
let precio = Number(document.getElementById("precioProducto").value);
let cantidad = Number(document.getElementById("cantidadProducto").value);

let producto = {
nombre: nombre,
precio: precio,
cantidad: cantidad
};

inventario.push(producto);

actualizarLista();

document.getElementById("resultado").innerText =
"Producto registrado correctamente";
}

function actualizarLista(){

let select = document.getElementById("productoSeleccionado");

select.innerHTML = "";

inventario.forEach((producto, index) => {

let option = document.createElement("option");

option.value = index;
option.text = producto.nombre;

select.appendChild(option);

});

}

function consultarProducto(){

let index = document.getElementById("productoSeleccionado").value;

let producto = inventario[index];

document.getElementById("resultado").innerText =
"Producto: " + producto.nombre +
" | Precio: $" + producto.precio +
" | Cantidad: " + producto.cantidad;

}

function valorInventario(){

let total = 0;

inventario.forEach(producto => {

total += producto.precio * producto.cantidad;

});

document.getElementById("resultado").innerText =
"Valor total del inventario: $" + total;

}