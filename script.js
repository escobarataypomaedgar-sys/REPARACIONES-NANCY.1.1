/**
 * Reparaciones de Motos Nancy
 * Formulario de contacto con validación en tiempo real y CAPTCHA.
 *
 * Toda la lógica está en este archivo. El HTML no contiene JavaScript.
 * Si el formulario es válido, los datos se envían al correo del taller.
 * La contraseña del correo no se guarda en la página.
 */

const CORREO_TALLER = "itoshisae908sheshiro@gmail.com";
const WHATSAPP_PRINCIPAL = "51950986100";
const WHATSAPP_SECUNDARIO = "51945326240";

const CATALOGO = [
  { id: "aceite-20w50", cat: "Lubricantes", nombre: "Aceite 4T 20W-50 1 L", desc: "Aceite para motos de calle. Úsalo si el manual de tu moto indica 20W-50.", destacado: true, foto: "imagenes/aceite-20w50.jpg?v=real" },
  { id: "aceite-15w50", cat: "Lubricantes", nombre: "Aceite 4T 15W-50 1 L", desc: "Aceite 4T para quien necesita viscosidad 15W-50. Confírmalo con el manual antes de abrir el envase.", destacado: true, foto: "imagenes/aceite-15w50.jpg?v=real" },
  { id: "liquido-frenos", cat: "Lubricantes", nombre: "Líquido de frenos", desc: "Para frenos hidráulicos. No mezcles DOT 3 con DOT 4: trae el envase anterior o una foto.", destacado: true, foto: "imagenes/liquido-frenos.jpg?v=real" },
  { id: "bujia", cat: "Repuestos", nombre: "Bujía", desc: "La medida cambia según el motor. Mándanos la bujía usada o el modelo de la moto.", destacado: true, foto: "imagenes/repuesto-bujia.jpg?v=real" },
  { id: "pastillas", cat: "Repuestos", nombre: "Pastillas de freno", desc: "Juego de pastillas. Indica si el freno es de disco adelante, atrás o en las dos ruedas.", destacado: true, foto: "imagenes/repuesto-pastillas.jpg?v=real" },
  { id: "arrastre", cat: "Repuestos", nombre: "Kit de arrastre", desc: "Cadena, piñón y catalina. Las medidas se toman de la cadena que ya trae la moto.", destacado: true, foto: "imagenes/repuesto-arrastre.jpg?v=real" },
  { id: "filtro", cat: "Repuestos", nombre: "Filtro de aire", desc: "Filtro según el modelo. Un filtro tapado se siente como falta de fuerza.", destacado: true, foto: "imagenes/repuesto-filtro.jpg?v=real" },
  { id: "bateria", cat: "Repuestos", nombre: "Batería", desc: "La medida y los bornes tienen que coincidir. Trae la batería vieja o una foto del compartimiento.", destacado: true, foto: "imagenes/repuesto-bateria.jpg?v=bateria2" },
  { id: "cable", cat: "Repuestos", nombre: "Cable de embrague", desc: "Cable de clutch. Indica la marca, el año y si el mando es de manillar.", destacado: false, foto: "imagenes/repuesto-cable.jpg?v=real" },
  { id: "empaques", cat: "Repuestos", nombre: "Juego de empaques", desc: "Empaques de motor. Necesitamos cilindrada y año para no entregar un juego que no sella.", destacado: false, foto: "imagenes/repuesto-empaques.jpg?v=real" },
  { id: "llanta", cat: "Repuestos", nombre: "Llanta", desc: "La medida está en el costado de la llanta actual. Mándanos esa foto.", destacado: false, foto: "imagenes/repuesto-llanta.jpg?v=real" },
  { id: "faro", cat: "Accesorios", nombre: "Faro delantero", desc: "Faro o lámpara según el casquillo de tu moto. Una foto del enchufe evita un repuesto que no entra.", destacado: false, foto: "imagenes/faro.jpg?v=real" },
  { id: "espejo", cat: "Accesorios", nombre: "Espejo retrovisor", desc: "Par de espejos. La rosca puede ser distinta en cada manillar: consúltalo antes de llevarlo.", destacado: false, foto: "imagenes/espejo.jpg?v=real" },
  { id: "punios", cat: "Accesorios", nombre: "Puños de manillar", desc: "Puños de recambio. El color se confirma en tienda porque no todos están el mismo día.", destacado: false, foto: "imagenes/punios.jpg?v=real" },
  { id: "casco", cat: "Indumentaria", nombre: "Casco", desc: "Casco de moto. La talla se prueba en tienda o la consultas por WhatsApp antes de apartarlo.", destacado: false, foto: "imagenes/casco.jpg?v=real" },
  { id: "guantes", cat: "Indumentaria", nombre: "Guantes", desc: "Guantes para manejar. Talla y color se confirman porque cambian según el modelo.", destacado: false, foto: "imagenes/guantes.jpg?v=real" },
  { id: "mantenimiento", cat: "Taller", nombre: "Mantenimiento general", desc: "Revisión periódica para detectar desgastes antes de que se vuelvan una falla.", destacado: false, foto: "imagenes/mantenimiento.jpg?v=real" },
  { id: "cambio-aceite", cat: "Taller", nombre: "Cambio de aceite", desc: "Cambio de aceite en el taller y control del nivel.", destacado: false, foto: "imagenes/cambio-aceite.jpg?v=real" },
  { id: "motor", cat: "Taller", nombre: "Reparación de motor", desc: "Cuando hay ruidos, pérdida de fuerza o el motor no responde como antes.", destacado: false, foto: "imagenes/motor.jpg?v=real" },
  { id: "electrico", cat: "Taller", nombre: "Sistema eléctrico", desc: "Luces, arranque, batería y conexiones. Primero identificamos la falla.", destacado: false, foto: "imagenes/electrico.jpg?v=real" },
  { id: "frenos-taller", cat: "Taller", nombre: "Frenos", desc: "Pastillas, balatas, líquido y ajuste para frenar con seguridad.", destacado: false, foto: "imagenes/frenos.jpg?v=real" },
  { id: "diagnostico", cat: "Taller", nombre: "Diagnóstico", desc: "Si no sabes el origen de la falla, empezamos por identificarla y te explicamos el trabajo.", destacado: false, foto: "imagenes/diagnostico.jpg?v=real" }
];

let codigoCaptcha = "";
let enviando = false;
let pedido = {};
let filtroCatalogo = "Todos";
let ordenCatalogo = "destacado";

document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {
  const formulario = document.getElementById("formulario");
  const campos = document.querySelectorAll("#formulario .entrada");

  campos.forEach(function (campo) {
    campo.addEventListener("input", alEscribir);
    campo.addEventListener("change", alEscribir);
    campo.addEventListener("blur", alSalir);
  });

  formulario.addEventListener("submit", manejarEnvio);
  document.getElementById("btn-nuevo-captcha").addEventListener("click", function () {
    generarCaptcha();
    actualizarEstadoBoton();
  });

  document.querySelectorAll("[data-scroll]").forEach(function (enlace) {
    enlace.addEventListener("click", irASeccion);
  });

  document.getElementById("btn-menu").addEventListener("click", alternarMenu);
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      const panelAdmin = document.getElementById("admin-panel");
      const loginAdmin = document.getElementById("admin-login");
      const detalle = document.getElementById("detalle");
      const panelPedido = document.getElementById("pedido");
      if (panelAdmin.open) {
        panelAdmin.close();
      } else if (loginAdmin.open) {
        loginAdmin.close();
      } else if (detalle.open) {
        detalle.close();
      } else if (panelPedido.open) {
        panelPedido.close();
      } else {
        cerrarMenu();
      }
    }
  });

  window.addEventListener("scroll", alDesplazar);

  const formBusqueda = document.getElementById("form-busqueda");
  const buscador = document.getElementById("buscador");

  if (formBusqueda) {
    formBusqueda.addEventListener("submit", function (evento) {
      evento.preventDefault();
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (buscador) {
    buscador.addEventListener("input", function () {
      if (textoBusqueda() !== "") {
        filtroCatalogo = "Todos";
        document.querySelectorAll("#filtros-catalogo .filtro").forEach(function (filtro) {
          filtro.classList.toggle("activo", filtro.getAttribute("data-cat") === "Todos");
        });
      }
      filtrarServicios();
      pintarVitrina();
    });
  }

  iniciarTienda();
  iniciarAdmin();

  generarCaptcha();
  actualizarContador();
  actualizarEstadoBoton();
  alDesplazar();
}

function textoBusqueda() {
  const campo = document.getElementById("buscador");
  return campo ? campo.value.trim().toLowerCase() : "";
}

function iniciarTienda() {
  pedido = cargarPedido();

  document.getElementById("btn-pedido").addEventListener("click", function () {
    document.getElementById("pedido").showModal();
  });

  document.getElementById("pedido-vaciar").addEventListener("click", function () {
    pedido = {};
    guardarPedido();
    pintarPedido();
  });

  document.getElementById("pedido-lista").addEventListener("click", function (evento) {
    const boton = evento.target.closest("[data-cantidad]");
    if (!boton) {
      return;
    }
    cambiarCantidad(boton.getAttribute("data-id"), Number(boton.getAttribute("data-cantidad")));
  });

  document.getElementById("filtros-catalogo").addEventListener("click", function (evento) {
    const boton = evento.target.closest("[data-cat]");
    if (!boton) {
      return;
    }
    filtroCatalogo = boton.getAttribute("data-cat");
    document.querySelectorAll("#filtros-catalogo .filtro").forEach(function (filtro) {
      filtro.classList.toggle("activo", filtro === boton);
    });
    pintarVitrina();
  });

  document.getElementById("orden-catalogo").addEventListener("change", function (evento) {
    ordenCatalogo = evento.target.value;
    pintarVitrina();
  });

  enlazarGrilla(document.getElementById("destacados-grid"));
  enlazarGrilla(document.getElementById("catalogo-grid"));

  document.getElementById("detalle-agregar").addEventListener("click", function (evento) {
    const boton = evento.currentTarget;
    agregarProducto(boton.getAttribute("data-id"));
    boton.textContent = "Agregado al pedido";
    window.setTimeout(function () {
      boton.textContent = "Agregar al pedido";
    }, 1400);
  });

  pintarVitrina();
  pintarPedido();
}

function enlazarGrilla(grilla) {
  grilla.addEventListener("click", function (evento) {
    const agregar = evento.target.closest("[data-agregar]");
    const ver = evento.target.closest("[data-ver]");

    if (agregar) {
      agregarProducto(agregar.getAttribute("data-agregar"));
    } else if (ver) {
      abrirDetalle(ver.getAttribute("data-ver"));
    }
  });
}

function cargarPedido() {
  try {
    const guardado = JSON.parse(sessionStorage.getItem("nancy-pedido") || "{}");
    if (!guardado || typeof guardado !== "object" || Array.isArray(guardado)) {
      return {};
    }

    const limpio = {};
    Object.keys(guardado).forEach(function (id) {
      const cantidad = Number(guardado[id]);
      if (buscarProducto(id) && Number.isInteger(cantidad) && cantidad > 0 && cantidad < 100) {
        limpio[id] = cantidad;
      }
    });
    return limpio;
  } catch (error) {
    return {};
  }
}

function guardarPedido() {
  sessionStorage.setItem("nancy-pedido", JSON.stringify(pedido));
}

function buscarProducto(id) {
  return obtenerCatalogo().find(function (producto) {
    return producto.id === id;
  });
}

function enlaceWhatsApp(numero, texto) {
  return "https://wa.me/" + numero + "?text=" + encodeURIComponent(texto);
}

function mensajePedido() {
  const ids = Object.keys(pedido);
  if (!ids.length) {
    return "Hola, quiero información sobre mi moto.";
  }

  const lineas = ids.map(function (id) {
    const item = buscarProducto(id);
    const nombre = item ? item.nombre : id;
    return "- " + nombre + " x" + pedido[id];
  });

  return "Hola, quiero este pedido en Reparaciones de Motos Nancy:\n" + lineas.join("\n") + "\n¿Me confirman precio y en qué tienda está?";
}

function iconoWhatsApp() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const trazo = document.createElementNS("http://www.w3.org/2000/svg", "path");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  trazo.setAttribute("d", "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3z");
  svg.appendChild(trazo);
  return svg;
}

function crearTarjeta(producto) {
  const articulo = document.createElement("article");
  const foto = document.createElement("button");
  const imagen = document.createElement("img");
  const cuerpo = document.createElement("div");
  const categoria = document.createElement("p");
  const titulo = document.createElement("h3");
  const botonTitulo = document.createElement("button");
  const descripcion = document.createElement("p");
  const ver = document.createElement("button");
  const precio = document.createElement("p");
  const acciones = document.createElement("div");
  const agregar = document.createElement("button");
  const whatsapp = document.createElement("a");

  articulo.className = "producto";
  foto.className = "producto-foto";
  foto.type = "button";
  foto.setAttribute("data-ver", producto.id);
  foto.setAttribute("aria-label", "Ver detalles de " + producto.nombre);
  if (producto.foto) {
    imagen.alt = producto.nombre;
    imagen.setAttribute("src", producto.foto);
    imagen.className = "pieza";
    foto.appendChild(imagen);
  }

  cuerpo.className = "producto-cuerpo";
  categoria.className = "tarjeta-cat";
  categoria.textContent = producto.cat;
  botonTitulo.type = "button";
  botonTitulo.setAttribute("data-ver", producto.id);
  botonTitulo.textContent = producto.nombre;
  titulo.appendChild(botonTitulo);
  descripcion.className = "producto-desc";
  descripcion.textContent = producto.desc;
  ver.className = "enlace-detalle";
  ver.type = "button";
  ver.setAttribute("data-ver", producto.id);
  ver.textContent = "Ver detalles →";
  precio.className = "producto-precio";
  precio.textContent = "Consultar";
  acciones.className = "producto-acciones";
  agregar.className = "btn btn-rojo";
  agregar.type = "button";
  agregar.setAttribute("data-agregar", producto.id);
  agregar.textContent = "Agregar al pedido";
  whatsapp.className = "btn btn-whatsapp";
  whatsapp.setAttribute("href", enlaceWhatsApp(WHATSAPP_PRINCIPAL, "Hola, quiero información sobre " + producto.nombre + "."));
  whatsapp.setAttribute("target", "_blank");
  whatsapp.setAttribute("rel", "noopener noreferrer");
  whatsapp.setAttribute("aria-label", "Pedir " + producto.nombre + " por WhatsApp");
  whatsapp.appendChild(iconoWhatsApp());
  acciones.appendChild(agregar);
  acciones.appendChild(whatsapp);

  cuerpo.appendChild(categoria);
  cuerpo.appendChild(titulo);
  cuerpo.appendChild(descripcion);
  cuerpo.appendChild(ver);
  cuerpo.appendChild(precio);
  cuerpo.appendChild(acciones);
  articulo.appendChild(foto);
  articulo.appendChild(cuerpo);
  return articulo;
}

function productosVisibles() {
  const texto = textoBusqueda();

  const lista = obtenerCatalogo().filter(function (producto) {
    const coincideTexto = texto === "" || (producto.nombre + " " + producto.cat + " " + producto.desc).toLowerCase().indexOf(texto) !== -1;
    const coincideCat = filtroCatalogo === "Todos" || producto.cat === filtroCatalogo;
    return coincideTexto && coincideCat;
  });

  lista.sort(function (a, b) {
    if (ordenCatalogo === "nombre") {
      return a.nombre.localeCompare(b.nombre, "es");
    }
    if (ordenCatalogo === "categoria") {
      return a.cat.localeCompare(b.cat, "es") || a.nombre.localeCompare(b.nombre, "es");
    }
    return Number(b.destacado) - Number(a.destacado) || a.nombre.localeCompare(b.nombre, "es");
  });

  return lista;
}

function pintarGrilla(id, lista) {
  const grilla = document.getElementById(id);
  grilla.replaceChildren();
  lista.forEach(function (producto) {
    grilla.appendChild(crearTarjeta(producto));
  });
}

function pintarVitrina() {
  const texto = textoBusqueda();
  const destacados = obtenerCatalogo().filter(function (producto) {
    const coincide = texto === "" || (producto.nombre + " " + producto.cat + " " + producto.desc).toLowerCase().indexOf(texto) !== -1;
    return producto.destacado && coincide;
  });
  const catalogo = productosVisibles();

  document.getElementById("destacados").hidden = destacados.length === 0;
  pintarGrilla("destacados-grid", destacados);
  pintarGrilla("catalogo-grid", catalogo);
  document.getElementById("sin-catalogo").hidden = catalogo.length !== 0;
}

function abrirDetalle(id) {
  const producto = buscarProducto(id);
  const detalle = document.getElementById("detalle");
  if (!producto) {
    return;
  }

  const foto = document.getElementById("detalle-foto");
  const mensaje = "Hola, quiero información sobre " + producto.nombre + ".";

  document.getElementById("detalle-cat").textContent = producto.cat;
  document.getElementById("detalle-titulo").textContent = producto.nombre;
  document.getElementById("detalle-texto").textContent = producto.desc;
  document.getElementById("detalle-agregar").textContent = "Agregar al pedido";
  document.getElementById("detalle-agregar").setAttribute("data-id", producto.id);
  document.getElementById("detalle-wa").setAttribute("href", enlaceWhatsApp(WHATSAPP_PRINCIPAL, mensaje));
  document.getElementById("detalle-wa-2").setAttribute("href", enlaceWhatsApp(WHATSAPP_SECUNDARIO, mensaje));

  if (producto.foto) {
    foto.hidden = false;
    foto.alt = producto.nombre;
    foto.setAttribute("src", producto.foto);
  } else {
    foto.hidden = true;
    foto.alt = "";
    foto.removeAttribute("src");
  }

  detalle.showModal();
}

function agregarProducto(id) {
  if (!buscarProducto(id)) {
    return;
  }
  pedido[id] = (pedido[id] || 0) + 1;
  guardarPedido();
  pintarPedido();
}

function cambiarCantidad(id, delta) {
  const siguiente = (pedido[id] || 0) + delta;
  if (siguiente <= 0) {
    delete pedido[id];
  } else {
    pedido[id] = siguiente;
  }
  guardarPedido();
  pintarPedido();
}

function pintarPedido() {
  const lista = document.getElementById("pedido-lista");
  const ids = Object.keys(pedido);
  const total = ids.reduce(function (suma, id) {
    return suma + pedido[id];
  }, 0);
  const badge = document.getElementById("pedido-cantidad");
  const mensaje = mensajePedido();

  lista.replaceChildren();
  ids.forEach(function (id) {
    const producto = buscarProducto(id);
    const linea = document.createElement("div");
    const datos = document.createElement("p");
    const nombre = document.createElement("strong");
    const cantidad = document.createElement("div");
    const menos = document.createElement("button");
    const numero = document.createElement("span");
    const mas = document.createElement("button");

    linea.className = "linea-pedido";
    nombre.textContent = producto ? producto.nombre : id;
    datos.appendChild(nombre);
    datos.appendChild(document.createTextNode(producto ? producto.cat : ""));
    cantidad.className = "cantidad";
    menos.type = "button";
    menos.setAttribute("data-id", id);
    menos.setAttribute("data-cantidad", "-1");
    menos.setAttribute("aria-label", "Quitar uno");
    menos.textContent = "−";
    numero.textContent = String(pedido[id]);
    mas.type = "button";
    mas.setAttribute("data-id", id);
    mas.setAttribute("data-cantidad", "1");
    mas.setAttribute("aria-label", "Agregar uno");
    mas.textContent = "+";
    cantidad.appendChild(menos);
    cantidad.appendChild(numero);
    cantidad.appendChild(mas);
    linea.appendChild(datos);
    linea.appendChild(cantidad);
    lista.appendChild(linea);
  });

  badge.hidden = total === 0;
  badge.textContent = String(total);
  document.getElementById("pedido-vacio").hidden = total !== 0;
  document.getElementById("pedido-vaciar").hidden = total === 0;
  document.getElementById("pedido-wa-1").setAttribute("href", enlaceWhatsApp(WHATSAPP_PRINCIPAL, mensaje));
  document.getElementById("pedido-wa-2").setAttribute("href", enlaceWhatsApp(WHATSAPP_SECUNDARIO, mensaje));
}

function filtrarServicios() {
  const texto = document.getElementById("buscador").value.trim().toLowerCase();
  const tarjetas = document.querySelectorAll(".servicios-grid .tarjeta");
  let visibles = 0;

  tarjetas.forEach(function (tarjeta) {
    const coincide = tarjeta.textContent.toLowerCase().indexOf(texto) !== -1;
    tarjeta.hidden = texto !== "" && !coincide;
    if (!tarjeta.hidden) {
      visibles += 1;
    }
  });

  const vacio = document.getElementById("sin-resultados");
  if (vacio) {
    vacio.hidden = visibles !== 0;
  }
}

/* =========================================================
   NAVEGACIÓN
   El enlace Contacto desplaza la página hasta el formulario.
   ========================================================= */

function irASeccion(evento) {
  const destino = document.querySelector(evento.currentTarget.getAttribute("href"));
  if (!destino) {
    return;
  }

  evento.preventDefault();
  destino.scrollIntoView({ behavior: "smooth", block: "start" });
  cerrarMenu();
}

function alternarMenu() {
  const menu = document.getElementById("menu-principal");
  const boton = document.getElementById("btn-menu");
  const abierto = menu.classList.toggle("abierto");

  boton.setAttribute("aria-expanded", abierto ? "true" : "false");
  boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

function cerrarMenu() {
  const menu = document.getElementById("menu-principal");
  const boton = document.getElementById("btn-menu");

  menu.classList.remove("abierto");
  boton.setAttribute("aria-expanded", "false");
  boton.setAttribute("aria-label", "Abrir menú");
}

function alDesplazar() {
  const encabezado = document.getElementById("encabezado");
  encabezado.classList.toggle("elevado", window.scrollY > 8);

  const enlaces = document.querySelectorAll("#menu-principal a[href^='#']");
  const secciones = new Set();
  enlaces.forEach(function (enlace) {
    secciones.add(enlace.getAttribute("href").slice(1));
  });

  let seccionActual = "inicio";
  document.querySelectorAll("main section").forEach(function (seccion) {
    if (secciones.has(seccion.id) && seccion.getBoundingClientRect().top <= 180) {
      seccionActual = seccion.id;
    }
  });

  enlaces.forEach(function (enlace) {
    enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + seccionActual);
  });
}

/* =========================================================
   VALIDACIÓN
   Cada función devuelve un mensaje de error o una cadena vacía
   cuando el valor ya es correcto.
   ========================================================= */

function validarNombre(valor) {
  const texto = valor.trim();

  if (texto === "") {
    return "Ingresa tu nombre completo.";
  }

  if (texto.length < 3) {
    return "El nombre debe tener al menos 3 caracteres.";
  }

  if (/^[\d\s]+$/.test(texto)) {
    return "El nombre no puede contener únicamente números.";
  }

  return "";
}

function validarCorreo(valor) {
  const texto = valor.trim();
  const formato = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (texto === "") {
    return "Ingresa tu correo electrónico.";
  }

  if (!formato.test(texto)) {
    return "El correo electrónico no tiene un formato válido.";
  }

  return "";
}

function validarCelular(valor) {
  if (valor === "") {
    return "Ingresa tu número de celular.";
  }

  if (!/^\d{9}$/.test(valor)) {
    return "El celular debe contener exactamente 9 números.";
  }

  return "";
}

function validarAsunto(valor) {
  const texto = valor.trim();

  if (texto === "") {
    return "Ingresa el asunto.";
  }

  if (texto.length < 5) {
    return "El asunto debe tener al menos 5 caracteres.";
  }

  return "";
}

function validarServicio(valor) {
  if (valor === "") {
    return "Selecciona un tipo de servicio.";
  }

  return "";
}

function validarMensaje(valor) {
  const texto = valor.trim();

  if (texto === "") {
    return "Escribe tu mensaje.";
  }

  if (texto.length < 10) {
    return "El mensaje debe tener al menos 10 caracteres.";
  }

  return "";
}

function obtenerMensaje(id) {
  const valor = document.getElementById(id).value;

  switch (id) {
    case "nombre":
      return validarNombre(valor);
    case "correo":
      return validarCorreo(valor);
    case "celular":
      return validarCelular(valor);
    case "asunto":
      return validarAsunto(valor);
    case "servicio":
      return validarServicio(valor);
    case "mensaje":
      return validarMensaje(valor);
    default:
      return "Revisa este campo.";
  }
}

/**
 * mensaje === null  -> el campo vuelve al estado neutro
 * mensaje === ""    -> el campo es válido
 * cualquier texto   -> se muestra el error
 */
function pintarCampo(id, mensaje) {
  const entrada = document.getElementById(id);
  const grupo = entrada.closest(".field");
  const error = grupo.querySelector(".error");
  const icono = grupo.querySelector(".status-icon");

  grupo.classList.remove("valido", "invalido");
  icono.textContent = "";
  error.textContent = "";
  error.classList.remove("visible");
  entrada.removeAttribute("aria-invalid");

  if (mensaje === null) {
    return;
  }

  if (mensaje === "") {
    grupo.classList.add("valido");
    icono.textContent = "✓";
    entrada.setAttribute("aria-invalid", "false");
    return;
  }

  grupo.classList.add("invalido");
  error.textContent = mensaje;
  error.classList.add("visible");
  entrada.setAttribute("aria-invalid", "true");
}

function evaluarCampo(id) {
  const mensaje = obtenerMensaje(id);
  pintarCampo(id, mensaje);
  return mensaje;
}

function actualizarContador() {
  const cantidad = document.getElementById("mensaje").value.trim().length;
  const contador = document.getElementById("contador-mensaje");
  const textoCantidad = cantidad === 1 ? "carácter" : "caracteres";

  contador.textContent = cantidad + " " + textoCantidad + " (mínimo 10)";
  contador.classList.toggle("suficiente", cantidad >= 10);
}

function alEscribir(evento) {
  const campo = evento.target;

  if (campo.id === "celular") {
    campo.value = campo.value.replace(/\D/g, "").slice(0, 9);
  }

  if (campo.id === "captcha") {
    campo.value = campo.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, codigoCaptcha.length);
    evaluarCaptcha(false);
    actualizarEstadoBoton();
    return;
  }

  if (campo.id === "mensaje") {
    actualizarContador();
  }

  const escribio = campo.value.trim() !== "";
  if (campo.dataset.tocado === "true" || escribio) {
    evaluarCampo(campo.id);
  } else {
    pintarCampo(campo.id, null);
  }

  actualizarEstadoBoton();
}

function alSalir(evento) {
  const campo = evento.target;
  campo.dataset.tocado = "true";

  if (campo.id === "captcha") {
    evaluarCaptcha(true);
  } else {
    evaluarCampo(campo.id);
  }

  actualizarEstadoBoton();
}

/* =========================================================
   CAPTCHA
   El código vive en memoria y el recuadro se reconstruye
   cada vez que se pide otro código.
   ========================================================= */

function crearCodigo() {
  // Se omiten 0, O, 1 e I para que el código se pueda leer en la exposición.
  const caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const longitud = Math.random() < 0.5 ? 5 : 6;
  let codigo = "";

  for (let i = 0; i < longitud; i += 1) {
    const indice = Math.floor(Math.random() * caracteres.length);
    codigo += caracteres.charAt(indice);
  }

  return codigo;
}

function generarCaptcha() {
  codigoCaptcha = crearCodigo();

  const caja = document.getElementById("captcha-visual");
  caja.textContent = "";
  dibujarRuido(caja);
  dibujarCaracteres(caja, codigoCaptcha);

  const entrada = document.getElementById("captcha");
  entrada.value = "";
  entrada.setAttribute("maxlength", String(codigoCaptcha.length));
  delete entrada.dataset.tocado;

  const grupo = document.getElementById("field-captcha");
  grupo.classList.remove("valido", "invalido");
  entrada.removeAttribute("aria-invalid");
  grupo.querySelector(".status-icon").textContent = "";

  const feedback = document.getElementById("feedback-captcha");
  feedback.textContent = "";
  feedback.classList.remove("visible", "es-ok", "es-error");
}

function dibujarRuido(caja) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 320 90");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("captcha-ruido");

  for (let i = 0; i < 6; i += 1) {
    const linea = document.createElementNS("http://www.w3.org/2000/svg", "line");
    linea.setAttribute("x1", "0");
    linea.setAttribute("x2", "320");
    linea.setAttribute("y1", String(Math.floor(Math.random() * 90)));
    linea.setAttribute("y2", String(Math.floor(Math.random() * 90)));
    linea.setAttribute("stroke", i % 2 === 0 ? "rgba(255, 42, 42, 0.55)" : "rgba(255, 255, 255, 0.35)");
    linea.setAttribute("stroke-width", String(1 + (i % 3)));
    svg.appendChild(linea);
  }

  for (let i = 0; i < 12; i += 1) {
    const punto = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    punto.setAttribute("cx", String(Math.floor(Math.random() * 320)));
    punto.setAttribute("cy", String(Math.floor(Math.random() * 90)));
    punto.setAttribute("r", (1 + Math.random() * 1.5).toFixed(1));
    punto.setAttribute("fill", "rgba(255, 255, 255, 0.28)");
    svg.appendChild(punto);
  }

  caja.appendChild(svg);
}

function dibujarCaracteres(caja, codigo) {
  const colores = ["#f5f5f5", "#ff4d4d", "#ffffff", "#ffb4b4"];

  codigo.split("").forEach(function (caracter, indice) {
    const letra = document.createElement("span");
    const giro = (Math.random() * 32 - 16).toFixed(1);
    const desplazamiento = (Math.random() * 12 - 6).toFixed(1);

    letra.className = "captcha-char";
    letra.textContent = caracter;
    letra.style.transform = "rotate(" + giro + "deg) translateY(" + desplazamiento + "px)";
    letra.style.color = colores[indice % colores.length];
    letra.style.fontSize = (1.7 + Math.random() * 0.45).toFixed(2) + "rem";
    caja.appendChild(letra);
  });
}

function evaluarCaptcha(forzar) {
  const entrada = document.getElementById("captcha");
  const valor = entrada.value.trim().toUpperCase();
  let estado = "neutral";
  let mensaje = "";

  if (valor === "") {
    mensaje = "Escribe el código CAPTCHA.";
    estado = forzar || entrada.dataset.tocado === "true" ? "invalido" : "neutral";
  } else if (valor === codigoCaptcha) {
    estado = "valido";
  } else if (forzar || entrada.dataset.tocado === "true" || valor.length >= codigoCaptcha.length) {
    mensaje = "Código CAPTCHA incorrecto. Inténtalo nuevamente.";
    estado = "invalido";
  }

  pintarCaptcha(estado, mensaje);
  return estado === "valido";
}

function pintarCaptcha(estado, mensajeError) {
  const grupo = document.getElementById("field-captcha");
  const entrada = document.getElementById("captcha");
  const feedback = document.getElementById("feedback-captcha");
  const icono = grupo.querySelector(".status-icon");

  grupo.classList.remove("valido", "invalido");
  feedback.classList.remove("visible", "es-ok", "es-error");
  icono.textContent = "";
  feedback.textContent = "";
  entrada.removeAttribute("aria-invalid");

  if (estado === "valido") {
    grupo.classList.add("valido");
    icono.textContent = "✓";
    feedback.textContent = "CAPTCHA verificado correctamente.";
    feedback.classList.add("visible", "es-ok");
    entrada.setAttribute("aria-invalid", "false");
    return;
  }

  if (estado === "invalido") {
    grupo.classList.add("invalido");
    feedback.textContent = mensajeError;
    feedback.classList.add("visible", "es-error");
    entrada.setAttribute("aria-invalid", "true");
  }
}

function formularioCompleto() {
  const ids = ["nombre", "correo", "celular", "asunto", "servicio", "mensaje"];
  const camposListos = ids.every(function (id) {
    return obtenerMensaje(id) === "";
  });
  const captchaListo = document.getElementById("captcha").value.trim().toUpperCase() === codigoCaptcha;

  return camposListos && captchaListo;
}

function actualizarEstadoBoton() {
  if (enviando) {
    return;
  }

  const listo = formularioCompleto();
  const boton = document.getElementById("btn-enviar");
  const estado = document.getElementById("estado-formulario");

  boton.classList.toggle("listo", listo);
  boton.setAttribute("aria-disabled", listo ? "false" : "true");
  estado.textContent = listo
    ? "Todo listo. Ya puedes enviar tu mensaje."
    : "Completa y corrige los campos para enviar tu mensaje.";
}

/* =========================================================
   ENVÍO
   preventDefault evita la recarga. Si todo es válido, fetch
   envía los datos al correo del taller y después el DOM
   muestra el aviso, limpia los campos y pide otro CAPTCHA.
   ========================================================= */

function manejarEnvio(evento) {
  evento.preventDefault();

  if (enviando) {
    return;
  }

  const ids = ["nombre", "correo", "celular", "asunto", "servicio", "mensaje"];
  let primeroInvalido = null;

  ids.forEach(function (id) {
    const campo = document.getElementById(id);
    campo.dataset.tocado = "true";
    const mensaje = evaluarCampo(id);

    if (mensaje && !primeroInvalido) {
      primeroInvalido = campo;
    }
  });

  const captcha = document.getElementById("captcha");
  captcha.dataset.tocado = "true";

  if (!evaluarCaptcha(true) && !primeroInvalido) {
    primeroInvalido = captcha;
  }

  actualizarEstadoBoton();

  if (primeroInvalido) {
    primeroInvalido.focus();
    return;
  }

  enviarCorreo();
}

function enviarCorreo() {
  const boton = document.getElementById("btn-enviar");
  const estado = document.getElementById("estado-formulario");
  const asunto = document.getElementById("asunto").value.trim();
  const correo = document.getElementById("correo").value.trim();

  enviando = true;
  boton.disabled = true;
  boton.textContent = "Enviando...";
  estado.textContent = "Enviando tu mensaje al taller...";
  ocultarAviso();

  fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CORREO_TALLER), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      _subject: "Nuevo contacto: " + asunto,
      _template: "table",
      _captcha: "false",
      _replyto: correo,
      "Nombre completo": document.getElementById("nombre").value.trim(),
      "Correo electrónico": correo,
      "Número de celular": document.getElementById("celular").value.trim(),
      Asunto: asunto,
      "Tipo de servicio": document.getElementById("servicio").value,
      Mensaje: document.getElementById("mensaje").value.trim()
    })
  })
    .then(function (respuesta) {
      return respuesta.json().then(function (cuerpo) {
        return { ok: respuesta.ok, cuerpo: cuerpo };
      });
    })
    .then(function (resultado) {
      const mensajeServicio = resultado.cuerpo && resultado.cuerpo.message ? resultado.cuerpo.message : "";
      const enviado = resultado.ok && String(resultado.cuerpo && resultado.cuerpo.success).toLowerCase() === "true";

      if (enviado) {
        mostrarExito();
        limpiarFormulario();
        return;
      }

      if (/activat/i.test(mensajeServicio)) {
        mostrarAviso(
          "Revisa " + CORREO_TALLER + " y abre el correo de activación. Después vuelve a enviar el mensaje.",
          false
        );
        return;
      }

      mostrarAviso("No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.", false);
    })
    .catch(function () {
      mostrarAviso("No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo.", false);
    })
    .finally(function () {
      enviando = false;
      boton.disabled = false;
      boton.textContent = "Enviar mensaje";
      actualizarEstadoBoton();
      document.getElementById("aviso-exito").scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

function mostrarExito() {
  mostrarAviso("¡Mensaje enviado correctamente! Nos comunicaremos contigo pronto.", true);
}

function mostrarAviso(texto, esExito) {
  const aviso = document.getElementById("aviso-exito");
  aviso.textContent = texto;
  aviso.classList.remove("visible", "error");

  if (!esExito) {
    aviso.classList.add("error");
  }

  void aviso.offsetWidth;
  aviso.classList.add("visible");
}

function ocultarAviso() {
  const aviso = document.getElementById("aviso-exito");
  aviso.textContent = "";
  aviso.classList.remove("visible", "error");
}

function limpiarFormulario() {
  document.getElementById("formulario").reset();

  document.querySelectorAll(".field").forEach(function (grupo) {
    grupo.classList.remove("valido", "invalido");
  });

  document.querySelectorAll(".status-icon").forEach(function (icono) {
    icono.textContent = "";
  });

  document.querySelectorAll(".error").forEach(function (error) {
    error.textContent = "";
    error.classList.remove("visible");
  });

  document.querySelectorAll("#formulario input, #formulario select, #formulario textarea").forEach(function (campo) {
    campo.removeAttribute("aria-invalid");
    delete campo.dataset.tocado;
  });

  actualizarContador();
  generarCaptcha();
  actualizarEstadoBoton();
}

/* =========================================================
   ADMINISTRADOR
   El nombre del taller en Contacto no parece un botón.
   Tres toques seguidos abren el inicio de sesión.
   La clave y los productos los guarda el servidor.
   ========================================================= */

const CATEGORIAS_ADMIN = ["Repuestos", "Lubricantes", "Accesorios", "Indumentaria", "Taller"];

let toquesMarca = 0;
let relojMarca = 0;
let editandoAdmin = "";
let fotoAdmin = "";
let idPorQuitar = "";
let sesionAdmin = false;
let datosServidor = { extras: [], cambios: {}, ocultos: [] };

function iniciarAdmin() {
  const marca = document.getElementById("marca-contacto");
  marca.addEventListener("click", function () {
    const ahora = Date.now();
    if (ahora - relojMarca > 900) {
      toquesMarca = 0;
    }
    relojMarca = ahora;
    toquesMarca += 1;
    if (toquesMarca < 3) {
      return;
    }
    toquesMarca = 0;
    window.getSelection().removeAllRanges();
    abrirAccesoAdmin();
  });

  document.getElementById("form-admin-login").addEventListener("submit", entrarAdmin);
  document.getElementById("admin-login-cerrar").addEventListener("click", function () {
    document.getElementById("admin-login").close();
  });
  document.getElementById("admin-panel-cerrar").addEventListener("click", function () {
    document.getElementById("admin-panel").close();
  });
  document.getElementById("form-admin-producto").addEventListener("submit", guardarProductoAdmin);
  document.getElementById("admin-cancelar").addEventListener("click", limpiarFormularioAdmin);
  document.getElementById("admin-salir").addEventListener("click", cerrarSesionAdmin);
  document.getElementById("admin-foto").addEventListener("change", elegirFotoAdmin);
  document.getElementById("admin-lista").addEventListener("click", clicListaAdmin);
  document.getElementById("admin-ocultos").addEventListener("click", clicOcultosAdmin);
  document.getElementById("admin-eliminar-si").addEventListener("click", confirmarQuitarProducto);
  document.getElementById("admin-eliminar-no").addEventListener("click", cerrarQuitarProducto);
  document.getElementById("admin-eliminar").addEventListener("click", function (evento) {
    if (evento.target.id === "admin-eliminar") {
      cerrarQuitarProducto();
    }
  });

  fetch("/api/sesion", { credentials: "same-origin" })
    .then(function (respuesta) { return respuesta.json(); })
    .then(function (cuerpo) { sesionAdmin = cuerpo.activa === true; })
    .catch(function () { sesionAdmin = false; });

  fetch("/api/productos", { credentials: "same-origin" })
    .then(function (respuesta) { return respuesta.json(); })
    .then(function (datos) {
      datosServidor = datos && datos.extras ? datos : datosServidor;
      pintarVitrina();
    })
    .catch(function () {});
}

function abrirAccesoAdmin() {
  if (sesionAdmin) {
    abrirPanelAdmin();
    return;
  }
  prepararLoginAdmin();
  document.getElementById("admin-login").showModal();
  document.getElementById("admin-usuario").focus();
}

function prepararLoginAdmin() {
  document.getElementById("admin-login-ayuda").textContent = "Escribe el usuario y la clave.";
  document.getElementById("admin-login-enviar").textContent = "Entrar";
  document.getElementById("admin-usuario").value = "";
  document.getElementById("admin-clave").value = "";
  mostrarAvisoAdmin("admin-login-error", "");
}

function entrarAdmin(evento) {
  evento.preventDefault();
  const usuario = document.getElementById("admin-usuario").value.trim().toLowerCase();
  const clave = document.getElementById("admin-clave").value;

  if (usuario === "" || clave === "") {
    mostrarAvisoAdmin("admin-login-error", "Escribe el usuario y la clave.");
    return;
  }

  fetch("/api/login", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario: usuario, clave: clave })
  }).then(function (respuesta) {
    return respuesta.json().then(function (cuerpo) {
      if (!respuesta.ok) {
        mostrarAvisoAdmin("admin-login-error", cuerpo.mensaje || "El usuario o la clave no son correctos.");
        return;
      }
      sesionAdmin = true;
      document.getElementById("admin-login").close();
      abrirPanelAdmin();
    });
  }).catch(function () {
    mostrarAvisoAdmin("admin-login-error", "No se pudo conectar con el servidor.");
  });
}

function abrirPanelAdmin() {
  limpiarFormularioAdmin();
  pintarListaAdmin();
  document.getElementById("admin-panel").showModal();
}

function cerrarSesionAdmin() {
  fetch("/api/logout", { method: "POST", credentials: "same-origin" }).finally(function () {
    sesionAdmin = false;
    document.getElementById("admin-panel").close();
  });
}

function leerDatosAdmin() {
  return {
    extras: Array.isArray(datosServidor.extras) ? datosServidor.extras : [],
    cambios: datosServidor.cambios && typeof datosServidor.cambios === "object" ? datosServidor.cambios : {},
    ocultos: Array.isArray(datosServidor.ocultos) ? datosServidor.ocultos : []
  };
}

function guardarDatosAdmin(datos) {
  return fetch("/api/productos", {
    method: "PUT",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos)
  }).then(function (respuesta) {
    return respuesta.json().then(function (cuerpo) {
      if (!respuesta.ok) {
        throw new Error(cuerpo.mensaje || "No se pudo guardar.");
      }
      datosServidor = cuerpo.datos || datos;
    });
  });
}

function obtenerCatalogo() {
  const datos = leerDatosAdmin();
  const base = CATALOGO.filter(function (producto) {
    return datos.ocultos.indexOf(producto.id) === -1;
  }).map(function (producto) {
    const cambio = datos.cambios[producto.id];
    if (!cambio) {
      return producto;
    }
    return {
      id: producto.id,
      cat: cambio.cat || producto.cat,
      nombre: cambio.nombre || producto.nombre,
      desc: cambio.desc || producto.desc,
      destacado: typeof cambio.destacado === "boolean" ? cambio.destacado : producto.destacado,
      foto: cambio.foto || producto.foto
    };
  });

  const extras = datos.extras.filter(function (producto) {
    return producto && producto.id && producto.nombre && CATEGORIAS_ADMIN.indexOf(producto.cat) !== -1;
  });

  return base.concat(extras);
}

function elegirFotoAdmin(evento) {
  const archivo = evento.target.files && evento.target.files[0];
  if (!archivo) {
    return;
  }
  if (!archivo.type.startsWith("image/")) {
    mostrarAvisoAdmin("admin-producto-error", "Elige una imagen.");
    evento.target.value = "";
    return;
  }

  reducirFoto(archivo).then(function (dataUrl) {
    fotoAdmin = dataUrl;
    const preview = document.getElementById("admin-preview");
    preview.src = dataUrl;
    preview.hidden = false;
    document.getElementById("admin-foto-texto").textContent = "Cambiar foto";
    mostrarAvisoAdmin("admin-producto-error", "");
  }).catch(function () {
    mostrarAvisoAdmin("admin-producto-error", "No se pudo leer esa imagen.");
  });
}

function reducirFoto(archivo) {
  return new Promise(function (resolve, reject) {
    const lector = new FileReader();
    lector.onerror = reject;
    lector.onload = function () {
      const imagen = new Image();
      imagen.onerror = reject;
      imagen.onload = function () {
        const maximo = 900;
        let ancho = imagen.width;
        let alto = imagen.height;
        const escala = Math.min(1, maximo / ancho, maximo / alto);
        ancho = Math.max(1, Math.round(ancho * escala));
        alto = Math.max(1, Math.round(alto * escala));
        const lienzo = document.createElement("canvas");
        lienzo.width = ancho;
        lienzo.height = alto;
        lienzo.getContext("2d").drawImage(imagen, 0, 0, ancho, alto);
        resolve(lienzo.toDataURL("image/jpeg", 0.82));
      };
      imagen.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
}

function guardarProductoAdmin(evento) {
  evento.preventDefault();
  const nombre = document.getElementById("admin-nombre").value.trim();
  const cat = document.getElementById("admin-cat").value;
  const desc = document.getElementById("admin-desc").value.trim();
  const destacado = document.getElementById("admin-destacado").checked;

  if (nombre.length < 2) {
    mostrarAvisoAdmin("admin-producto-error", "Escribe el nombre del producto.");
    return;
  }
  if (CATEGORIAS_ADMIN.indexOf(cat) === -1) {
    mostrarAvisoAdmin("admin-producto-error", "Elige una categoría.");
    return;
  }
  if (desc.length < 10) {
    mostrarAvisoAdmin("admin-producto-error", "La descripción debe tener al menos 10 caracteres.");
    return;
  }
  if (!editandoAdmin && !fotoAdmin) {
    mostrarAvisoAdmin("admin-producto-error", "Agrega una foto del producto.");
    return;
  }

  const datos = leerDatosAdmin();
  const id = editandoAdmin || crearIdProducto(nombre);
  const actual = buscarProducto(id);
  const producto = {
    id: id,
    cat: cat,
    nombre: nombre,
    desc: desc,
    destacado: destacado,
    foto: fotoAdmin || (actual ? actual.foto : "")
  };

  const esNuevo = datos.extras.some(function (item) { return item.id === id; }) || CATALOGO.every(function (item) { return item.id !== id; });
  if (esNuevo && !editandoAdmin) {
    datos.extras.push(producto);
  } else if (datos.extras.some(function (item) { return item.id === id; })) {
    datos.extras = datos.extras.map(function (item) {
      return item.id === id ? producto : item;
    });
  } else {
    datos.cambios[id] = producto;
  }

  guardarDatosAdmin(datos).then(function () {
    pintarVitrina();
    pintarPedido();
    limpiarFormularioAdmin();
    pintarListaAdmin();
  }).catch(function (error) {
    mostrarAvisoAdmin("admin-producto-error", error.message || "No se pudo guardar el producto.");
  });
}

function crearIdProducto(nombre) {
  const base = nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "producto";
  const usados = obtenerCatalogo().map(function (producto) { return producto.id; });
  let id = base;
  let numero = 2;
  while (usados.indexOf(id) !== -1) {
    id = base + "-" + numero;
    numero += 1;
  }
  return id;
}

function limpiarFormularioAdmin() {
  editandoAdmin = "";
  fotoAdmin = "";
  document.getElementById("form-admin-producto").reset();
  const preview = document.getElementById("admin-preview");
  preview.hidden = true;
  preview.removeAttribute("src");
  document.getElementById("admin-cancelar").hidden = true;
  document.getElementById("admin-form-titulo").textContent = "Nuevo producto";
  document.getElementById("admin-foto-texto").textContent = "Toca para subir la foto del producto";
  mostrarAvisoAdmin("admin-producto-error", "");
}

function pintarListaAdmin() {
  const lista = document.getElementById("admin-lista");
  const datos = leerDatosAdmin();
  const productos = obtenerCatalogo();
  lista.replaceChildren();
  document.getElementById("admin-resumen").textContent = productos.length + " productos publicados. Los nuevos quedan guardados en el servidor.";

  productos.forEach(function (producto) {
    const fila = document.createElement("article");
    const foto = document.createElement("img");
    const texto = document.createElement("div");
    const nombre = document.createElement("strong");
    const meta = document.createElement("p");
    const acciones = document.createElement("div");
    const editar = document.createElement("button");
    const quitar = document.createElement("button");

    fila.className = "admin-tarjeta";
    foto.src = producto.foto;
    foto.alt = "";
    nombre.textContent = producto.nombre;
    meta.textContent = producto.cat + (producto.destacado ? " · Destacado" : "");
    editar.type = "button";
    editar.className = "btn btn-borde";
    editar.setAttribute("data-editar", producto.id);
    editar.textContent = "Editar";
    quitar.type = "button";
    quitar.className = "btn btn-borde";
    quitar.setAttribute("data-quitar", producto.id);
    quitar.textContent = "Quitar";
    acciones.className = "admin-tarjeta-acciones";
    texto.appendChild(nombre);
    texto.appendChild(meta);
    acciones.appendChild(editar);
    acciones.appendChild(quitar);
    texto.appendChild(acciones);
    fila.appendChild(foto);
    fila.appendChild(texto);
    lista.appendChild(fila);
  });

  const ocultos = document.getElementById("admin-ocultos");
  ocultos.replaceChildren();
  if (!datos.ocultos.length) {
    return;
  }

  const titulo = document.createElement("p");
  titulo.className = "admin-ayuda";
  titulo.textContent = "Ocultos del catálogo";
  ocultos.appendChild(titulo);
  datos.ocultos.forEach(function (id) {
    const original = CATALOGO.find(function (producto) { return producto.id === id; });
    const fila = document.createElement("article");
    const nombre = document.createElement("strong");
    const mostrar = document.createElement("button");
    fila.className = "admin-fila";
    nombre.textContent = original ? original.nombre : id;
    mostrar.type = "button";
    mostrar.className = "btn btn-borde";
    mostrar.setAttribute("data-mostrar", id);
    mostrar.textContent = "Mostrar";
    fila.appendChild(nombre);
    fila.appendChild(mostrar);
    ocultos.appendChild(fila);
  });
}

function clicListaAdmin(evento) {
  const editar = evento.target.closest("[data-editar]");
  const quitar = evento.target.closest("[data-quitar]");
  if (editar) {
    cargarProductoAdmin(editar.getAttribute("data-editar"));
  } else if (quitar) {
    quitarProductoAdmin(quitar.getAttribute("data-quitar"));
  }
}

function clicOcultosAdmin(evento) {
  const boton = evento.target.closest("[data-mostrar]");
  if (!boton) {
    return;
  }
  const id = boton.getAttribute("data-mostrar");
  const datos = leerDatosAdmin();
  datos.ocultos = datos.ocultos.filter(function (item) { return item !== id; });
  guardarDatosAdmin(datos).then(function () {
    pintarVitrina();
    pintarListaAdmin();
  }).catch(function (error) {
    window.alert(error.message || "No se pudo mostrar el producto.");
  });
}

function cargarProductoAdmin(id) {
  const producto = buscarProducto(id);
  if (!producto) {
    return;
  }
  editandoAdmin = id;
  fotoAdmin = "";
  document.getElementById("admin-nombre").value = producto.nombre;
  document.getElementById("admin-cat").value = producto.cat;
  document.getElementById("admin-desc").value = producto.desc;
  document.getElementById("admin-destacado").checked = producto.destacado === true;
  document.getElementById("admin-foto").value = "";
  const preview = document.getElementById("admin-preview");
  preview.src = producto.foto;
  preview.hidden = false;
  document.getElementById("admin-cancelar").hidden = false;
  document.getElementById("admin-form-titulo").textContent = "Editar producto";
  document.getElementById("admin-foto-texto").textContent = "Cambiar foto";
  mostrarAvisoAdmin("admin-producto-error", "");
  document.getElementById("admin-nombre").focus();
}

function quitarProductoAdmin(id) {
  const producto = buscarProducto(id);
  if (!producto) {
    return;
  }
  idPorQuitar = id;
  document.getElementById("admin-eliminar-texto").textContent = "¿Deseas eliminar “" + producto.nombre + "” del catálogo?";
  document.getElementById("admin-eliminar").hidden = false;
}

function cerrarQuitarProducto() {
  idPorQuitar = "";
  document.getElementById("admin-eliminar").hidden = true;
}

function confirmarQuitarProducto() {
  const id = idPorQuitar;
  const producto = buscarProducto(id);
  if (!producto) {
    cerrarQuitarProducto();
    return;
  }
  const datos = leerDatosAdmin();
  if (datos.extras.some(function (item) { return item.id === id; })) {
    datos.extras = datos.extras.filter(function (item) { return item.id !== id; });
  } else if (datos.ocultos.indexOf(id) === -1) {
    datos.ocultos.push(id);
    delete datos.cambios[id];
  }
  guardarDatosAdmin(datos).then(function () {
    if (editandoAdmin === id) {
      limpiarFormularioAdmin();
    }
    delete pedido[id];
    guardarPedido();
    pintarVitrina();
    pintarPedido();
    pintarListaAdmin();
    cerrarQuitarProducto();
  }).catch(function (error) {
    window.alert(error.message || "No se pudo eliminar el producto.");
  });
}

function mostrarAvisoAdmin(id, texto) {
  const aviso = document.getElementById(id);
  aviso.textContent = texto;
  aviso.classList.toggle("visible", texto !== "");
}
