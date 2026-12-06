# Laboratorio: CRUD - API Fetch y MySQL (Guardar, Editar, Buscar)

|  | |
|:---|:---|
| Estudiante | Isnayana Hernandez |
| Cédula | 8-1044-359 |
| Grupo | 1S3122 |
| Docente | Irina Fong |
| Fecha | 26-11-2026 |

---

## Tabla de contenido

1. [Descripción del proyecto y objetivo general](#1-descripción-del-proyecto-y-objetivo-general)
2. [Tecnologías utilizadas](#2-tecnologías-utilizadas)
3. [Estructura del proyecto](#3-estructura-del-proyecto)
4. [Paso a paso del desarrollo](#4-paso-a-paso-del-desarrollo)
5. [Evidencias de funcionamiento](#5-evidencias-de-funcionamiento)
6. [Dificultades técnicas y soluciones aplicadas](#6-dificultades-técnicas-y-soluciones-aplicadas)
7. [Pruebas de funcionamiento](#7-pruebas-de-funcionamiento)
8. [Conclusiones](#8-conclusiones)
9. [Referencias bibliográficas](#9-referencias-bibliográficas)

---

## 1. Descripción del proyecto y objetivo general

### Descripción

El laboratorio consiste en desarrollar un sistema web de inventario que permite registrar, editar, buscar y listar productos almacenados en MySQL. La aplicación emplea Fetch API para enviar solicitudes asíncronas desde JavaScript a un controlador PHP, que procesa las operaciones mediante programación orientada a objetos y devuelve respuestas en formato JSON. La interfaz utiliza Bootstrap y SweetAlert2 para presentar los formularios, los resultados y los mensajes de validación sin recargar la página completa.

### Objetivo general

Implementar una aplicación web dinámica bajo la arquitectura cliente-servidor, integrando Fetch API, PHP orientado a objetos y MySQL, mediante consultas preparadas, validaciones en el cliente y el servidor, y manejo de respuestas JSON para preservar la integridad de los datos.

---

## 2. Tecnologías utilizadas

| Tecnología | Función en el proyecto |
|---|---|
| PHP | Backend, clases y procesamiento de solicitudes |
| WampServer y Apache | Entorno local y servidor web |
| MySQL | Almacenamiento de productos |
| phpMyAdmin | Creación y administración de la base de datos |
| PDO | Conexión y ejecución de sentencias preparadas |
| HTML5 | Estructura del formulario y tabla |
| Bootstrap 5 | Diseño, botones, tablas y alertas |
| JavaScript | Eventos, validación y actualización dinámica |
| Fetch API | Solicitudes HTTP asíncronas |
| FormData | Envío de campos del formulario mediante POST |
| JSON | Formato de intercambio de respuestas |
| SweetAlert2 | Ventanas emergentes de éxito, advertencia y error |
| Visual Studio Code | Edición del código fuente |
| Chrome DevTools | Inspección de solicitudes HTTP y depuración |

---

## 3. Estructura del proyecto

```text
crud_json_fetch/
├── Modelo/
│   ├── conexion.php
│   └── Productos.php
├── index.html
├── registrar.php
├── script.js
├── evidencias/
└── README.md
```

Los cinco archivos de código corresponden a la estructura original. La carpeta `evidencias` y el README se incorporan para documentar el repositorio.

<img width="470" height="267" alt="image" src="https://github.com/user-attachments/assets/6ab4ef7c-eed9-42cd-a584-fd66b02f2518" />


*Figura 3.1. Organización de los archivos en Visual Studio Code.*

| Archivo | Responsabilidad |
|---|---|
| `Modelo/conexion.php` | Clase DB y acceso a MySQL mediante PDO |
| `Modelo/Productos.php` | Clase Producto, validaciones y operaciones de inventario |
| `registrar.php` | Controlador de acciones y respuestas JSON |
| `index.html` | Formulario, buscador, tabla e interfaz |
| `script.js` | Eventos, Fetch API, alertas y actualización de la tabla |

### Base de datos `productosdb` — tabla `productos`

| Columna | Tipo | Descripción |
|---|---|---|
| id | INT AUTO_INCREMENT PRIMARY KEY | Identificador del registro |
| codigo | VARCHAR(20) NOT NULL | Código comercial |
| producto | VARCHAR(100) NOT NULL | Nombre del producto |
| precio | DECIMAL(10,2) NOT NULL | Precio con dos decimales |
| cantidad | INT NOT NULL | Existencias disponibles |

---

## 4. Paso a paso del desarrollo

### Paso 1. Preparar el entorno

Se trabajó con WampServer, Apache y MySQL. Se creó la carpeta `C:\wamp64\www\crud_json_fetch` y se abrió en Visual Studio Code, organizando los archivos PHP del modelo dentro de `Modelo`.

### Paso 2. Crear la base de datos

Desde phpMyAdmin se creó la base de datos `productosdb` y se ejecutó la siguiente sentencia SQL en su pestaña SQL:

```sql
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL,
    producto VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    cantidad INT NOT NULL
);
```

<img width="975" height="476" alt="image" src="https://github.com/user-attachments/assets/2f2eb992-a466-4fc1-85eb-b3c78c073e37" />


*Figura 4.1. Creación de la tabla con los cinco campos solicitados.*

<img width="975" height="502" alt="image" src="https://github.com/user-attachments/assets/0d0ae2d7-9fba-43ab-8698-e8f8cc4f8b56" />


*Figura 4.2. Ejecución correcta de la sentencia de creación.*

### Paso 3. Implementar la clase DB

En `Modelo/conexion.php` se centralizó la conexión a la base de datos mediante PDO. El constructor configura la conexión y el manejo de excepciones; los métodos utilizan `prepare()` y `execute()` para separar los parámetros de las instrucciones SQL y reducir el riesgo de inyección SQL.

| Método | Responsabilidad |
|---|---|
| `__construct()` | Establecer la conexión PDO |
| `insertSeguro($sql, $parametros)` | Ejecutar una inserción preparada |
| `updateSeguro($sql, $parametros)` | Ejecutar una actualización preparada |
| `query($sql, $parametros = [])` | Consultar registros y devolverlos con `fetchAll()` |

### Paso 4. Desarrollar la clase Producto

En `Modelo/Productos.php` se definieron las propiedades `id`, `codigo`, `producto`, `precio` y `cantidad`. Los métodos delegan el acceso a la base de datos a la clase DB.

| Método | Responsabilidad |
|---|---|
| `validar($accion)` | Comprobar los datos y devolver los errores detectados |
| `guardar()` | Insertar un producto |
| `editar()` | Actualizar un producto mediante su identificador |
| `buscar($termino)` | Buscar coincidencias por código o nombre con LIKE |
| `listar()` | Recuperar todos los productos |
| `obtenerPorId($id)` | Recuperar el registro que se desea modificar |

### Paso 5. Desarrollar el controlador PHP

`registrar.php` recibe los campos mediante `$_POST` y utiliza `switch ($accion)` para centralizar las operaciones. Guardar y Modificar comparten la validación del modelo antes de ejecutar la operación correspondiente.

| Acción | Operación |
|---|---|
| Guardar | Validar e insertar |
| Modificar | Validar y actualizar |
| Buscar | Consultar coincidencias |
| Listar | Recuperar todos los registros |
| Obtener | Recuperar un producto por ID |
| default | Rechazar acciones desconocidas |

El controlador establece el encabezado `Content-Type: application/json; charset=utf-8` y devuelve una respuesta mediante `json_encode()`, con las propiedades `success`, `message`, `accion` y `errors`. Las consultas pueden incluir `data`.

### Paso 6. Diseñar la interfaz con Bootstrap

En `index.html` se construyó un formulario con los campos Código, Producto, Precio y Cantidad, junto con los botones Registrar y Limpiar. Los campos ocultos `Id` y `Accion` permiten reutilizar el formulario en modo edición. Se agregaron el buscador, la tabla de productos y un componente Alert de Bootstrap para mostrar mensajes dentro de la página.

### Paso 7. Implementar Fetch API y FormData

En `script.js` se intercepta el evento `submit` mediante `preventDefault()` y se recopilan los datos con `FormData`. La comunicación con el controlador se realiza mediante solicitudes POST:

```javascript
const respuesta = await fetch("registrar.php", {
    method: "POST",
    body: datos
});
const resultado = await respuesta.json();
```

Se comprueba el estado HTTP y se manejan los errores con `try/catch`. El navegador genera automáticamente el encabezado multipart/form-data y su delimitador.

### Paso 8. Implementar el switch en JavaScript y las alertas

El `switch (resultado.accion)` distingue las respuestas de Guardar y Modificar para presentar el mensaje correspondiente mediante SweetAlert2. La función `mostrarAlerta()` utiliza clases `alert-success`, `alert-danger`, `alert-warning` o `alert-info` de Bootstrap para mostrar mensajes dentro de la interfaz.

### Paso 9. Actualizar dinámicamente los registros

| Función JavaScript | Responsabilidad |
|---|---|
| `enviarPeticion()` | Enviar datos y procesar JSON |
| `validarFormulario()` | Comprobar entradas antes del envío |
| `mostrarProductos()` | Crear las filas de la tabla |
| `ListarProductos()` | Cargar o refrescar el listado |
| `buscarProductos()` | Consultar coincidencias |
| `editarProducto(id)` | Cargar datos y activar el modo modificación |
| `limpiarFormulario()` | Restaurar el modo registro |
| `mostrarAlerta()` / `mostrarErrores()` | Presentar mensajes al usuario |

La tabla se actualiza después de guardar o modificar, sin recargar el documento HTML. Los datos se insertan mediante `textContent` para evitar interpretarlos como código HTML.

### Paso 10. Aplicar las reglas del negocio

Se establecieron validaciones en HTML, JavaScript y PHP. Los campos son obligatorios, el precio debe ser positivo y la cantidad debe ser entera. Para registrar un producto se requiere al menos una unidad; para modificar uno existente se permite una cantidad de cero. Esto permite mantener productos agotados dentro del inventario.

### Paso 11. Ejecutar la aplicación

Con Apache y MySQL activos, se accedió desde el navegador a:

```text
http://localhost/crud_json_fetch/
```

Bootstrap y SweetAlert2 se cargan mediante CDN, por lo que se requiere conexión a Internet para cargar estos recursos en una instalación nueva.

---

## 5. Evidencias de funcionamiento

### 5.1 Registro de productos

Se ingresó el producto P001, Pantalla, con precio de $25.00 y cantidad de 10 unidades. La aplicación confirmó el registro mediante SweetAlert2 y mostró una alerta de Bootstrap junto con la fila incorporada.

<img width="975" height="486" alt="image" src="https://github.com/user-attachments/assets/f55f74b2-2730-4c29-b171-cec06ad44517" />


*Figura 5.1. Formulario con los datos del primer producto.*

<img width="975" height="474" alt="image" src="https://github.com/user-attachments/assets/919a7ef1-fee9-4bab-b3a9-86b2732a7b3d" />


*Figura 5.2. Ventana emergente de registro exitoso.*

<img width="975" height="284" alt="image" src="https://github.com/user-attachments/assets/f24f579c-c351-4f2b-b237-e892d8227952" />


*Figura 5.3. Alerta de Bootstrap y producto incorporado a la tabla.*


### 5.2 Listado y persistencia en MySQL

Se registraron cinco productos: Pantalla, Mouse, Teclado, Memoria USB y Audífonos. Se comprobó su almacenamiento desde la pestaña Examinar de phpMyAdmin.

<img width="975" height="381" alt="image" src="https://github.com/user-attachments/assets/d104a8ec-163d-417f-a0dd-615cc2e90619" />


*Figura 5.4. Listado de los cinco productos registrados.*

<img width="975" height="456" alt="image" src="https://github.com/user-attachments/assets/a2f7b54d-af86-4dca-8932-5bdaf3465bd5" />


*Figura 5.5. Registros almacenados en la tabla productos.*


### 5.3 Edición de productos

Se seleccionó el producto P003, Teclado. El formulario cargó sus datos y cambió al modo Modificar. Se actualizó a Teclado Mecánico, con precio de $45.00 y cantidad de 15 unidades.

<img width="975" height="358" alt="image" src="https://github.com/user-attachments/assets/208702a2-7e92-4e19-9187-a94fd9161156" />


*Figura 5.6. Formulario en modo modificación con los datos originales.*

<img width="975" height="347" alt="image" src="https://github.com/user-attachments/assets/2fd6fa89-d84d-4158-9f06-0601ff88cab3" />


*Figura 5.7. Nuevos datos antes de actualizar.*

<img width="975" height="440" alt="image" src="https://github.com/user-attachments/assets/04b8c3d7-f278-4c07-a821-bdd58745574b" />


*Figura 5.8. Confirmación de actualización exitosa.*


### 5.4 Búsqueda de productos

Se comprobó la búsqueda por código P002 y por nombre Pantalla. También se buscó Impresora antes de registrarla; la aplicación informó que no había resultados.

<img width="975" height="330" alt="image" src="https://github.com/user-attachments/assets/d7c577c1-535a-48b0-97d6-bb5671e05b05" />


*Figura 5.9. Ingreso del criterio de búsqueda.*

<img width="975" height="248" alt="image" src="https://github.com/user-attachments/assets/40c34df9-bdb7-495b-8832-3bbf6a5e716d" />


*Figura 5.10. Búsqueda por código P002: Mouse.*

<img width="975" height="228" alt="image" src="https://github.com/user-attachments/assets/c8b1bbe1-537a-4f77-9850-87fe3323500f" />


*Figura 5.11. Búsqueda por nombre: Pantalla.*

<img width="975" height="259" alt="image" src="https://github.com/user-attachments/assets/feb6640c-053d-45f8-adab-4e0dcc13bfe8" />


*Figura 5.12. Alerta informativa cuando no existen coincidencias.*


### 5.5 Validaciones y control de errores

Se probó el formulario vacío, un precio igual a cero y una cantidad que incumple el mínimo de registro. JavaScript rechazó las entradas y presentó mensajes de advertencia.

<img width="975" height="402" alt="image" src="https://github.com/user-attachments/assets/1bcb1787-9f81-47c1-a9ac-e7e408f3abcb" />


*Figura 5.13. Validación de campos obligatorios.*

<img width="975" height="389" alt="image" src="https://github.com/user-attachments/assets/cdb162c7-ba07-487f-94dd-f49158e2f35a" />


*Figura 5.14. Rechazo de un precio que no es mayor que cero.*

<img width="975" height="438" alt="image" src="https://github.com/user-attachments/assets/31af18b3-ed2c-465e-9744-115953b647b7" />


*Figura 5.15. Validación de la cantidad mínima al registrar.*


### 5.6 Modificación de un producto agotado

Se editó el producto P002, Mouse, para establecer su cantidad en cero. La actualización fue aceptada y el registro permaneció visible en la tabla, conforme a la regla de negocio.

<img width="975" height="448" alt="image" src="https://github.com/user-attachments/assets/5d2e446f-cadc-43c6-9909-beb7ae9fe0b3" />


*Figura 5.16. Formulario de edición con cantidad cero.*

<img width="975" height="437" alt="image" src="https://github.com/user-attachments/assets/3ec7a88e-dacd-4460-8fb7-9200a87ae078" />


*Figura 5.17. Confirmación de actualización del producto.*

<img width="975" height="352" alt="image" src="https://github.com/user-attachments/assets/df69e1be-1db6-4943-b2c0-12e3bb196fef" />


*Figura 5.18. Listado que conserva Mouse con cantidad cero.*


### 5.7 Verificación de Fetch API y respuestas JSON

Se abrió Chrome DevTools con F12 y se seleccionó Network → Fetch/XHR. Durante el registro de P006, Impresora, se observaron las solicitudes al controlador y su respuesta.

<img width="975" height="485" alt="image" src="https://github.com/user-attachments/assets/9fb29f2d-6e3e-4e5b-a18e-b75dc1891015" />

*Figura 5.19. Formulario y panel Network antes de enviar la solicitud.*

<img width="975" height="479" alt="image" src="https://github.com/user-attachments/assets/af0cb73f-c57b-47d8-a948-03a507fb0b60" />


*Figura 5.20. Registro exitoso y solicitudes Fetch visibles.*

<img width="975" height="484" alt="image" src="https://github.com/user-attachments/assets/bbaa2553-eb09-43b8-8832-c81bec936551" />


*Figura 5.21. Encabezados de la solicitud POST y estado HTTP 200.*

<img width="975" height="478" alt="image" src="https://github.com/user-attachments/assets/5c9473b7-4438-4601-9975-6dc876c106b0" />


*Figura 5.22. Payload con los campos enviados mediante FormData.*

<img width="975" height="895" alt="image" src="https://github.com/user-attachments/assets/9768f05d-c938-41fb-89f7-2c78c46d5ea0" />


*Figura 5.23. Respuesta JSON con success, message, accion y errors.*


### 5.8 Validación del servidor PHP

Desde la consola se envió directamente una solicitud POST con el código P007, precio -20 y cantidad 0, sin pasar por las validaciones del formulario. El servidor respondió con HTTP 422, `success: false` y la propiedad `errors`, demostrando que el rechazo también se realiza en PHP.

<img width="973" height="716" alt="image" src="https://github.com/user-attachments/assets/3d04aae2-82f9-4375-bc29-3b519ab4bba1" />

*Figura 5.24. Solicitud directa y respuesta HTTP 422 en la consola.*

---

## 6. Dificultades técnicas y soluciones aplicadas

Las evidencias no documentan fallos de instalación ni errores de programación durante el desarrollo. Los siguientes casos corresponden a situaciones de validación y control contempladas en la implementación, no a fallos técnicos que se afirme haber experimentado.

| Situación | Causa | Solución aplicada |
|---|---|---|
| Campos vacíos o precio inválido | Datos que incumplen los requisitos del formulario | Validación previa en JavaScript y mensajes de advertencia |
| Registro con cantidad inferior al mínimo | Regla de negocio de productos nuevos | Cantidad mínima de una unidad |
| Actualización de un producto agotado | El inventario puede llegar a cero | Cambio del mínimo a cero en modo modificación y validación equivalente en PHP |
| Solicitud directa con valores inválidos | Las validaciones del navegador pueden evitarse | Validación en el servidor y respuesta HTTP 422 |
| Búsqueda sin coincidencias | El producto consultado no existe | Mensaje informativo y tabla sin resultados |

---

## 7. Pruebas de funcionamiento

| Prueba | Resultado documentado |
|---|---|
| Creación de la tabla | Sentencia ejecutada correctamente |
| Registro de P001 | Registro exitoso y actualización de la tabla |
| Listado de cinco productos | Registros visibles en la aplicación |
| Persistencia en MySQL | Cinco registros visibles en phpMyAdmin |
| Edición de P003 | Nombre, precio y cantidad actualizados |
| Búsqueda por código | P002 encontrado |
| Búsqueda por nombre | Pantalla encontrada |
| Búsqueda sin resultados | Alerta informativa |
| Campos vacíos | Solicitud rechazada en el cliente |
| Precio cero | Advertencia de validación |
| Cantidad inválida al registrar | Advertencia de cantidad mínima |
| Cantidad cero al modificar | Actualización aceptada |
| Solicitud POST válida | HTTP 200 y respuesta JSON de éxito |
| Solicitud directa con datos inválidos | HTTP 422 y respuesta JSON de error |

### Comprobación de los criterios de la rúbrica

| Criterio | Puntos | Evidencia o archivo para sustentar |
|---|---:|---|
| Guardar, editar y buscar | 10 | Evidencias 5.1 a 5.4 |
| Bootstrap y Alert | 10 | `index.html`, `mostrarAlerta()` y evidencia 5.1 |
| Switch en PHP | 15 | `registrar.php` |
| Switch en JavaScript | 10 | `script.js` |
| Clase DB | 10 | `Modelo/conexion.php` |
| Clase Producto | 10 | `Modelo/Productos.php` |
| Validaciones cliente y servidor | 10 | Evidencias 5.5, 5.6 y 5.8 |
| Respuestas JSON | 10 | Evidencias 5.7 y 5.8 |
| SweetAlert2 | 10 | Evidencias de registro, edición y validación |
| Código limpio y estructura | 5 | Estructura de archivos y revisión del código |
| Total | 100 | Sujeto a evaluación de la docente |

### Comprobaciones adicionales para la sustentación

- Mostrar directamente las clases DB y Producto y los dos `switch` en los archivos fuente.
- Explicar `prepare()`, `execute()`, `FormData`, `fetch()`, `response.json()` y `preventDefault()`.
- Demostrar valores negativos y cantidades decimales en el formulario, además de un error real de comunicación controlado, si se requiere.
- Expandir el objeto `errors` de la respuesta HTTP 422 para visualizar sus mensajes específicos.

Estas comprobaciones complementan las capturas; no se presentan como pruebas ya realizadas.

---

## 8. Conclusiones

- El desarrollo del laboratorio permitió integrar JavaScript y PHP mediante Fetch API y JSON, facilitando el registro, edición y búsqueda de productos sin recargar completamente la página.
- La organización del código en las clases DB y Producto permitió separar el acceso a los datos de la lógica del inventario y centralizar las operaciones en un controlador.
- Las pruebas de validación demostraron la importancia de comprobar la información tanto en el navegador como en el servidor. En particular, la respuesta HTTP 422 confirmó que PHP puede rechazar datos inválidos aunque se evite el formulario.
- La modificación de un producto agotado permitió comprender cómo las reglas del negocio deben adaptarse a cada operación para mantener la coherencia del inventario.
- Bootstrap y SweetAlert2 facilitaron la presentación de mensajes claros, mientras que las herramientas de desarrollo del navegador permitieron observar las solicitudes y verificar las respuestas del servidor.

---

## 9. Referencias bibliográficas

Guía del laboratorio y recursos técnicos de consulta recomendados:

- Fong, I. (2026). *Guía del CRUD - API Fetch y MySQL (Guardar, Editar, Buscar)* [Guía de laboratorio]. Universidad Tecnológica de Panamá.
- Video guía indicado en el documento de laboratorio: https://www.youtube.com/watch?v=AXZGTOd8ASk
- MDN Web Docs. (s. f.). *Uso de Fetch*. https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch
- MDN Web Docs. (s. f.). *FormData*. https://developer.mozilla.org/es/docs/Web/API/FormData
- PHP. (s. f.). *PHP Data Objects*. https://www.php.net/manual/es/book.pdo.php
- PHP. (s. f.). *json_encode*. https://www.php.net/manual/es/function.json-encode.php
- Bootstrap. (s. f.). *Alerts*. https://getbootstrap.com/docs/5.3/components/alerts/
- SweetAlert2. (s. f.). *SweetAlert2 documentation*. https://sweetalert2.github.io/
- MySQL. (s. f.). *MySQL Reference Manual*. https://dev.mysql.com/doc/
