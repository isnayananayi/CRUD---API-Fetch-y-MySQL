<?php

class DB
{
    private $conexion;

    public function __construct()
    {
        $host = "localhost";
        $database = "productosdb";
        $usuario = "root";
        $password = "";

        $this->conexion = new PDO(
            "mysql:host=$host;dbname=$database;charset=utf8mb4",
            $usuario,
            $password
        );

        $this->conexion->setAttribute(
            PDO::ATTR_ERRMODE,
            PDO::ERRMODE_EXCEPTION
        );

        $this->conexion->setAttribute(
            PDO::ATTR_DEFAULT_FETCH_MODE,
            PDO::FETCH_ASSOC
        );

        $this->conexion->setAttribute(
            PDO::ATTR_EMULATE_PREPARES,
            false
        );
    }

    // Método para insertar registros de forma segura.
    public function insertSeguro($sql, $parametros)
    {
        $stmt = $this->conexion->prepare($sql);
        return $stmt->execute($parametros);
    }

    // Método para actualizar registros de forma segura.
    public function updateSeguro($sql, $parametros)
    {
        $stmt = $this->conexion->prepare($sql);
        return $stmt->execute($parametros);
    }

    // Método para realizar consultas.
    public function query($sql, $parametros = [])
    {
        $stmt = $this->conexion->prepare($sql);
        $stmt->execute($parametros);

        return $stmt->fetchAll();
    }
}