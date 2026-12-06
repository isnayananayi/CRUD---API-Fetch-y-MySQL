// Obtener los elementos del formulario.
const formulario = document.getElementById("formProducto");
const tabla = document.getElementById("tablaProductos");

const btnGuardar = document.getElementById("btnGuardar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnBuscar = document.getElementById("btnBuscar");
const btnListar = document.getElementById("btnListar");

const campoAccion = document.getElementById("Accion");
const campoCantidad = document.getElementById("Cantidad");


// Enviar solicitudes al servidor mediante Fetch API.
async function enviarPeticion(datos) {

    const respuesta = await fetch("registrar.php", {

        method: "POST",
        body: datos

    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {

        if (resultado.success === false) {
            return resultado;
        }

        throw new Error("Error HTTP: " + respuesta.status);
    }

    return resultado;
}


// Mostrar alertas de Bootstrap.
function mostrarAlerta(mensaje, tipo) {

    const alerta = document.getElementById("alerta");

    alerta.className = "alert alert-" + tipo;
    alerta.textContent = mensaje;
}


// Mostrar errores con SweetAlert2.
function mostrarErrores(resultado) {

    const errores = Object.values(resultado.errors || {});

    Swal.fire({

        icon: "error",
        title: "Error",
        text: errores.length > 0
            ? errores.join(" / ")
            : resultado.message,
        confirmButtonText: "Aceptar"

    });

    mostrarAlerta(resultado.message, "danger");
}


// Validación del formulario desde JavaScript.
function validarFormulario() {

    const codigo = document.getElementById("Codigo").value.trim();
    const producto = document.getElementById("Producto").value.trim();

    const precio = document.getElementById("Precio").value;
    const cantidad = campoCantidad.value;

    if (codigo === "" || producto === "" ||
        precio === "" || cantidad === "") {

        return "Todos los campos son obligatorios.";
    }

    if (Number(precio) <= 0) {

        return "El precio debe ser mayor que cero.";
    }

    const minimo = campoAccion.value === "Guardar" ? 1 : 0;

    if (!Number.isInteger(Number(cantidad)) ||
        Number(cantidad) < minimo) {

        return "La cantidad debe ser un entero mayor o igual a " + minimo;
    }

    if (!formulario.checkValidity()) {

        return "Revise los valores ingresados en el formulario.";
    }

    return "";
}


// Registrar o modificar un producto.
formulario.addEventListener("submit", async function (evento) {

    evento.preventDefault();

    const error = validarFormulario();

    if (error !== "") {

        Swal.fire({

            icon: "warning",
            title: "Campos incorrectos",
            text: error

        });

        mostrarAlerta(error, "warning");

        return;
    }

    const datos = new FormData(formulario);

    btnGuardar.disabled = true;

    try {

        const resultado = await enviarPeticion(datos);

        if (!resultado.success) {

            mostrarErrores(resultado);
            return;
        }

        // Switch requerido en JavaScript.
        switch (resultado.accion) {

            case "Guardar":

                Swal.fire({

                    icon: "success",
                    title: "Producto registrado",
                    text: resultado.message

                });

                break;

            case "Modificar":

                Swal.fire({

                    icon: "success",
                    title: "Producto actualizado",
                    text: resultado.message

                });

                break;

            default:

                Swal.fire({

                    icon: "info",
                    title: "Información",
                    text: resultado.message

                });

                break;
        }

        limpiarFormulario();

        mostrarAlerta(resultado.message, "success");

        await ListarProductos();

    } catch (error) {

        console.error(error);

        Swal.fire({

            icon: "error",
            title: "Error de comunicación",
            text: "No fue posible comunicarse con el servidor."

        });

        mostrarAlerta("Error de comunicación.", "danger");

    } finally {

        btnGuardar.disabled = false;
    }
});


// Mostrar los productos en la tabla.
function mostrarProductos(productos) {

    tabla.replaceChildren();

    if (productos.length === 0) {

        const fila = document.createElement("tr");
        const celda = document.createElement("td");

        celda.colSpan = 6;
        celda.className = "text-center text-muted";
        celda.textContent = "No hay productos para mostrar.";

        fila.appendChild(celda);
        tabla.appendChild(fila);

        return;
    }

    productos.forEach(function (producto) {

        const fila = document.createElement("tr");

        const valores = [

            producto.id,
            producto.codigo,
            producto.producto,
            "$" + Number(producto.precio).toFixed(2),
            producto.cantidad

        ];

        valores.forEach(function (valor) {

            const celda = document.createElement("td");

            celda.textContent = valor;

            fila.appendChild(celda);
        });

        // Crear botón de edición.
        const celdaAccion = document.createElement("td");

        const boton = document.createElement("button");

        boton.textContent = "Editar";
        boton.className = "btn btn-warning btn-sm";
        boton.type = "button";

        boton.addEventListener("click", function () {

            editarProducto(producto.id);

        });

        celdaAccion.appendChild(boton);
        fila.appendChild(celdaAccion);

        tabla.appendChild(fila);
    });
}


// Listar todos los productos.
async function ListarProductos() {

    const datos = new FormData();

    datos.append("Accion", "Listar");

    try {

        const resultado = await enviarPeticion(datos);

        if (resultado.success) {

            mostrarProductos(resultado.data);

        } else {

            mostrarErrores(resultado);
        }

    } catch (error) {

        console.error(error);

        Swal.fire({

            icon: "error",
            title: "Error",
            text: "No se pudieron cargar los productos."

        });
    }
}


// Buscar por código o nombre.
async function buscarProductos() {

    const termino = document.getElementById("txtBuscar").value.trim();

    const datos = new FormData();

    datos.append("Accion", "Buscar");
    datos.append("Buscar", termino);

    try {

        const resultado = await enviarPeticion(datos);

        if (resultado.success) {

            mostrarProductos(resultado.data);

            if (resultado.data.length === 0) {

                Swal.fire({

                    icon: "info",
                    title: "Sin resultados",
                    text: resultado.message

                });

                mostrarAlerta(resultado.message, "info");

            } else {

                mostrarAlerta(
                    resultado.data.length + " producto(s) encontrado(s).",
                    "success"
                );
            }

        } else {

            mostrarErrores(resultado);
        }

    } catch (error) {

        console.error(error);

        Swal.fire({

            icon: "error",
            title: "Error",
            text: "No se pudo realizar la búsqueda."

        });
    }
}


// Cargar los datos de un producto para editarlo.
async function editarProducto(id) {

    const datos = new FormData();

    datos.append("Accion", "Obtener");
    datos.append("Id", id);

    try {

        const resultado = await enviarPeticion(datos);

        if (!resultado.success) {

            mostrarErrores(resultado);
            return;
        }

        const producto = resultado.data;

        document.getElementById("Id").value = producto.id;
        document.getElementById("Codigo").value = producto.codigo;
        document.getElementById("Producto").value = producto.producto;
        document.getElementById("Precio").value = producto.precio;

        campoCantidad.value = producto.cantidad;

        // Cambiar el modo del formulario.
        campoAccion.value = "Modificar";

        // Se permite inventario agotado al editar.
        campoCantidad.min = "0";

        btnGuardar.textContent = "Actualizar";
        btnGuardar.className = "btn btn-success";

        btnLimpiar.textContent = "Cancelar";

        document.getElementById("tituloFormulario").textContent =
            "Modificar producto";

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    } catch (error) {

        console.error(error);

        Swal.fire({

            icon: "error",
            title: "Error",
            text: "No se pudieron obtener los datos del producto."

        });
    }
}


// Limpiar y restaurar el formulario.
function limpiarFormulario() {

    formulario.reset();

    document.getElementById("Id").value = "";

    campoAccion.value = "Guardar";

    campoCantidad.min = "1";

    btnGuardar.textContent = "Registrar";
    btnGuardar.className = "btn btn-primary";

    btnLimpiar.textContent = "Limpiar";

    document.getElementById("tituloFormulario").textContent =
        "Registrar producto";

    document.getElementById("alerta").classList.add("d-none");
}


// Eventos de los botones.
btnLimpiar.addEventListener("click", limpiarFormulario);

btnBuscar.addEventListener("click", buscarProductos);

btnListar.addEventListener("click", function () {

    document.getElementById("txtBuscar").value = "";

    document.getElementById("alerta").classList.add("d-none");

    ListarProductos();

});


// Permitir buscar presionando Enter.
document.getElementById("txtBuscar").addEventListener(
    "keydown",
    function (evento) {

        if (evento.key === "Enter") {

            evento.preventDefault();

            buscarProductos();
        }
    }
);


// Cargar los productos al abrir la página.
document.addEventListener("DOMContentLoaded", ListarProductos);