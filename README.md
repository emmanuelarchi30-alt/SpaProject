# Rick & Morty SPA

Aplicación web de una sola página (SPA) que consume la [Rick and Morty API](https://rickandmortyapi.com/) para mostrar personajes, episodios y ubicaciones del universo de la serie.

## Características

- **Personajes** — listado con CRUD completo: crear, editar y eliminar personajes. Los cambios se persisten en `localStorage`.
- **Episodios** — listado de episodios de la primera página con nombre, fecha de emisión, código de episodio y número de personajes.
- **Ubicaciones** — listado de ubicaciones con nombre, tipo, dimensión y número de residentes.
- Navegación por hash (`#/characters`, `#/episodes`, `#/locations`) sin recarga de página.
- Notificaciones tipo toast y modal de confirmación para acciones destructivas.
- Soporte para personajes creados localmente (badge "Creado por ti") y personajes de la API editados (badge "Editado").

## Tecnologías

| Herramienta | Uso |
|-------------|-----|
| [Vite 8](https://vite.dev/) | Bundler y servidor de desarrollo |
| [Axios 1](https://axios-http.com/) | Cliente HTTP (disponible como dependencia) |
| [Rick and Morty API](https://rickandmortyapi.com/) | Fuente de datos |
| [Material Icons](https://fonts.google.com/icons) | Iconografía |
| Vanilla JS (ES Modules) | Lógica de la aplicación |

## Estructura del proyecto

```
spa/
├── index.html               # Punto de entrada HTML
├── package.json
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.js              # Arranque: registra el listener de hashchange
    ├── router.js            # Enrutador basado en hash
    ├── api.js               # Llamadas a la Rick and Morty API
    ├── estado.js            # Persistencia en localStorage (CRUD local)
    ├── utils.js             # Toast y modal de confirmación
    ├── style.css            # Estilos globales
    └── vistas/
        ├── vistaPersonajes.js   # Vista con CRUD completo
        ├── vistaEpisodios.js    # Vista de solo lectura
        └── vistaUbicaciones.js  # Vista de solo lectura
```

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview
```

## Rutas disponibles

| Hash | Vista |
|------|-------|
| `#/characters` | Listado de personajes con CRUD |
| `#/episodes` | Listado de episodios |
| `#/locations` | Listado de ubicaciones |

La ruta por defecto (sin hash) redirige a `#/characters`.

## Persistencia local

El estado local se guarda en `localStorage` bajo tres claves:

- `personajes_locales` — personajes creados por el usuario.
- `ediciones` — mapa `{ [id]: datosEditados }` con sobrescrituras de personajes de la API.
- `eliminados` — array de IDs de personajes de la API ocultados de la vista.

Los datos de episodios y ubicaciones son de solo lectura y no se persisten localmente.

## Datos cargados desde la API

- **Personajes:** páginas 1 y 2 en paralelo (40 personajes).
- **Episodios:** página 1 (20 episodios).
- **Ubicaciones:** página 1 (20 ubicaciones).