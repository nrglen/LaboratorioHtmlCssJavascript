
document.getElementById("increment").addEventListener('click', function() {
    var contador = document.getElementById("counter");
    var valor = parseInt(contador.innerHTML); // obtener el número actual

    valor++; // incrementar
    contador.innerHTML = valor; // mostrarlo

    // cambiar de color cuando llegue o pase de 10
    if (valor >= 10) {
        contador.style.color = "red";
    } else {
        contador.style.color = "rgb(14, 176, 117)"; // color original
    }
});

document.getElementById("decrement").addEventListener('click', function() {
    var contador = document.getElementById("counter");
    var valor = parseInt(contador.innerHTML); // obtener el número actual

    valor--; // decrementar
    contador.innerHTML = valor; // mostrarlo

    // volver al color original si baja de 10
    if (valor >= 10) {
        contador.style.color = "red";
    } else {
        contador.style.color = "rgb(14, 176, 117)";
    }
});