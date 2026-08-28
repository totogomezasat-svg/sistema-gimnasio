// ================================
// ELEMENTOS DEL DOM
// ================================

const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const loginButton = document.getElementById("loginButton");
const buttonText = document.getElementById("buttonText");
const spinner = document.getElementById("spinner");

const message = document.getElementById("message");

// ================================
// MOSTRAR / OCULTAR CONTRASEÑA
// ================================

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

// ================================
// VALIDAR EMAIL
// ================================

function validarEmail(email) {

    const expresion =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expresion.test(email);

}

// ================================
// MOSTRAR MENSAJE
// ================================

function mostrarMensaje(texto, color = "#ff6b6b") {

    message.innerText = texto;
    message.style.color = color;

}

// ================================
// ACTIVAR CARGA
// ================================

function iniciarCarga() {

    loginButton.disabled = true;

    buttonText.style.display = "none";

    spinner.style.display = "block";

}

// ================================
// DESACTIVAR CARGA
// ================================

function finalizarCarga() {

    loginButton.disabled = false;

    spinner.style.display = "none";

    buttonText.style.display = "inline";

}

// ================================
// LOGIN
// ================================

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    mostrarMensaje("");

    const correo = email.value.trim();
    const clave = password.value.trim();

    // ----------------------------

    if (correo === "") {

        mostrarMensaje("Debe ingresar un correo.");

        return;

    }

    if (!validarEmail(correo)) {

        mostrarMensaje("Correo electrónico inválido.");

        return;

    }

    if (clave === "") {

        mostrarMensaje("Debe ingresar una contraseña.");

        return;

    }

    if (clave.length < 6) {

        mostrarMensaje("La contraseña debe tener al menos 6 caracteres.");

        return;

    }

    // ----------------------------

    iniciarCarga();

    // Simulación de espera

    await new Promise(resolve => setTimeout(resolve, 1800));

    // =============================
    // USUARIO DE PRUEBA
    // =============================

    if (
        correo === "admin@gmail.com" &&
        clave === "123456"
    ) {

        localStorage.setItem("usuario", "Administrador");

        mostrarMensaje("Inicio de sesión correcto.", "#2ecc71");

        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 1000);

    } else {

        mostrarMensaje("Correo o contraseña incorrectos.");

    }

    finalizarCarga();

});


// =======================================================
// CUANDO TENGAS EL BACKEND EN SPRING BOOT
// REEMPLAZÁ EL BLOQUE ANTERIOR POR ESTE
// =======================================================

/*

iniciarCarga();

try {

    const respuesta = await fetch("http://localhost:8080/auth/login", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            email: correo,

            password: clave

        })

    });

    const datos = await respuesta.json();

    if (respuesta.ok) {

        localStorage.setItem("token", datos.token);

        localStorage.setItem("usuario", datos.nombre);

        mostrarMensaje("Bienvenido " + datos.nombre, "#2ecc71");

        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 1000);

    } else {

        mostrarMensaje(datos.message);

    }

} catch (error) {

    mostrarMensaje("No se pudo conectar con el servidor.");

}

finalizarCarga();

*/




// ==========================================
// SI YA ESTÁ LOGUEADO
// ==========================================

window.addEventListener("load", () => {

    const usuario = localStorage.getItem("usuario");

    if (usuario) {

        console.log("Usuario logueado:", usuario);

    }

});