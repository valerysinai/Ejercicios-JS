const num1 = document.getElementById("numero1");
const num2 = document.getElementById("numero2");
const operacion = document.getElementById("operacion");
const boton = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function(){

    let valor1 = Number(num1.value);
    let valor2 = Number(num2.value);
    let op = operacion.value;

    let res;

    if(op === "+"){
        res = valor1 + valor2;
    }
    else if(op === "-"){
        res = valor1 - valor2;
    }
    else if(op === "*"){
        res = valor1 * valor2;
    }
    else if(op === "/"){
        res = valor1 / valor2;
    }

    resultado.textContent = "Resultado: " + res;

});