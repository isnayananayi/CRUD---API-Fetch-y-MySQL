<?php

require_once __DIR__ . '/conexion.php';

class Producto
{
    private $db;

    public $id;
    public $codigo;
    public $producto;
    public $precio;
    public $cantidad;

    public function __construct()
    {
        $this->db = new DB();
    }

    // Validación de los campos del formulario.
    public function validar($accion)
    {
        $errors = [];

        if (trim($this->codigo) === "") {
            $errors["Codigo"] = "El código es obligatorio.";
        } elseif (strlen($this->codigo) > 20) {
            $errors["Codigo"] = "El código supera los 20 caracteres.";
        }

        if (trim($this->producto) === "") {
            $errors["Producto"] = "El nombre es obligatorio.";
        } elseif (strlen($this->producto) > 100) {
            $errors["Producto"] = "El nombre supera los 100 caracteres.";
        }

        if (!is_numeric($this->precio) ||
            $this->precio <= 0 ||
            $this->precio > 99999999.99 ||
            !preg_match('/^\d+(\.\d{1,2})?$/', (string)$this->precio)) {

            $errors["Precio"] = "Ingrese un precio válido con máximo dos decimales.";
        }

        // Al registrar se requiere al menos una unidad.
        // Al modificar se permite una cantidad de cero.
        $minimo = ($accion === "Guardar") ? 1 : 0;

        $cantidad = filter_var(
            $this->cantidad,
            FILTER_VALIDATE_INT
        );

        if ($cantidad === false ||
            $cantidad < $minimo ||
            $cantidad > 2147483647) {

            $errors["Cantidad"] =
                "La cantidad debe ser un entero válido mayor o igual a $minimo.";
        }

        if ($accion === "Modificar") {

            if (filter_var(
                $this->id,
                FILTER_VALIDATE_INT,
                ["options" => ["min_range" => 1]]
            ) === false) {

                $errors["Id"] = "El identificador no es válido.";
            } elseif (!$this->obtenerPorId($this->id)) {
                $errors["Id"] = "El producto no existe.";
            }
        }

        return $errors;
    }

    // Guardar un nuevo producto.
    public function guardar()
    {
        $sql = "INSERT INTO productos
                (codigo, producto, precio, cantidad)
                VALUES
                (:codigo, :producto, :precio, :cantidad)";

        $parametros = [
            ":codigo" => $this->codigo,
            ":producto" => $this->producto,
            ":precio" => $this->precio,
            ":cantidad" => $this->cantidad
        ];

        return $this->db->insertSeguro($sql, $parametros);
    }

    // Modificar un producto existente.
    public function editar()
    {
        $sql = "UPDATE productos SET
                codigo = :codigo,
                producto = :producto,
                precio = :precio,
                cantidad = :cantidad
                WHERE id = :id";

        $parametros = [
            ":codigo" => $this->codigo,
            ":producto" => $this->producto,
            ":precio" => $this->precio,
            ":cantidad" => $this->cantidad,
            ":id" => $this->id
        ];

        return $this->db->updateSeguro($sql, $parametros);
    }

    // Buscar productos por código o nombre.
    public function buscar($termino)
    {
        $sql = "SELECT * FROM productos
                WHERE codigo LIKE :codigo
                OR producto LIKE :producto
                ORDER BY id DESC";

        return $this->db->query($sql, [
            ":codigo" => "%" . $termino . "%",
            ":producto" => "%" . $termino . "%"
        ]);
    }

    // Obtener todos los productos.
    public function listar()
    {
        $sql = "SELECT * FROM productos ORDER BY id DESC";

        return $this->db->query($sql);
    }

    // Obtener un producto mediante su identificador.
    public function obtenerPorId($id)
    {
        $sql = "SELECT * FROM productos WHERE id = :id";

        $resultado = $this->db->query($sql, [
            ":id" => $id
        ]);

        return $resultado[0] ?? null;
    }
}