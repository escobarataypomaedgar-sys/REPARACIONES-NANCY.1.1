# Informe técnico

**Proyecto:** Reparaciones de Motos Nancy  
**Tipo:** Página web del taller, con catálogo, pedido por WhatsApp, formulario de contacto y administrador  
**Fecha del informe:** 4 de diciembre de 2026  
**Repositorio:** https://github.com/itoshisae908sheshiro-lgtm/REPARACION_DE_MOTOS_NANCY (privado)

---

## 1. Resumen

Reparaciones de Motos Nancy es la página del taller de Orcotuna. El cliente consulta repuestos y servicios, arma un pedido y lo envía por WhatsApp. Si prefiere, escribe por un formulario con validación en vivo. El taller puede agregar o quitar productos desde un acceso de administrador.

La página no cobra por internet. El precio publicado es «Consultar». No existe una base de datos de clientes ni un registro de pagos.

La parte visible está hecha con HTML5, CSS3 y JavaScript puro. La clave del administrador y los productos nuevos los atiende un servidor en Node.js. En la computadora ese servidor escucha en el puerto 4200. En internet el mismo código de las rutas está preparado para publicarse en Vercel.

## 2. Objetivo

Ofrecer un sitio claro para el taller, usable en celular y en computadora, con datos reales del negocio y con un modo de actualizar el catálogo sin tocar el código de cada tarjeta.

Objetivos concretos:

- Mostrar el catálogo, las dos tiendas, el horario y los dos números de WhatsApp.
- Dejar que el cliente arme un pedido y lo envíe por chat, sin pago en línea.
- Validar el formulario antes de enviarlo y dibujar un código de verificación en la propia página.
- Reservar el alta y la baja de productos a una sesión de administrador creada por el servidor.

## 3. Alcance

Entra en este proyecto:

- La página de una sola vista: inicio, catálogo, guías, tiendas, envíos, preguntas, servicios y contacto.
- Veintidós productos fijos, con foto, y la posibilidad de agregar otros desde el administrador.
- El pedido temporal del navegador y los dos enlaces de WhatsApp.
- El formulario de contacto y su envío por FormSubmit.
- Las rutas de entrada, sesión y guardado de productos.
- La preparación para Vercel, incluido el almacén Blob para que los productos nuevos sobrevivan en internet.

Queda fuera:

- Cobro con tarjeta o pasarela de pago.
- Una base de datos de clientes.
- PHP. Se evaluó un hosting que lo usa y se descartó al elegir Vercel, porque Vercel no ejecuta archivos PHP.
- El despliegue ya abierto al público. Las rutas se probaron en local con el mismo código que Vercel publica. La URL de producción, las variables del panel y el token de Blob siguen siendo un paso pendiente de publicación.

## 4. Datos del taller usados en la página

Solo se publicaron datos entregados por el taller.

| Dato | Valor |
|---|---|
| Nombre | Reparaciones de Motos Nancy |
| Tienda 1 | Jr. Tacna, Orcotuna 12504 |
| Tienda 2 | C1, Orcotuna 12504 |
| WhatsApp | 950 986 100 y 945 326 240 (código de Perú 51) |
| Horario | Lunes a sábado, de 8:30 a 18:00 |
| Pagos | Efectivo, Yape y Plin. Tarjeta solo si se consulta en tienda |
| Envío | Recojo en Orcotuna. A otra ciudad, por agencia, con el flete cotizado por WhatsApp antes de despachar |
| Precio en la página | Consultar. No se inventaron precios en soles |

## 5. Tecnologías y versiones

| Componente | Versión o forma en que se usa |
|---|---|
| HTML | HTML5. El documento declara `<!DOCTYPE html>` y el texto va en UTF-8 |
| CSS | CSS3, en `styles.css`. Incluye diseño adaptable a celular, tableta y escritorio |
| JavaScript de la página | JavaScript puro en `script.js`, sin Angular, React ni Vue. El HTML no contiene código incrustado |
| Entorno del servidor | Node.js 24.17.0 |
| Gestor de paquetes | npm 11.13.0 |
| Módulos del servidor | JavaScript con `import` y `export` (archivos `.mjs` y la carpeta `api`) |
| Almacén en Vercel | Paquete `@vercel/blob` 2.9.0 |
| PHP | No se usa |
| Base de datos | No se usa. No hay MySQL ni otro motor |
| Correo del formulario | Servicio externo FormSubmit. No forma parte del lenguaje del proyecto |
| Tipografía | Oswald y Outfit, cargadas desde Google Fonts |

## 6. Estructura del proyecto

| Archivo o carpeta | Función |
|---|---|
| `index.html` | Estructura: menú, secciones, formulario y ventanas |
| `styles.css` | Presentación visual y adaptación a cada tamaño de pantalla |
| `script.js` | Catálogo, búsqueda, pedido, validación, código de verificación y panel de administrador |
| `imagenes` | Logo y fotografía de cada producto |
| `server.mjs` | Servidor local. Entrega los archivos y responde las rutas `/api` en `http://127.0.0.1:4200/` |
| `api` | Cuatro funciones que Vercel publica: entrar, salir, consultar la sesión y leer o guardar productos |
| `lib` | Comparación de credenciales, cookie de sesión, lectura y escritura de productos |
| `data/productos.json` | Productos nuevos, cambios y ocultos cuando el sitio corre en esta computadora |
| `.env` | Usuario, clave, secreto de sesión y token de Blob. Este archivo no se sube al repositorio |
| `.env.example` | Lista de las mismas variables, con valores de ejemplo |
| `vercel.json` | Límite de 10 segundos para cada función publicada en Vercel |
| `package.json` | Nombre del proyecto, comando de arranque y dependencia de Blob |

El comando de arranque local es `node server.mjs`, también expuesto como `npm start`.

## 7. Arquitectura

Hay dos capas.

**Navegador.** Al terminar de cargar el documento se ejecuta `iniciar()`. Esa función conecta el menú, la búsqueda, el catálogo, el formulario, el código de verificación y el administrador. Después consulta al servidor si hay una sesión abierta y si existen productos extra.

Las tarjetas no están escritas una por una en el HTML. Viven en el arreglo `CATALOGO` de `script.js`. La función `crearTarjeta()` las construye con el DOM: crea el elemento, escribe el texto y escucha el clic.

**Servidor.** `server.mjs` recibe dos clases de petición. Si la ruta empieza por `/api/`, llama a `despachar()`. El resto son archivos estáticos de la carpeta del proyecto, con bloqueo de rutas que intenten salir de esa carpeta. En Vercel no se usa `server.mjs`. Cada archivo de `api` llama a `atender.mjs` y este al mismo `despachar()`. Por eso la prueba local y la de Vercel ejercen la misma lógica.

```
Navegador (HTML, CSS, script.js)
        |
        |  archivos estáticos y /api
        v
server.mjs  en local          api/*.js  en Vercel
        \                        /
         \                      /
          v                    v
              lib/despachar.mjs
               /            \
     lib/sesion.mjs      lib/datos.mjs
     cookie y clave      archivo JSON o Blob
```

## 8. Descripción funcional

### 8.1 Recorrido de la página

1. Inicio, con acceso al catálogo y a WhatsApp.
2. Motivos de confianza del taller.
3. Destacados.
4. Catálogo, con buscador, filtros y orden.
5. Guías por tipo de moto: lineal, mototaxi, scooter y deportiva.
6. Explicación de cada categoría.
7. Tiendas Jr. Tacna y C1, con mapa.
8. Indicación para enviar la foto de una pieza cuyo nombre no se conoce.
9. Envíos, pagos y la forma de confirmar el flete.
10. Preguntas frecuentes, incluido el horario.
11. Nosotros y servicios.
12. Contacto, con los datos del taller y el formulario.

En pantallas angostas el menú se abre con el botón de tres rayas. Los dos números de WhatsApp quedan disponibles dentro de ese menú.

### 8.2 Catálogo

El catálogo fijo tiene 22 productos y 8 destacados.

| Categoría | Cantidad | Ejemplos |
|---|---|---|
| Lubricantes | 3 | Aceite 20W-50, aceite 15W-50, líquido de frenos |
| Repuestos | 8 | Bujía, pastillas, kit de arrastre, filtro, batería, cable, empaques, llanta |
| Accesorios | 3 | Faro, espejo, puños |
| Indumentaria | 2 | Casco, guantes |
| Taller | 6 | Mantenimiento, cambio de aceite, motor, sistema eléctrico, frenos, diagnóstico |

Destacados: los dos aceites, el líquido de frenos, la bujía, las pastillas, el kit de arrastre, el filtro y la batería.

Cada producto tiene identificador, categoría, nombre, descripción, marca de destacado y ruta de la foto. La búsqueda revisa nombre, categoría y descripción. Al escribir, el filtro de categoría vuelve a «Todos». El orden puede ser por destacado, por nombre o por categoría.

El catálogo que ve el visitante sale de tres fuentes: la lista fija, menos los productos ocultos, más los cambios y más los productos nuevos guardados en el servidor.

### 8.3 Pedido

Agregar un producto suma una unidad. El pedido se guarda en `sessionStorage` con la clave `nancy-pedido`. Permanece mientras la pestaña sigue abierta y desaparece al cerrarla. No genera un cobro.

Al enviarlo, la página abre WhatsApp con el nombre y la cantidad, y pide confirmar precio y tienda. Hay un botón para cada número: 950 986 100 y 945 326 240. La ficha del producto muestra los dos números de forma visible, para que se sepa qué chat se abre.

### 8.4 Formulario de contacto

La validación ocurre mientras la persona escribe. El botón de envío puede pulsarse con datos incompletos para mostrar los errores. Solo se bloquea durante el envío, mientras el texto indica que está enviando.

| Campo | Regla |
|---|---|
| Nombre | Mínimo 3 caracteres y no puede ser solo números |
| Correo | Formato de correo |
| Celular | Exactamente 9 dígitos. Las letras se descartan |
| Asunto | Mínimo 5 caracteres |
| Servicio | Debe elegirse una opción de la lista |
| Mensaje | Mínimo 10 caracteres, con contador visible |
| Código de verificación | 5 o 6 caracteres. El alfabeto omite 0, O, 1 e I para reducir confusiones |

El código se genera y se dibuja en la página. No depende de un servicio externo. Si la validación pasa, `fetch` envía el mensaje a FormSubmit, dirigido al correo configurado del taller. El aviso de éxito solo aparece cuando ese servicio responde que el envío fue aceptado. El texto es: «¡Mensaje enviado correctamente! Nos comunicaremos contigo pronto.» Después el formulario se limpia y se genera otro código.

La contraseña de ese correo no está en el proyecto. FormSubmit puede exigir una activación única desde el buzón antes de entregar mensajes. Hasta completar esa activación no debe afirmarse que el correo ya llegó al taller.

### 8.5 Administrador

En la sección Contacto, el nombre «Reparaciones de Motos Nancy» se presenta como texto. Tres pulsaciones seguidas, dentro de una ventana de menos de un segundo, abren el inicio de sesión. Esas pulsaciones ocultan la entrada; no son la medida de seguridad.

El usuario y la clave se leen desde variables de entorno. El navegador envía `POST /api/login`. El servidor compara ambos valores y, si coinciden, entrega una cookie `HttpOnly` con vigencia de 12 horas. El JavaScript de la página no puede leer esa cookie. En una dirección `https`, la cookie se marca como segura.

El panel ocupa casi toda la pantalla. A la izquierda se cargan nombre, categoría, descripción, destacado y foto. La foto se reduce en el navegador antes de enviarla. A la derecha se listan los productos publicados. Quitar un producto abre una confirmación flotante, con las opciones de eliminar o cancelar.

Los 22 productos de fábrica permanecen en `script.js`. Lo agregado, editado u oculto se guarda aparte:

- En la computadora, en `data/productos.json`.
- En Vercel, en Blob, si existe la variable `BLOB_READ_WRITE_TOKEN`.

Sin ese token, en Vercel la página y el catálogo fijo se muestran, y guardar un producto nuevo responde que falta conectar el almacén.

## 9. Rutas del servidor

| Método y ruta | Quién puede usarla | Resultado |
|---|---|---|
| `POST /api/login` | Cualquier visitante | 200 y cookie si las credenciales coinciden. 401 si no. 429 si hay más de 8 intentos en 10 minutos desde la misma dirección. 503 si el servidor no tiene usuario y clave configurados |
| `POST /api/logout` | Quien tenga la cookie | Borra la cookie |
| `GET /api/sesion` | Cualquier visitante | Indica si la sesión sigue activa |
| `GET /api/productos` | Cualquier visitante | Devuelve extras, cambios y ocultos |
| `PUT /api/productos` | Solo con la cookie de administrador | Guarda el catálogo modificable. 401 sin sesión. 413 si el cuerpo supera 4,5 MB |

La comparación de usuario y clave usa un resumen SHA-256 y una comparación de tiempo constante, para no filtrar cuál de los dos datos falló ni la longitud del secreto. El token de sesión se firma con HMAC-SHA256 y el secreto `SESSION_SECRET`.

Las respuestas de estas rutas indican al navegador que no las guarde en caché. La lectura desde Blob usa `cache: "no-store"`, de modo que un cambio no se quede mostrando la versión anterior.

## 10. Seguridad

- No se almacenan clientes, contraseñas de clientes ni pagos.
- La clave del administrador no está en `index.html` ni en `script.js`.
- Los textos de productos se insertan con `textContent`, de modo que un nombre no se interpreta como código HTML.
- El código dibujado en el formulario y las tres pulsaciones del nombre reducen usos accidentales. La barrera de acceso es la cookie emitida por el servidor.
- En Vercel deben existir `ADMIN_USER`, `ADMIN_PASSWORD` y `SESSION_SECRET`. Para persistir productos también `BLOB_READ_WRITE_TOKEN`.
- El límite de cada función en Vercel es de 10 segundos. Estas operaciones responden en menos de un segundo.
- El control de intentos de entrada vive en la memoria del proceso. En Vercel, si hay más de una instancia, ese conteo no se comparte entre ellas.
- El correo de destino del formulario es visible en el JavaScript del cliente, porque el envío sale desde el navegador hacia FormSubmit.

## 11. Publicación

**Local.** `node server.mjs` abre `http://127.0.0.1:4200/`. El archivo `data/productos.json` guarda los cambios del catálogo.

**Vercel.** Se publican los archivos estáticos y la carpeta `api`. El disco de una función no conserva `productos.json` entre visitas, por eso los cambios del catálogo dependen de Blob. Las variables se configuran en el panel del proyecto, no dentro del código.

**Repositorio.** El código está en un repositorio privado de GitHub. El archivo `.env` y la carpeta `node_modules` están excluidos del control de versiones.

## 12. Pruebas

### 12.1 Pruebas de la página en la computadora

Se abrió `http://127.0.0.1:4200/` y se recorrió como un cliente, en escritorio y en un ancho de celular de 390 píxeles.

| Caso | Resultado |
|---|---|
| Carga del catálogo | 22 productos con foto y 8 destacados |
| Filtros | Repuestos 8, Lubricantes 3, Accesorios 3, Indumentaria 2, Taller 6. «Todos» restaura la lista |
| Orden por nombre | La lista queda en orden alfabético |
| Búsqueda sin coincidencias | Aparece el aviso y se ocultan los destacados |
| Búsqueda «freno» | Encuentra pastillas, líquido de frenos y el servicio de frenos, y el filtro vuelve a «Todos» |
| Pedido | Suma, resta, vacía y arma el mensaje de WhatsApp con el producto y la cantidad, hacia los dos números |
| Ficha del producto | Muestra la foto y los dos botones de WhatsApp completos, también en una ventana de poca altura |
| Formulario vacío | Muestra los errores de los campos obligatorios y lleva el foco al nombre |
| Celular | Conserva solo 9 dígitos |
| Código incorrecto | Se rechaza. Con el código correcto y el resto válido, el botón queda listo para enviar |
| Presentación | Horario 8:30 a 18:00, las dos tiendas, los dos mapas y el precio «Consultar» |
| Celular | El menú abre y cierra. No hay desplazamiento horizontal |

### 12.2 Pruebas de las rutas, el mismo código que usa Vercel

Se enviaron peticiones directas a `/api` contra el servidor local.

| Caso | Resultado |
|---|---|
| Entrada con un usuario distinto | 401. Mensaje: el usuario o la clave no son correctos |
| Entrada con las credenciales configuradas | 200 y cookie de sesión |
| Consulta de `/api/sesion` con esa cookie | Sesión activa |
| Guardado de un producto de prueba con sesión | 200. El producto aparece en la consulta pública |
| Guardado después de cerrar la sesión | 401 |
| Búsqueda de la clave en el HTML y en `script.js` | No aparece |

El producto de prueba se eliminó al terminar, para dejar el catálogo limpio.

### 12.3 Qué falta probar en la URL publicada

Estas comprobaciones corresponden al sitio ya desplegado en Vercel y todavía no se ejecutaron sobre una dirección de producción:

1. Abrir la URL `https` y comprobar el candado.
2. Repetir catálogo, pedido y formulario en esa dirección.
3. Entrar al administrador con las variables ya cargadas en el panel de Vercel.
4. Guardar un producto, recargar en otra ventana sin sesión y confirmar que Blob lo conserva.
5. Cerrar la sesión y comprobar que el guardado queda rechazado.
6. Retirar el producto de prueba.

Hasta completar ese paso, el informe distingue dos hechos: la lógica de las rutas está probada, y la publicación en la URL de Vercel no se da por verificada.

## 13. Limitaciones

- El pedido no reserva stock ni calcula un total.
- El envío del formulario depende de FormSubmit y de que el formulario haya sido activado en el correo.
- Sin el token de Blob, un producto cargado en Vercel no queda disponible para el resto de visitantes.
- El conteo de intentos fallidos no es global entre varias instancias del servidor.
- Las fotografías del catálogo fijo ilustran el tipo de pieza. No usan marcas comerciales registradas.

## 14. Conclusiones

El proyecto cumple el encargo de una página del taller construida con HTML5, CSS3 y JavaScript puro, con validación en vivo y manipulación del DOM. Sobre esa base se agregaron el catálogo, el pedido por WhatsApp y un administrador cuya clave no viaja dentro de la página.

La decisión de usar Node.js y Vercel, en lugar de PHP, mantiene un solo lenguaje en el navegador y en el servidor, y permite publicar las cuatro rutas sin un hosting PHP. La persistencia de los productos nuevos en internet queda resuelta con Blob, a condición de configurar el token.

Las pruebas locales cubren el recorrido del cliente y las rutas de administración. La verificación final sobre la URL publicada queda pendiente de las variables de entorno, del almacén Blob y de un despliegue.

## 15. Recomendaciones para el jefe del taller

Estas mejoras las puede encargar el taller cuando quiera que la página se parezca más al día a día de la tienda. No cambian lo que ya funciona. Cada una se puede hacer desde el administrador o con un ajuste de la página.

1. **Poner precios reales.** Hoy cada pieza dice «Consultar». Cuando el taller fije un precio, se puede mostrar en la tarjeta y en el pedido, y dejar «Consultar» solo en lo que cambia seguido.
2. **Usar las marcas que sí se venden.** Las fotos actuales muestran el tipo de producto, sin marcas comerciales. Si el jefe indica aceite, bujía, llanta o batería de una marca concreta, esa marca puede ir en el nombre y en la etiqueta de la foto.
3. **Cambiar las fotos por las de la tienda.** Una foto del repuesto que está en Jr. Tacna o en C1 ayuda más que una foto de referencia. El administrador ya permite subir la imagen al cargar el producto.
4. **Avisar en qué tienda está la pieza.** El cliente ve dos locales. Conviene indicar si el repuesto está en Jr. Tacna, en C1 o en los dos, para que no viaje al local equivocado.
5. **Decir si hay stock.** Un aviso de «Hay» o «Agotado» evita que el cliente arme un pedido de algo que ese día no está.
6. **Armar combos del taller.** Por ejemplo, cambio de aceite con filtro, o pastillas con líquido de frenos. El cliente entendería el servicio completo y no solo la pieza suelta.
7. **Publicar el tiempo de una reparación.** En los servicios de taller se puede agregar cuánto suele demorar un mantenimiento, un cambio de aceite o un diagnóstico, siempre como referencia y no como promesa fija.
8. **Dejar por escrito la garantía.** La página ya habla de envíos y pagos. Falta una frase clara del jefe: qué cubre la garantía de un repuesto y qué cubre un trabajo de taller.
9. **Mostrar trabajos hechos.** Una sección corta con fotos de motos reparadas en el taller, con permiso del dueño de la moto, da más confianza que solo el listado de servicios.
10. **Responder siempre por los dos WhatsApp.** La página ofrece el 950 986 100 y el 945 326 240. Conviene definir quién atiende cada número y en qué horario, para que el mensaje del pedido no quede sin respuesta.
11. **Actualizar el catálogo cada semana.** El panel de administrador sirve para agregar lo que llegó y ocultar lo que ya no se vende, sin rehacer la página.
12. **Completar las preguntas frecuentes con lo que más preguntan en el mostrador.** Por ejemplo, si separan repuestos, si revisan la moto sin cita o si el flete a otra ciudad se paga antes de enviar.
