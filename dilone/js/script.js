// Validación del formulario de registro
function validarFormulario() {
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let clave = document.getElementById("clave").value;

    if (nombre === "" || correo === "" || clave === "") {
        alert("Todos los campos son obligatorios.");
        return false;
    }

    alert("¡Registro completado con éxito!");
    return true;
}

// Canvas - dibujar rectángulo
const canvas = document.getElementById("miCanvas");

if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#003366";
    ctx.fillRect(50, 50, 200, 100);
}