# API REST - Materiales Eléctricos (Proyecto Final Node.js)

API REST desarrollada con Node.js, Express, Firebase Firestore y autenticación mediante JWT bajo arquitectura en capas para la gestión de insumos y repuestos eléctricos.

## Despliegue en producción

* **URL base:** https://node-electricidad-proyectofinal.vercel.app
* **Listado de materiales:** https://node-electricidad-proyectofinal.vercel.app/api/materials

## Instalación y ejecución local

1. Clonar el repositorio e instalar dependencias:
   ```bash
   npm install
   ```
2. Configurar las variables de entorno en un archivo `.env` en la raíz (`PORT`, `JWT_SECRET` y credenciales de Firebase).
3. Iniciar el servidor:
   ```bash
   npm run start
   ```

## Endpoints disponibles

### Autenticación
* `POST /auth/login` — Devuelve un token JWT válido por 1 hora (`email` y `password` en el body).

### Materiales Eléctricos
* `GET /api/materials` — Obtiene el listado completo de materiales.
* `GET /api/materials/:id` — Obtiene un material específico por su ID.
* `POST /api/materials/create` — Registra un nuevo material (requiere header `Authorization: Bearer <token>`).
* `DELETE /api/materials/:id` — Elimina un material por su ID (requiere header `Authorization: Bearer <token>`).