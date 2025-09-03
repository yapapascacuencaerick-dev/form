
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", function(e) {
        const usuario = document.getElementById("usuario").value.trim();
        const clave = document.getElementById("clave").value.trim();
        const error = document.getElementById("error");

        if (usuario === "" || clave === "") {
            error.textContent = "Por favor, complete todos los campos.";
            e.preventDefault();
            return;
        }

        if (usuario === "2025029252" && clave === "6086") {
            e.preventDefault();
            window.location.href = "registro.html";
        } else {
            error.textContent = "Código o clave incorrectos.";
            e.preventDefault();
        }
    });
});