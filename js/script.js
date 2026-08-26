function enviarFormulario(event) {
    event.preventDefault();
    alert("Tu consulta fue enviada correctamente.");
    event.target.reset();
    return false;
}

function calificar(numero) {
    const estrellas = document.querySelectorAll(".rating button");
    estrellas.forEach((estrella, indice) => {
        estrella.classList.toggle("active", indice < numero);
    });
}
