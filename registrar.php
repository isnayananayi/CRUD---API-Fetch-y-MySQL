<?php

header("Content-Type: application/json; charset=utf-8");

ini_set("display_errors", "0");
ini_set("log_errors", "1");

require_once __DIR__ . '/Modelo/Productos.php';

// Acción recibida desde JavaScript.
$accion = $_POST["Accion"] ?? "";

$response = [
    "success" => false,
    "message" => "",
    "accion" => $accion,
    "errors" => []
];

try {

    $producto = new Producto();

    // Recibir los datos del formulario.
    $producto->id = $_POST["Id"] ?? "";
    $producto->codigo = trim($_POST["Codigo"] ?? "");
    $producto->producto = trim($_POST["Producto"] ?? "");
    $producto->precio = $_POST["Precio"] ?? "";
    $producto->cantidad = $_POST["Cantidad"] ?? "";

    // Centralizar las operaciones.
    switch ($accion) {

        case "Guardar":

        case "Modificar":

            $errors = $producto->validar($accion);

            if (!empty($errors)) {

                $response["message"] = "Revise los campos del formulario.";
                $response["errors"] = $errors;

                http_response_code(422);
                break;
            }

            if ($accion === "Guardar") {

                $resultado = $producto->guardar();

                $response["message"] = $resultado
                    ? "Producto registrado correctamente."
                    : "Producto no creado.";

            } else {

                $resultado = $producto->editar();

                $response["message"] = $resultado
                    ? "Producto actualizado correctamente."
                    : "No se pudo actualizar el producto.";
            }

            $response["success"] = $resultado;

            if (!$resultado) {
                http_response_code(500);
            }

            break;

        case "Buscar":

            $termino = trim($_POST["Buscar"] ?? "");
            $datos = $producto->buscar($termino);

            $response["success"] = true;

            $response["message"] = empty($datos)
                ? "No se encontraron productos."
                : "Búsqueda realizada correctamente.";

            $response["data"] = $datos;

            break;

        case "Listar":

            $response["success"] = true;
            $response["message"] = "Productos obtenidos correctamente.";
            $response["data"] = $producto->listar();

            break;

        case "Obtener":

            $datos = $producto->obtenerPorId($producto->id);

            if ($datos) {

                $response["success"] = true;
                $response["message"] = "Producto encontrado.";
                $response["data"] = $datos;

            } else {

                $response["message"] = "Producto no encontrado.";
                http_response_code(404);
            }

            break;

        default:

            $response["message"] = "Acción no válida.";
            http_response_code(400);

            break;
    }

} catch (Throwable $e) {

    error_log($e->getMessage());

    http_response_code(500);

    $response["success"] = false;
    $response["message"] = "Ocurrió un error en el servidor.";
    $response["errors"] = [
        "Servidor" => "No fue posible completar la operación."
    ];
}

// Enviar una única respuesta JSON.
echo json_encode($response, JSON_UNESCAPED_UNICODE);

exit;