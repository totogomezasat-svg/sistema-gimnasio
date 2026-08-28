/*=========================================
        INICIALIZACIÓN
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    iniciarBuscador();

    iniciarFiltros();

    iniciarBotones();

});

/*=========================================
        BUSCADOR
=========================================*/

function iniciarBuscador(){

    const buscador = document.querySelector(".search-box input");

    if(!buscador) return;

    buscador.addEventListener("keyup", filtrarProfesores);

}

function filtrarProfesores(){

    const texto = document
        .querySelector(".search-box input")
        .value
        .toLowerCase();

    const tarjetas = document.querySelectorAll(".teacher-card");

    tarjetas.forEach(card =>{

        const contenido = card.innerText.toLowerCase();

        if(contenido.includes(texto)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

}

/*=========================================
        FILTROS
=========================================*/

function iniciarFiltros(){

    const filtros = document.querySelectorAll(".filters select");

    filtros.forEach(select=>{

        select.addEventListener("change", aplicarFiltros);

    });

}

function aplicarFiltros(){

    console.log("Filtros aplicados.");

}

/*=========================================
        BOTONES
=========================================*/

function iniciarBotones(){

    const nuevo = document.querySelector(".nuevo");

    const flotante = document.querySelector(".floating-button");

    if(nuevo){

        nuevo.addEventListener("click", ()=>{

            window.location.href="altaProfesor.html";

        });

    }

    if(flotante){

        flotante.addEventListener("click", ()=>{

            window.location.href="altaProfesor.html";

        });

    }

    iniciarBotonesVer();

    iniciarBotonesEditar();

    iniciarBotonesEliminar();

}

/*=========================================
        VER PERFIL
=========================================*/

function iniciarBotonesVer(){

    const botones=document.querySelectorAll(".view");

    botones.forEach(boton=>{

        boton.addEventListener("click", ()=>{

            abrirPerfil();

        });

    });

}

/*=========================================
        EDITAR
=========================================*/

function iniciarBotonesEditar(){

    const botones=document.querySelectorAll(".edit");

    botones.forEach(boton=>{

        boton.addEventListener("click", ()=>{

            window.location.href="editarProfesor.html";

        });

    });

}

/*=========================================
        MODAL ELIMINAR
=========================================*/

const deleteModal = document.getElementById("deleteModal");

let profesorSeleccionado = null;

function iniciarBotonesEliminar() {

    const botones = document.querySelectorAll(".delete");

    botones.forEach((boton) => {

        boton.addEventListener("click", (e) => {

            profesorSeleccionado = e.target.closest(".teacher-card");

            abrirModalEliminar();

        });

    });

}

function abrirModalEliminar() {

    if (deleteModal) {

        deleteModal.style.display = "flex";

    }

}

function cerrarModalEliminar() {

    if (deleteModal) {

        deleteModal.style.display = "none";

    }

}

/*=========================================
        CONFIRMAR ELIMINACIÓN
=========================================*/

const botonCancelar = document.querySelector(".cancel");

const botonConfirmar = document.querySelector(".confirm");

if (botonCancelar) {

    botonCancelar.addEventListener("click", cerrarModalEliminar);

}

if (botonConfirmar) {

    botonConfirmar.addEventListener("click", () => {

        if (profesorSeleccionado) {

            profesorSeleccionado.remove();

            mostrarToast("Profesor eliminado correctamente.");

        }

        cerrarModalEliminar();

    });

}

/*=========================================
        MODAL PERFIL
=========================================*/

const viewModal = document.getElementById("viewModal");

function abrirPerfil() {

    if (viewModal) {

        viewModal.style.display = "flex";

    }

}

function cerrarPerfil() {

    if (viewModal) {

        viewModal.style.display = "none";

    }

}

const cerrarPerfilBtn = document.querySelector(".close-profile");

if (cerrarPerfilBtn) {

    cerrarPerfilBtn.addEventListener("click", cerrarPerfil);

}

/*=========================================
        CERRAR MODAL HACIENDO CLICK AFUERA
=========================================*/

window.addEventListener("click", (e) => {

    if (e.target === deleteModal) {

        cerrarModalEliminar();

    }

    if (e.target === viewModal) {

        cerrarPerfil();

    }

});

/*=========================================
        CERRAR CON ESC
=========================================*/

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        cerrarModalEliminar();

        cerrarPerfil();

    }

}); 

/*=========================================
        TOAST
=========================================*/

function mostrarToast(mensaje) {

    const toast = document.createElement("div");

    toast.classList.add("toast");

    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span>${mensaje}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);

}

/*=========================================
        ACTUALIZAR CONTADOR
=========================================*/

function actualizarCantidadProfesores() {

    const tarjetas = document.querySelectorAll(".teacher-card");

    let visibles = 0;

    tarjetas.forEach(card => {

        if (card.style.display !== "none") {

            visibles++;

        }

    });

    const contador = document.querySelector(".resume-card h2");

    if (contador) {

        contador.textContent = visibles;

    }

}

/*=========================================
        BUSCADOR MEJORADO
=========================================*/

const buscador = document.querySelector(".search-box input");

if (buscador) {

    buscador.addEventListener("keyup", () => {

        actualizarCantidadProfesores();

        verificarResultados();

    });

}

/*=========================================
        MENSAJE SIN RESULTADOS
=========================================*/

function verificarResultados() {

    const tarjetas = document.querySelectorAll(".teacher-card");

    let visibles = 0;

    tarjetas.forEach(card => {

        if (card.style.display !== "none") {

            visibles++;

        }

    });

    let mensaje = document.querySelector(".sin-resultados");

    if (visibles === 0) {

        if (!mensaje) {

            mensaje = document.createElement("div");

            mensaje.className = "sin-resultados";

            mensaje.innerHTML = `
                <i class="fa-solid fa-user-slash"></i>
                <h2>No se encontraron profesores</h2>
                <p>Intente con otra búsqueda.</p>
            `;

            document.querySelector(".teachers").after(mensaje);

        }

    } else {

        if (mensaje) {

            mensaje.remove();

        }

    }

}

/*=========================================
        ANIMACIÓN AL ELIMINAR
=========================================*/

function eliminarProfesor(card) {

    card.style.transition = ".35s";

    card.style.opacity = "0";

    card.style.transform = "scale(.8)";

    setTimeout(() => {

        card.remove();

        actualizarCantidadProfesores();

    }, 350);

}

/*=========================================
        REEMPLAZAR EL REMOVE()
=========================================*/

if (botonConfirmar) {

    botonConfirmar.addEventListener("click", () => {

        if (profesorSeleccionado) {

            eliminarProfesor(profesorSeleccionado);

            mostrarToast("Profesor eliminado correctamente.");

        }

        cerrarModalEliminar();

    });

}

/*=========================================
        EFECTO HOVER
=========================================*/

document.querySelectorAll(".teacher-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.cursor = "pointer";

    });

});

/*=========================================
        FINAL
=========================================*/

console.log("Módulo Profesores cargado correctamente.");