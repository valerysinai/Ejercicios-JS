let carrito = [];

function agregarProducto(){

let nombre = document.getElementById("nombreProducto").value;
let precio = Number(document.getElementById("precioProducto").value);

let producto = {
nombre: nombre,
precio: precio
};

carrito.push(producto);

mostrarCarrito();
}

function mostrarCarrito(){

let lista = document.getElementById("listaCarrito");
lista.innerHTML = "";

carrito.forEach((producto, index) => {

let item = document.createElement("li");

item.innerHTML =
producto.nombre + " - $" + producto.precio +
" <button onclick='eliminarProducto(" + index + ")'>Eliminar</button>";

lista.appendChild(item);

});

calcularTotal();
}

function eliminarProducto(index){

carrito.splice(index,1);

mostrarCarrito();
}

function calcularTotal(){

let total = 0;

carrito.forEach(producto => {
total += producto.precio;
});

document.getElementById("total").innerText = total;

}