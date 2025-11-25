# 📌 API REST de Gestión de Tareas (Node.js + Express + MySQL)

API REST para la gestión de tareas con autenticación por JWT, control de
roles y validaciones.\
Los **administradores** pueden **crear, actualizar y eliminar tareas**,
mientras que los usuarios regulares solo pueden **verlas**.

------------------------------------------------------------------------

## 🛠️ Tecnologías Utilizadas

-   Node.js
-   Express
-   MySQL (mysql2)
-   JWT (jsonwebtoken)
-   Bcrypt
-   Dotenv
-   Middlewares personalizados

------------------------------------------------------------------------

## 🗄️ Base de Datos

### Tabla `usuarios`

``` sql
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tabla `tasks`

``` sql
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES usuarios(id)
);
```

------------------------------------------------------------------------

## ⚙️ Variables de Entorno (.env)

    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=tareadb
    JWT_SECRET=mi_secreto_seguro
    PORT=8000

------------------------------------------------------------------------

## 🚀 Instalación

### 1. Clonar repositorio

``` bash
git clone https://github.com/NM231585/User_API.git
cd backend
```

### 2. Instalar dependencias

``` bash
npm install
```

### 3. Configurar variables de entorno

Crear archivo `.env` basado en el ejemplo anterior.

### 4. Ejecutar servidor

``` bash
npm run dev
```

------------------------------------------------------------------------

# 🔐 Autenticación

La API usa **JWT**.\
Después del login, debes enviar el token en cada petición:

    Authorization: Bearer <token>

------------------------------------------------------------------------

# 👤 Endpoints de Autenticación

## 📌 Registrar usuario

**POST /auth/register**

``` json
{
  "username": "admin",
  "password": "1234",
  "role": "admin"
}
```

## 📌 Iniciar sesión

**POST /auth/login**

Respuesta:

``` json
{
  "token": "jwt_generado"
}
```

------------------------------------------------------------------------

# 📋 Endpoints de Tareas

  Método   Endpoint     Rol permitido   Descripción
  -------- ------------ --------------- -------------------
  GET      /tasks       admin, user     Listar tareas
  GET      /tasks/:id   admin, user     Obtener una tarea
  POST     /tasks       admin           Crear tarea
  PUT      /tasks/:id   admin           Actualizar tarea
  DELETE   /tasks/:id   admin           Eliminar tarea

------------------------------------------------------------------------

# 🧩 Middlewares Implementados

### ✔ authMiddleware

Valida token JWT.

### ✔ checkRole(role)

Permite acceso solo si el usuario tiene el rol indicado.

### ✔ validateTaskBody

Verifica que el título exista en el body.

------------------------------------------------------------------------

# 📚 Ejemplos de Uso

## Crear tarea (solo admin)

**POST /tasks**

Headers:

    Authorization: Bearer <token>

Body:

``` json
{
  "title": "Comprar materiales",
  "description": "Ir por madera y cemento"
}
```

------------------------------------------------------------------------

# 🧪 Pruebas (Postman o Thunder Client)

1.  Registrar usuario admin\
2.  Login → obtener token\
3.  Crear tareas (solo admin)\
4.  Obtener y listar tareas (todos los roles)

------------------------------------------------------------------------

# 📝 Documentación Adicional

Puedes generar documentación automática con herramientas como:

-   Swagger
-   Postman Docs
-   ApiDoc

------------------------------------------------------------------------

# 📄 Licencia

MIT

------------------------------------------------------------------------

# 🙌 Autor

Proyecto creado por **Michael Douglas** como práctica de Node.js,
Express y MySQL.
