# Portal de Arriendos Pereira — primera versión funcional

Nombre comercial de trabajo: **Arriendos Pereira**. El nombre y el dominio son provisionales y se pueden cambiar antes del lanzamiento.

## Alcance de esta versión

- Página principal responsive con buscador y categorías de inmuebles.
- Consulta de anuncios publicados desde Cloud Firestore.
- Registro e inicio de sesión con Firebase Authentication (correo y contraseña).
- Registro de perfiles de publicadores: particular o inmobiliaria/agente.
- Formulario para publicar apartamentos, casas, habitaciones, apartaestudios, locales y fincas.
- Carga de hasta 6 fotografías por anuncio a Firebase Storage.
- Los anuncios se guardan con estado `pending`; no aparecen al público hasta que un administrador los apruebe.
- Ficha pública del inmueble y contacto por WhatsApp.
- Panel personal `/mi-cuenta` para consultar anuncios y marcarlos como arrendados o eliminarlos.
- Panel de moderación `/admin`, protegido por custom claim `admin`.
- Reglas iniciales de Firestore y Storage, índice, metadatos SEO, robots y sitemap.

## Importante: estado real

El código está preparado para conectarse a Firebase, pero no se ha desplegado en la cuenta del usuario ni se han podido verificar credenciales, proveedores habilitados, reglas activas, dominio o facturación. No se incluyen credenciales. Los formularios reales requieren completar `.env.local` y activar los servicios indicados abajo.

## Requisitos

- Node.js 20 o superior y npm.
- Acceso a un proyecto Firebase dedicado al portal. Puedes reutilizar `clasificados-pereira` solo si decides convertir ese proyecto y no hay otra web que dependa de sus reglas o datos.
- Firebase Authentication, Cloud Firestore y Storage habilitados.

## Instalación local

1. Descomprime el ZIP.
2. En la carpeta del proyecto ejecuta `npm install`.
3. Decide si crearás un proyecto Firebase nuevo para el portal o si convertirás el proyecto `clasificados-pereira`. Si esa aplicación sigue siendo usada por otra web, crea un proyecto separado para evitar modificar sus reglas y datos.
4. Copia `.env.example` como `.env.local`.
5. En Firebase Console > Project settings > Your apps, registra una app web y copia los valores de configuración en `.env.local`.
6. Confirma que `NEXT_PUBLIC_FIREBASE_PROJECT_ID` coincide exactamente con el proyecto elegido.
7. En Authentication > Sign-in method, activa **Email/Password**.
8. Crea una base de datos Cloud Firestore y activa Storage.
9. Ejecuta `npm run dev` y abre `http://localhost:3000`.
10. Comprueba registro, inicio de sesión, publicación, subida de fotos y búsqueda.

## Conectar Firebase CLI y desplegar reglas

```bash
npm install -g firebase-tools
firebase login
firebase use --add
# Selecciona el proyecto Firebase correspondiente; no uses el proyecto de otra web sin decidirlo
npm run deploy:rules
```

El comando publica reglas e índices de Firestore y reglas de Storage. Revisa la consola Firebase después del despliegue.

## Administrador del portal

La página `/admin` solo permite moderar anuncios a cuentas con el custom claim `admin: true`. No se puede asignar desde el navegador. Para habilitarlo, una persona autorizada debe asignar el custom claim mediante Firebase Admin SDK en un entorno privado y confiable. Después, el usuario debe cerrar sesión y volver a entrar para renovar su token.

Ejemplo conceptual de operación privada con Admin SDK (no ejecutar en el navegador):

```js
await getAuth().setCustomUserClaims("UID_DEL_ADMIN", { admin: true });
```

No otorgues este permiso a publicadores ni expongas credenciales de servicio en el frontend.

## Modelo de datos principal

`users/{uid}`: nombre, correo, teléfono, tipo de cuenta y fecha de creación.

`listings/{listingId}`: título, descripción, tipo de inmueble, canon, municipio, barrio, habitaciones, baños, área, parqueaderos, fotografías, WhatsApp, publicador, propietario UID, estado, destacado y marcas de tiempo.

Estados admitidos: `pending`, `published`, `rejected`, `rented` (el flujo de publicación inicial crea `pending`).

## SEO y dominio

El dominio aún no está elegido. No publiques hasta establecer `NEXT_PUBLIC_SITE_URL` con el dominio real. Cuando se compre:

- Actualiza `NEXT_PUBLIC_SITE_URL` en el entorno de producción.
- Ajusta el `metadataBase`, sitemap y Search Console si se requiere.
- Conecta y verifica el dominio en el servicio de hosting elegido.

La aplicación usa Next.js. Firebase App Hosting es la opción recomendada para SSR y SEO dinámico, pero requiere plan Blaze y facturación. Firebase Hosting estático no ejecuta por sí solo las rutas SSR de Next.js; no publiques esta app SSR como si fuera un sitio estático sin adaptar el despliegue.

## Antes de abrir al público

- Configurar y probar App Check, límites de publicación y controles antiabuso.
- Validar números de WhatsApp y propiedad/mandato de publicación.
- Añadir páginas legales completas: términos, privacidad, tratamiento de datos, cookies y procedimiento de denuncias.
- Definir proceso para retirar anuncios vencidos, arrendados o denunciados.
- Probar reglas con Firebase Emulator Suite y revisar permisos de Storage.
- Configurar alertas de presupuesto y monitoreo en Firebase/Google Cloud.
- Verificar obligaciones aplicables al portal y a cualquier actividad de intermediación inmobiliaria antes de ofrecerla.

## Costos

Firebase puede tener costos por almacenamiento, transferencia, lecturas/escrituras y hosting. App Hosting requiere Blaze. Configura alertas de presupuesto; las alertas no siempre detienen el consumo automáticamente.
