# prueba_backend
Prueba para desarrollador Junior - node.js con MongoDB

API REST de usuarios hecha con Node.js, Express y MongoDB.

## Requisitos
- Node.js 
- Una base de datos MongoDB 

## Instalación
1. Clona el repositorio: `git clone https://github.com/Samuel-Print/prueba_backend.git`
2. Entra a la carpeta e instala dependencias: `npm i`
3. Crea el archivo .env con la infomacion del archivo .env.example, debes remplazar 'usuario' por samuelmonsalve y ´contraseña´ por samuelmonsalve

## Ejecución
- Producción: `npm start`

El servidor corre en `http://localhost:3000`.

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /usuarios | Crea un usuario |
| GET | /usuarios | Lista usuarios (paginación: `?page=1&limit=10`) |
| GET | /usuarios/:id | Obtiene un usuario por ID |
| PUT | /usuarios/:id | Actualiza un usuario |
| DELETE | /usuarios/:id | Elimina un usuario |
| GET | /usuarios/buscar?ciudad=Lima | Busca usuarios por ciudad |

## Ejemplo de body (POST / PUT)
{
  "nombre": "Pepito Perezz",
  "email": "perez@mail.com",
  "edad": 23,
  "direcciones": [
    { "calle": "Av. Principal", "ciudad": "Lima", "pais": "Perú", "codigo_postal": "123456" }
  ]
}

## Validaciones y errores
- 400: datos faltantes o inválidos, o ID mal formado
- 404: usuario no encontrado
- 409: email duplicado