# UTP Marketplace

by Juan Alfredo.

UTP Marketplace es un proyecto academico frontend para simular un marketplace universitario donde estudiantes pueden buscar, publicar y gestionar productos, proyectos y servicios. La base esta pensada para ser mantenida por tres integrantes con HTML5, JavaScript puro, Bootstrap 5, Sass y Firebase.

## Objetivo academico

Demostrar una arquitectura web sencilla, responsive y accesible que aplique Sass con partials, variables, mixins, animaciones, Bootstrap personalizado desde SCSS, JavaScript con ES Modules, carrito en `localStorage` e integracion preparada para Firebase Authentication, Cloud Firestore, Storage y Hosting.

## Tecnologias

- HTML5 semantico.
- JavaScript puro con ES Modules.
- Bootstrap 5 y Bootstrap Icons.
- Sass/SCSS compilado localmente.
- Firebase Authentication, Cloud Firestore, Firebase Storage y Firebase Hosting mediante CDN oficial de gstatic.
- `localStorage` para el carrito.
- Git y GitHub.

No se usa React, Vue, Angular, TypeScript, Tailwind, jQuery, Vite, Webpack, Parcel, Express ni backend en Node.js.

## Requisitos

- Node.js y npm.
- Git.
- Navegador moderno: Chrome, Firefox o Edge.
- Cuenta de Firebase solo cuando se vaya a conectar el backend real.

## Instalacion

```bash
git clone git@github.com:Mastermine-NPC/css-final-proyect-.git
cd css-final-proyect-
npm install
```

## Ejecucion local

```bash
npm run dev
```

El servidor local queda disponible en `http://localhost:5500`.

## Compilacion Sass

```bash
npm run sass
npm run sass:watch
npm run build
```

`npm run build` genera `assets/css/style.css` y `assets/css/style.min.css`.

## Scripts npm

- `npm run sass`: compila Sass sin minificar.
- `npm run sass:watch`: observa cambios Sass.
- `npm run sass:build`: compila CSS minificado.
- `npm run serve`: levanta servidor estatico en el puerto 5500.
- `npm run dev`: ejecuta Sass watch y servidor local.
- `npm run build`: compila CSS normal y minificado.

## Configuracion de Firebase

1. Crear un proyecto en Firebase Console.
2. Registrar una app web.
3. Copiar la configuracion del SDK web.
4. Reemplazar los placeholders `REPLACE_ME` en `js/firebase-config.js`.
5. Activar Authentication con correo y contrasena.
6. Crear Cloud Firestore.
7. Activar Firebase Storage.
8. Publicar `firestore.rules` y `storage.rules`.
9. Para Hosting, usar `firebase.json` sin configurar un `projectId` real en el repositorio.

Mientras existan placeholders, la interfaz funciona con mocks y los servicios Firebase muestran errores comprensibles al intentar usarlos.

## Estructura resumida

```text
css-final-proyect-/
├── index.html
├── pages/
├── assets/
│   ├── css/
│   ├── img/
│   └── scss/
├── js/
├── firestore.rules
├── storage.rules
├── firebase.json
├── package.json
└── README.md
```

## Modelo de Firestore

### `products/{productId}`

```js
{
  id: "firebase-document-id",
  title: "Libro de Calculo I",
  description: "Libro en buen estado.",
  price: 45,
  category: "books",
  condition: "used",
  publicationType: "sale",
  stock: 1,
  campus: "Arequipa",
  imageURL: "https://...",
  imagePath: "products/uid/file.webp",
  sellerId: "firebase-user-id",
  sellerName: "Nombre del vendedor",
  sellerEmail: "correo@utp.edu.pe",
  status: "available",
  featured: false,
  createdAt: null,
  updatedAt: null
}
```

### `users/{uid}`

Perfil privado del usuario autenticado con nombre, correo, sede y carrera.

### `contacts/{contactId}`

Mensajes creados desde el formulario de contacto. No se leen desde el cliente.

## Division del equipo

### Integrante 1 - Inicio y catalogo

Paginas:
- `index.html`
- `pages/catalogo.html`
- `pages/producto.html`

Archivos:
- `js/products.js`
- Bloques `home-page`, `catalog-page` y `product-page` de `_pages.scss`

Rama:
- `feature/catalogo`

### Integrante 2 - Carrito y autenticacion

Paginas:
- `pages/carrito.html`
- `pages/login.html`
- `pages/registro.html`

Archivos:
- `js/cart.js`
- `js/auth.js`
- Bloques `cart-page` y `auth-page` de `_pages.scss`

Rama:
- `feature/carrito-auth`

### Integrante 3 - Publicaciones y usuario

Paginas:
- `pages/publicar.html`
- `pages/perfil.html`
- `pages/contacto.html`
- `pages/404.html`

Archivos:
- `js/firebase-service.js`
- Bloques `publish-page`, `profile-page`, `contact-page` y `not-found-page` de `_pages.scss`

Rama:
- `feature/perfil-publicaciones`

### Archivos compartidos

- `assets/scss/_variables.scss`
- `assets/scss/_mixins.scss`
- `assets/scss/_base.scss`
- `assets/scss/_layout.scss`
- `assets/scss/_components.scss`
- `assets/scss/main.scss`
- `js/firebase-config.js`
- `js/ui.js`
- `js/main.js`
- `package.json`
- `package-lock.json`
- `README.md`

## Flujo Git

Actualizar `main`:

```bash
git switch main
git pull origin main
```

Crear rama:

```bash
git switch -c feature/nombre-funcionalidad
```

Guardar:

```bash
git add .
git commit -m "feat: implementar interfaz del catalogo"
git push -u origin feature/nombre-funcionalidad
```

No trabajar ni hacer push directo sobre `main`. Cada integrante debe trabajar en su rama y abrir Pull Request para revision.

## Convenciones de commits

- `feat:` nueva funcionalidad.
- `fix:` correccion de errores.
- `style:` cambios visuales o formato sin alterar comportamiento.
- `refactor:` mejora interna sin cambiar comportamiento.
- `docs:` documentacion.
- `chore:` tareas de mantenimiento.
