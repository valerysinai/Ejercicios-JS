let estudiantes = [];

function registrarEstudiante(){

let nombre = document.getElementById("nombreEstudiante").value;
let edad = document.getElementById("edadEstudiante").value;
let nota = Number(document.getElementById("notaEstudiante").value);

let estudiante = {
nombre: nombre,
edad: edad,
nota: nota
};

estudiantes.push(estudiante);

actualizarLista();

document.getElementById("resultado").innerText =
"Estudiante registrado correctamente";
}

function actualizarLista(){

let select = document.getElementById("estudianteSeleccionado");

select.innerHTML = "";

estudiantes.forEach((estudiante, index) => {

let option = document.createElement("option");

option.value = index;
option.text = estudiante.nombre;

select.appendChild(option);

});

}

function mostrarEstudiante(){

let index = document.getElementById("estudianteSeleccionado").value;

let estudiante = estudiantes[index];

let estado = "";

if(estudiante.nota >= 3){
estado = "APROBÓ";
}else{
estado = "REPROBÓ";
}

document.getElementById("resultado").innerText =
"Nombre: " + estudiante.nombre +
" | Edad: " + estudiante.edad +
" | Nota: " + estudiante.nota +
" | Estado: " + estado;

}