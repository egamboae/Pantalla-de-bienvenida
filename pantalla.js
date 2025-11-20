document.getElementById("btnIngresar").addEventListener("click", function() {
    let nombre = document.getElementById("nombre").value;
    let password = document.getElementById("password").value;
    let mensaje = document.getElementById("mensaje");

    // Validar contraseña correcta (1 al 5)
    if (password >= 1 && password <= 5) {
        mensaje.innerText = "Bienvenido " + nombre;
    } else {
        mensaje.innerText = "Contraseña incorrecta";
    }

    mensaje.classList.remove("oculto");
    mensaje.classList.add("animacion");
});
