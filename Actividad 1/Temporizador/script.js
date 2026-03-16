let segundos = 0;
let intervalo;

const tiempo = document.getElementById("tiempo");
const btnIniciar = document.getElementById("iniciar");
const btnDetener = document.getElementById("detener");
const btnReiniciar = document.getElementById("reiniciar");

btnIniciar.addEventListener("click", function(){

    intervalo = setInterval(function(){

        segundos++;
        tiempo.textContent = segundos;

    }, 1000);

});

btnDetener.addEventListener("click", function(){

    clearInterval(intervalo);

});

btnReiniciar.addEventListener("click", function(){

    clearInterval(intervalo);
    segundos = 0;
    tiempo.textContent = segundos;

});