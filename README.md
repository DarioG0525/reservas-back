# 🎭 API REST - Sistema de Reserva de Espacios Casa Cultural

✅ Backend completo desarrollado con Node.js + Express + PostgreSQL para la actividad de Ingenieria Web.

## 📋 Caracteristicas implementadas

✅ **CRUD Completo para 3 entidades:**
- 👤 **Usuarios** (GET, POST, PUT, DELETE)
- 🏢 **Espacios** (GET, POST, PUT, DELETE + ruta para espacios disponibles)
- 📅 **Reservas** (GET, POST, PUT, DELETE + ruta para reservas por usuario)

✅ **Caracteristicas adicionales:**
- Relaciones entre tablas con Sequelize ORM
- CORS habilitado para conexion con frontend Angular
- Respuestas JSON estandarizadas
- Manejo de errores
- Coleccion Postman lista para importar

## 🚀 Instalacion y Ejecucion

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar base de datos PostgreSQL
- Crear base de datos en pgAdmin con nombre: `casa_cultural_db`
- Editar el archivo `.env` con tus credenciales de PostgreSQL

### 3. Ejecutar servidor en modo desarrollo
```bash
npm run dev
```

### 4. Servidor estara corriendo en:
`http://localhost:3000`

## 📍 Endpoints disponibles

| Metodo | Ruta | Descripcion |
|---|---|---|
| `GET` | `/api/usuarios` | Obtener todos los usuarios |
| `POST` | `/api/usuarios` | Crear nuevo usuario |
| `PUT` | `/api/usuarios/:id` | Actualizar usuario |
| `DELETE` | `/api/usuarios/:id` | Eliminar usuario |
| | | |
| `GET` | `/api/espacios` | Obtener todos los espacios |
| `GET` | `/api/espacios/disponibles` | Obtener solo espacios disponibles |
| `POST` | `/api/espacios` | Crear nuevo espacio |
| `PUT` | `/api/espacios/:id` | Actualizar espacio |
| `DELETE` | `/api/espacios/:id` | Eliminar espacio |
| | | |
| `GET` | `/api/reservas` | Obtener todas las reservas |
| `GET` | `/api/reservas/usuario/:id` | Obtener reservas de un usuario |
| `POST` | `/api/reservas` | Crear nueva reserva |
| `PUT` | `/api/reservas/:id` | Actualizar reserva |
| `DELETE` | `/api/reservas/:id` | Eliminar reserva |

## 📮 Postman
El archivo `postman_collection.json` contiene TODOS los endpoints listos para probar. Solo importalo en Postman y comienza a probar.

## 🧱 Arquitectura del proyecto
```
📦 src/
 ┣ 📂 config/          # Configuracion base de datos
 ┣ 📂 models/          # Modelos Sequelize y definicion de tablas
 ┣ 📂 controllers/     # Logica de negocio y operaciones CRUD
 ┣ 📂 routes/          # Definicion de endpoints y rutas
 ┗ 📜 server.js        # Archivo principal del servidor
```

## ✅ Cumplimiento de requisitos de la actividad
- [x] API REST funcional con Node.js y Express
- [x] CRUD completo implementado sobre todas las entidades
- [x] Conexion operativa con PostgreSQL
- [x] Arquitectura en capas (Modelo-Controlador-Ruta)
- [x] CORS habilitado para frontend
- [x] Todos los metodos HTTP correctamente implementados
- [x] Coleccion Postman con ejemplos listos
- [x] Listo para conectar con frontend Angular