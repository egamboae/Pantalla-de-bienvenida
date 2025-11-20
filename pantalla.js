document.getElementById("btnIngresar").addEventListener("click", function() {
    let nombre = document.getElementById("nombre").value;
    let mensaje = document.getElementById("mensaje");

    mensaje.innerText = "Bienvenidos " + nombre;

    mensaje.classList.remove("oculto");
    mensaje.classList.add("animacion");
});
