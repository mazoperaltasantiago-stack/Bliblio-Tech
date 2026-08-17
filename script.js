/* ==========================================
   BIBLIOTECA DIGITAL
   JAVASCRIPT
========================================== */


/* ==========================================
   REGISTRO DE USUARIOS
========================================== */

const registroForm =
    document.getElementById("registroForm");


if (registroForm) {

    registroForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const nombre =
                document.getElementById(
                    "registroNombre"
                ).value.trim();


            const correo =
                document.getElementById(
                    "registroCorreo"
                ).value.trim();


            const password =
                document.getElementById(
                    "registroPassword"
                ).value;


            const rol =
                document.getElementById(
                    "registroRol"
                ).value;


            /* =========================
               VALIDAR CAMPOS
            ========================= */

            if (
                nombre === "" ||
                correo === "" ||
                password === "" ||
                rol === ""
            ) {

                alert(
                    "⚠️ Completa todos los campos."
                );

                return;
            }


            /* =========================
               OBTENER USUARIOS
            ========================= */

            let usuarios =
                JSON.parse(
                    localStorage.getItem(
                        "usuariosBiblioteca"
                    )
                ) || [];


            /* =========================
               COMPROBAR CORREO
            ========================= */

            const correoExiste =
                usuarios.some(
                    function(usuario) {

                        return usuario.correo
                            .toLowerCase() ===
                            correo.toLowerCase();

                    }
                );


            if (correoExiste) {

                alert(
                    "❌ Este correo ya está registrado."
                );

                return;

            }


            /* =========================
               CREAR USUARIO
            ========================= */

            const nuevoUsuario = {

                nombre: nombre,

                correo: correo,

                password: password,

                rol: rol

            };


            /* =========================
               AGREGAR USUARIO
            ========================= */

            usuarios.push(
                nuevoUsuario
            );


            /* =========================
               GUARDAR TODOS LOS USUARIOS
            ========================= */

            localStorage.setItem(
                "usuariosBiblioteca",
                JSON.stringify(usuarios)
            );


            alert(
                "✅ Cuenta creada correctamente."
            );


            /* =========================
               IR AL LOGIN
            ========================= */

            window.location.href =
                "login.html";

        }
    );

}




/* ==========================================
   LOGIN
========================================== */

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const correo =
                document.getElementById(
                    "loginCorreo"
                ).value.trim();


            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            /* =========================
               OBTENER USUARIOS
            ========================= */

            const usuarios =
                JSON.parse(
                    localStorage.getItem(
                        "usuariosBiblioteca"
                    )
                ) || [];


            /* =========================
               BUSCAR USUARIO
            ========================= */

            const usuarioEncontrado =
                usuarios.find(
                    function(usuario) {

                        return (
                            usuario.correo
                                .toLowerCase() ===
                            correo.toLowerCase()
                        )
                        &&
                        usuario.password ===
                        password;

                    }
                );


            /* =========================
               COMPROBAR LOGIN
            ========================= */

            if (!usuarioEncontrado) {

                alert(
                    "❌ Correo o contraseña incorrectos."
                );

                return;

            }


            /* =========================
               GUARDAR USUARIO ACTIVO
            ========================= */

            localStorage.setItem(
                "usuarioBiblioteca",
                JSON.stringify(
                    usuarioEncontrado
                )
            );


            localStorage.setItem(
                "sesionActiva",
                "true"
            );


            alert(
                "✅ Bienvenido " +
                usuarioEncontrado.nombre
            );


            /* =========================
               IR AL DASHBOARD
            ========================= */

            window.location.href =
                "dashboard.html";

        }
    );

}


/* ==========================================
   PROTEGER DASHBOARD
========================================== */

if (
    window.location.pathname.includes(
        "dashboard.html"
    )
) {

    const sesion =
        localStorage.getItem(
            "sesionActiva"
        );


    if (sesion !== "true") {

        alert(
            "⚠️ Primero debes iniciar sesión."
        );

        window.location.href =
            "login.html";

    }

}


/* ==========================================
   CARGAR INFORMACIÓN DEL USUARIO
========================================== */

if (
    window.location.pathname.includes(
        "dashboard.html"
    )
) {


    const usuarioGuardado =
        localStorage.getItem(
            "usuarioBiblioteca"
        );


    if (usuarioGuardado) {


        const usuario =
            JSON.parse(usuarioGuardado);


        const nombreUsuario =
            document.getElementById(
                "nombreUsuario"
            );


        const nombreDashboard =
            document.getElementById(
                "nombreDashboard"
            );


        const rolUsuario =
            document.getElementById(
                "rolUsuario"
            );


        if (nombreUsuario) {

            nombreUsuario.textContent =
                usuario.nombre;

        }


        if (nombreDashboard) {

            nombreDashboard.textContent =
                usuario.nombre;

        }


        if (rolUsuario) {

            if (
                usuario.rol ===
                "bibliotecario"
            ) {

                rolUsuario.textContent =
                    "Bibliotecario 📚";

            } else {

                rolUsuario.textContent =
                    "Estudiante 👨‍🎓";

            }

        }


        /*
            Si es bibliotecario,
            mostramos el panel administrativo.
        */

        if (
            usuario.rol ===
            "bibliotecario"
        ) {

            const panel =
                document.getElementById(
                    "panelBibliotecario"
                );


            if (panel) {

                panel.style.display =
                    "block";

            }

        }

    }

}


/* ==========================================
   CERRAR SESIÓN
========================================== */

function cerrarSesion() {

    localStorage.removeItem(
        "sesionActiva"
    );


    alert(
        "👋 Has cerrado sesión."
    );


    window.location.href =
        "index.html";

}


/* ==========================================
   CAMBIAR TEMA
========================================== */

function cambiarTema() {

    document.body.classList.toggle(
        "dark"
    );

}


/* ==========================================
   BUSCAR LIBROS
========================================== */

function buscarLibro() {

    const buscador =
        document.getElementById(
            "buscador"
        );


    if (!buscador) return;


    const texto =
        buscador.value
        .toLowerCase()
        .trim();


    const libros =
        document.querySelectorAll(
            ".book-card"
        );


    libros.forEach(function(libro) {


        const contenido =
            libro.textContent
            .toLowerCase();


        if (
            contenido.includes(texto)
        ) {

            libro.style.display =
                "block";

        } else {

            libro.style.display =
                "none";

        }

    });

}


/* ==========================================
   FILTRAR CATEGORÍAS
========================================== */

function filtrarCategoria(
    categoria
) {


    const libros =
        document.querySelectorAll(
            ".book-card"
        );


    libros.forEach(function(libro) {


        const categoriaLibro =
            libro.dataset.categoria;


        if (
            categoriaLibro ===
            categoria
        ) {

            libro.style.display =
                "block";

        } else {

            libro.style.display =
                "none";

        }

    });


    document
        .getElementById("libros")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ==========================================
   VER LIBRO
========================================== */

function verLibro(
    nombreLibro
) {

    alert(
        "📖 Has seleccionado:\n\n" +
        nombreLibro +
        "\n\n" +
        "Próximamente podrás solicitar este libro."
    );

}


/* ==========================================
   BOTONES DEL DASHBOARD
========================================== */

function mostrarMensaje(
    opcion
) {


    if (opcion === "libros") {

        window.location.href = 
            "libros.html";   

    }


    if (opcion === "prestamosAdmin") {

        window.location.href = 
            "./prestamos.html";

    }


    if (opcion === "buscar") {

        alert(
            "🔎 Aquí podrás buscar libros."
        );

    }


    if (opcion === "perfil") {

        const usuario =
            JSON.parse(
                localStorage.getItem(
                    "usuarioBiblioteca"
                )
            );


        if (usuario) {

            alert(
                "👤 MI PERFIL\n\n" +
                "Nombre: " +
                usuario.nombre +
                "\n" +
                "Correo: " +
                usuario.correo +
                "\n" +
                "Rol: " +
                usuario.rol
            );

        }

    }


    if (opcion === "agregar") {

        window.location.href =
           "agregar-libros.html";
        

    }


    if (opcion === "usuarios") {

        alert(
            "👥 Aquí podrás gestionar los usuarios."
        );

    }


    if (opcion === "prestamosAdmin") {

        window.location.href = "prestamos html";

    }


    if (opcion === "reportes") {

        alert(
            "📊 Aquí estarán los reportes de la biblioteca."
        );

    }

}

/* ==========================
   GUARDAR LIBROS
========================== */

const libroForm =
    document.getElementById("libroForm");

if (libroForm) {

    libroForm.addEventListener(
        "submit",
        function(e) {

            e.preventDefault();

            const titulo =
                document.getElementById("titulo").value;

            const autor =
                document.getElementById("autor").value;

            const categoria =
                document.getElementById("categoria").value;

            const cantidad =
                document.getElementById("cantidad").value;

            let libros =
                JSON.parse(
                    localStorage.getItem("libros")
                ) || [];

            const nuevoLibro = {

                titulo,
                autor,
                categoria,
                cantidad

            };

            libros.push(nuevoLibro);

            localStorage.setItem(
                "libros",
                JSON.stringify(libros)
            );

            alert("✅ Libro agregado");

            libroForm.reset();

        }
    );
}


/* ==========================
   MOSTRAR LIBROS
========================== */

function cargarLibros() {

    const contenedor =
        document.getElementById("contenedorLibros");

    const mensaje =
        document.getElementById("sinLibros");


    if (!contenedor) return;


    let libros =
        JSON.parse(
            localStorage.getItem("libros")
        ) || [];


    contenedor.innerHTML = "";


    if (libros.length === 0) {

        mensaje.style.display = "block";

        return;

    }


    mensaje.style.display = "none";


    libros.forEach(function(libro, indice) {

        const tarjeta =
            document.createElement("div");

        tarjeta.className =
            "book-card";


        tarjeta.innerHTML = `

            <div class="book-cover fantasia">
                📚
            </div>

            <div class="book-info">

                <span>
                    ${libro.categoria}
                </span>

                <h3>
                    ${libro.titulo}
                </h3>

                <p>
                    Autor: ${libro.autor}
                </p>

                <p>
                    📦 Disponibles:
                    <strong>
                        ${libro.cantidad}
                    </strong>
                </p>

                ${
                    Number(libro.cantidad) > 0

                    ?

                    `
                    <button
                        class="btn-prestar"
                        onclick="solicitarPrestamo(${indice})"
                    >
                        📖 Solicitar préstamo
                    </button>
                    `

                    :

                    `
                    <button
                        class="btn-no-disponible"
                        disabled
                    >
                        ❌ No disponible
                    </button>
                    `
                }

            </div>

        `;


        contenedor.appendChild(tarjeta);

    });

}

cargarLibros();

function solicitarPrestamo(indice) {

    const usuarioGuardado =
        localStorage.getItem(
            "usuarioBiblioteca"
        );


    const sesion =
        localStorage.getItem(
            "sesionActiva"
        );


    // Comprobar sesión

    if (sesion !== "true" || !usuarioGuardado) {

        alert(
            "⚠️ Debes iniciar sesión para solicitar un préstamo."
        );

        window.location.href =
            "login.html";

        return;

    }


    const usuario =
        JSON.parse(usuarioGuardado);


    // Obtener libros

    let libros =
        JSON.parse(
            localStorage.getItem("libros")
        ) || [];


    const libro =
        libros[indice];


    if (!libro) {

        alert(
            "❌ No se encontró el libro."
        );

        return;

    }


    // Comprobar disponibilidad

    if (Number(libro.cantidad) <= 0) {

        alert(
            "❌ Este libro no está disponible."
        );

        return;

    }


    // Confirmación

    const confirmar =
        confirm(
            "¿Quieres solicitar el libro:\n\n" +
            libro.titulo +
            "?"
        );


    if (!confirmar) return;


    // Fecha actual

    const fecha =
        new Date();


    const fechaPrestamo =
        fecha.toLocaleDateString("es-CO");


    // Fecha de devolución
    // 7 días después

    const fechaDevolucion =
        new Date();


    fechaDevolucion.setDate(
        fechaDevolucion.getDate() + 7
    );


    const fechaDevolucionTexto =
        fechaDevolucion.toLocaleDateString(
            "es-CO"
        );


    // Obtener préstamos existentes

    let prestamos =
        JSON.parse(
            localStorage.getItem("prestamos")
        ) || [];


    // Crear préstamo

    const nuevoPrestamo = {

        usuario:
            usuario.nombre,

        correo:
            usuario.correo,

        libro:
            libro.titulo,

        fechaPrestamo:
            fechaPrestamo,

        fechaDevolucion:
            fechaDevolucionTexto,

        estado:
            "Pendiente"

    };


    // Guardar préstamo

    prestamos.push(
        nuevoPrestamo
    );


    localStorage.setItem(
        "prestamos",
        JSON.stringify(prestamos)
    );


    // Restar un libro disponible

    libro.cantidad =
        Number(libro.cantidad) - 1;


    localStorage.setItem(
        "libros",
        JSON.stringify(libros)
    );


    alert(
        "✅ Préstamo solicitado correctamente.\n\n" +
        "Libro: " +
        libro.titulo +
        "\n" +
        "Fecha de devolución: " +
        fechaDevolucionTexto
    );


    // Actualizar catálogo

    cargarLibros();

}

function buscarCatalogo() {

    const input =
        document.getElementById(
            "buscarCatalogo"
        );


    if (!input) return;


    const texto =
        input.value
        .toLowerCase()
        .trim();


    const libros =
        document.querySelectorAll(
            "#contenedorLibros .book-card"
        );


    libros.forEach(function(libro) {

        const contenido =
            libro.textContent
            .toLowerCase();


        if (
            contenido.includes(texto)
        ) {

            libro.style.display =
                "block";

        } else {

            libro.style.display =
                "none";

        }

    });

}

/* ==========================================
   GESTIONAR PRÉSTAMOS
========================================== */

function cargarPrestamos() {

    const tabla =
        document.getElementById("tablaPrestamos");

    const mensaje =
        document.getElementById("sinPrestamos");


    if (!tabla) return;


    let prestamos =
        JSON.parse(
            localStorage.getItem("prestamos")
        ) || [];


    tabla.innerHTML = "";


    if (prestamos.length === 0) {

        mensaje.style.display = "block";

        return;

    }


    mensaje.style.display = "none";


    prestamos.forEach(function(prestamo, indice) {

        const fila =
            document.createElement("tr");


        fila.innerHTML = `

            <td>
                ${prestamo.usuario}
            </td>

            <td>
                📚 ${prestamo.libro}
            </td>

            <td>
                ${prestamo.fechaPrestamo}
            </td>

            <td>
                ${prestamo.fechaDevolucion}
            </td>

            <td>

                <span class="estado ${prestamo.estado}">
                    ${prestamo.estado}
                </span>

            </td>

            <td>

                ${
                    prestamo.estado === "Pendiente"

                    ?

                    `
                    <button
                        class="btn-devolver"
                        onclick="devolverLibro(${indice})"
                    >
                        ✅ Devolver
                    </button>

                    <button
                        class="btn-cancelar"
                        onclick="cancelarPrestamo(${indice})"
                    >
                        ❌ Cancelar
                    </button>
                    `

                    :

                    `
                    <span>
                        ✔️ Finalizado
                    </span>
                    `
                }

            </td>

        `;


        tabla.appendChild(fila);

    });

}

cargarPrestamos();

function devolverLibro(indice) {

    let prestamos =
        JSON.parse(
            localStorage.getItem("prestamos")
        ) || [];


    let libros =
        JSON.parse(
            localStorage.getItem("libros")
        ) || [];


    const prestamo =
        prestamos[indice];


    if (!prestamo) return;


    const confirmar =
        confirm(
            "¿Confirmas que el libro fue devuelto?"
        );


    if (!confirmar) return;


    // Cambiar estado

    prestamo.estado =
        "Devuelto";


    // Buscar el libro

    const libro =
        libros.find(function(libro) {

            return libro.titulo ===
                prestamo.libro;

        });


    // Aumentar disponibilidad

    if (libro) {

        libro.cantidad =
            Number(libro.cantidad) + 1;

    }


    // Guardar cambios

    localStorage.setItem(
        "prestamos",
        JSON.stringify(prestamos)
    );


    localStorage.setItem(
        "libros",
        JSON.stringify(libros)
    );


    alert(
        "✅ Libro devuelto correctamente."
    );


    cargarPrestamos();

}

function buscarPrestamo() {

    const texto =
        document
            .getElementById("buscarPrestamo")
            .value
            .toLowerCase();


    const filas =
        document.querySelectorAll(
            "#tablaPrestamos tr"
        );


    filas.forEach(function(fila) {

        const contenido =
            fila.textContent.toLowerCase();


        if (
            contenido.includes(texto)
        ) {

            fila.style.display = "";

        } else {

            fila.style.display = "none";

        }

    });

}

