+document.getElementById("btnIngresar").addEventListener("click", function () {
    const nombre = document.getElementById("nombre").value.trim();
    const password = document.getElementById("password").value.trim();
    const mensaje = document.getElementById("mensaje");

    if (password === "12345") {
        mensaje.innerText = "Bienvenido " + nombre;

        // Ocultar login y mostrar juego
        document.getElementById("login").classList.add("oculto");
        document.getElementById("gameContainer").classList.remove("oculto");

        iniciarJuego();
    } else {
        mensaje.innerText = "Contraseña incorrecta";
    }
});


// -------------------------
// JUEGO SNAKE COMPLETO
// -------------------------

function iniciarJuego() {
    const canvas = document.getElementById("snakeCanvas");
    const ctx = canvas.getContext("2d");

    const box = 20;
    let snake = [{ x: 9 * box, y: 10 * box }];
    let food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    let dir;

    document.addEventListener("keydown", direction);

    function direction(event) {
        if (event.key === "ArrowLeft" && dir !== "RIGHT") dir = "LEFT";
        if (event.key === "ArrowUp" && dir !== "DOWN") dir = "UP";
        if (event.key === "ArrowRight" && dir !== "LEFT") dir = "RIGHT";
        if (event.key === "ArrowDown" && dir !== "UP") dir = "DOWN";
    }

    function draw() {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, 400, 400);

        // Dibujar Snake
        for (let i = 0; i < snake.length; i++) {
            ctx.fillStyle = i === 0 ? "lime" : "green";
            ctx.fillRect(snake[i].x, snake[i].y, box, box);
        }

        // Dibujar comida
        ctx.fillStyle = "red";
        ctx.fillRect(food.x, food.y, box, box);

        // Posición de la cabeza
        let snakeX = snake[0].x;
        let snakeY = snake[0].y;

        if (dir === "LEFT") snakeX -= box;
        if (dir === "RIGHT") snakeX += box;
        if (dir === "UP") snakeY -= box;
        if (dir === "DOWN") snakeY += box;

        // Comer comida
        if (snakeX === food.x && snakeY === food.y) {
            food = {
                x: Math.floor(Math.random() * 20) * box,
                y: Math.floor(Math.random() * 20) * box
            };
        } else {
            snake.pop();
        }

        let newHead = { x: snakeX, y: snakeY };

        // Colisiones
        if (
            snakeX < 0 ||
            snakeY < 0 ||
            snakeX >= 400 ||
            snakeY >= 400 ||
            colision(newHead, snake)
        ) {
            clearInterval(game);
            alert("Game Over 😢");
        }

        snake.unshift(newHead);
    }

    function colision(head, array) {
        for (let i = 0; i < array.length; i++) {
            if (head.x === array[i].x && head.y === array[i].y) {
                return true;
            }
        }
        return false;
    }

    let game = setInterval(draw, 150);
}
