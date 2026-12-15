# API Parametric Infocliente

API REST serverless compatible con Vercel para consultar el catálogo CIIU.

## Endpoint

- **Método:** `POST`
- **Ruta:** `/api/v1/CoreRubicon/ParametricInfocliente`
- **Content-Type:** `application/json`
- **Body:** `{}` (sin parámetros de entrada)

La respuesta contiene `status`, `total` y `data`. El arreglo `data` incluye los campos `idParameter`, `code`, `subcategory`, `description`, `category` y `nameActivity`.

> **Nota sobre el catálogo:** el archivo fuente proporcionado contiene **623 registros**, no 334. La API devuelve el total real calculado desde el archivo para no omitir registros ni informar un total incorrecto.

## Ejecución local

Requisitos: Node.js 20 o superior y cuenta/configuración de Vercel CLI.

```bash
npm install
npm install --global vercel
npm run dev
```

La ruta local será `http://localhost:3000/api/v1/CoreRubicon/ParametricInfocliente`.

## Prueba con curl

```bash
curl -X POST "https://[URL-VERCEL]/api/v1/CoreRubicon/ParametricInfocliente" \
  -H "Content-Type: application/json" \
  -d '{}'
```

## Despliegue en Vercel

1. Crear un repositorio en GitHub y subir el contenido de este proyecto.
2. En Vercel, seleccionar **Add New → Project** e importar el repositorio.
3. Mantener la configuración por defecto (no se requiere build command).
4. Seleccionar **Deploy**.
5. Probar el endpoint usando el dominio asignado por Vercel.

Vercel publica automáticamente los archivos ubicados en `api/` como funciones serverless. `vercel.json` establece el runtime Node.js 20 e incluye explícitamente el archivo JSON en el despliegue.

## Comportamiento HTTP

- `200`: solicitud `POST` válida; retorna el catálogo completo.
- `204`: preflight `OPTIONS`.
- `405`: método distinto de `POST` y `OPTIONS`.
- `400`: body JSON que no sea un objeto.
- `500`: error al leer o procesar el catálogo.

CORS habilitado para cualquier origen (`*`), con métodos `POST, OPTIONS` y header `Content-Type`.

## Estructura

```text
proyecto-parametric-infocliente/
├── api/
│   └── v1/
│       └── CoreRubicon/
│           └── ParametricInfocliente.js
├── data/
│   └── parametric_info.json
├── package.json
├── vercel.json
├── .gitignore
└── README.md
```

## Subir a GitHub

Desde la carpeta del proyecto:

```bash
git init
git branch -M main
git add .
git commit -m "Initial commit - API ParametricInfocliente"
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Reemplazar `USUARIO/REPOSITORIO` por la URL real del repositorio de GitHub.
