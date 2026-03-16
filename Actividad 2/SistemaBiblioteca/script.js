let libros = [];

function registrarLibro(){

let titulo = document.getElementById("tituloLibro").value;
let autor = document.getElementById("autorLibro").value;

let libro = {
titulo: titulo,
autor: autor,
disponible: true
};

libros.push(libro);

actualizarLista();

document.getElementById("resultado").innerText =
"Libro registrado correctamente";
}

function actualizarLista(){

let select = document.getElementById("libroSeleccionado");

select.innerHTML = "";

libros.forEach((libro, index) => {

let option = document.createElement("option");

option.value = index;
option.text = libro.titulo;

select.appendChild(option);

});

}

function consultarLibro(){

let index = document.getElementById("libroSeleccionado").value;

let libro = libros[index];

let estado = libro.disponible ? "Disponible" : "Prestado";

document.getElementById("resultado").innerText =
"Título: " + libro.titulo +
" | Autor: " + libro.autor +
" | Estado: " + estado;

}

function prestarLibro(){

let index = document.getElementById("libroSeleccionado").value;

if(libros[index].disponible){

libros[index].disponible = false;

document.getElementById("resultado").innerText =
"Libro prestado correctamente";

}else{

document.getElementById("resultado").innerText =
"El libro ya está prestado";

}

}

function devolverLibro(){

let index = document.getElementById("libroSeleccionado").value;

libros[index].disponible = true;

document.getElementById("resultado").innerText =
"Libro devuelto correctamente";

}