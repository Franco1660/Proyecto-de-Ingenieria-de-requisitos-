/* ============================================================
   paneles.js · Qué ve cada actor en su panel de control
   ------------------------------------------------------------
   Cada rol tiene sus secciones y tarjetas. Un actor SOLO ve las
   tarjetas de su rol (ver la matriz de acceso del documento).
   Para añadir o quitar una opción, edita la lista del rol.
   `id` es el nombre del módulo al que lleva la tarjeta.
   `tipo` de sección: "grande" (2 tarjetas), "tres" (3 tarjetas), "pie" (2 tarjetas compactas).
   ============================================================ */

const NEGOCIO = "Los Hermanos";

const ICONOS = {
  inventario: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/>',
  alerta: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  ventas: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
  compras: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  reporteInv: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  rotacion: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  caja: '<rect width="20" height="5" x="2" y="4" rx="1"/><path d="M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>',
  historial: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  exportar: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  respaldo: '<path d="M12 13v8"/><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="m16 16-4-4-4 4"/>',
  usuarios: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  categorias: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  buscar: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  promo: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  pago: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  campana: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  flecha: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
};

const PANELES = {
  propietario: {
    etiqueta: "Propietario",
    eyebrow: "Espacio del propietario",
    subtitulo: "Todo lo que necesitas para administrar tu minimarket, en un solo lugar.",
    secciones: [
      { titulo: "Inventario y alertas", tipo: "grande", tarjetas: [
        { id: "inventario", icono: "inventario", titulo: "Inventario", desc: "Consulta productos, existencias y movimientos." },
        { id: "alertas", icono: "alerta", titulo: "Alertas de stock y vencimiento", desc: "Anticípate a faltantes y productos por vencer." },
      ]},
      { titulo: "Reportes del negocio", tipo: "tres", tarjetas: [
        { id: "reporte-ventas", icono: "ventas", titulo: "Reportes de ventas", desc: "Ingresos, productos más vendidos y tendencias." },
        { id: "reporte-compras", icono: "compras", titulo: "Reportes de compras", desc: "Compras realizadas y detalle por proveedor." },
        { id: "reporte-inventario", icono: "reporteInv", titulo: "Reportes de inventario", desc: "Existencias, valorización y movimientos." },
      ]},
      { titulo: "Control y seguimiento", tipo: "tres", tarjetas: [
        { id: "rotacion", icono: "rotacion", titulo: "Rotación y pérdidas", desc: "Identifica productos de baja salida y mermas." },
        { id: "cierres", icono: "caja", titulo: "Cierres y diferencias de caja", desc: "Revisa los cierres y concilia los saldos." },
        { id: "historial", icono: "historial", titulo: "Historial de operaciones", desc: "Consulta la actividad y los cambios del negocio." },
      ]},
      { titulo: "Datos y seguridad", tipo: "pie", tarjetas: [
        { id: "exportar", icono: "exportar", titulo: "Exportar reportes", desc: "Descarga la información que necesitas compartir." },
        { id: "respaldo", icono: "respaldo", titulo: "Respaldar y restaurar información", desc: "Protege tus datos y recupera una copia de seguridad." },
      ]},
    ],
  },

  administrador: {
    etiqueta: "Administrador",
    eyebrow: "Espacio del administrador",
    subtitulo: "Gestiona usuarios, productos y la configuración de tu minimarket.",
    secciones: [
      { titulo: "Gestión principal", tipo: "grande", tarjetas: [
        { id: "usuarios", icono: "usuarios", titulo: "Usuarios", desc: "Administra cuentas, roles y permisos de acceso." },
        { id: "productos", icono: "inventario", titulo: "Inventario", desc: "Crea, edita y organiza el catálogo del minimarket." },
      ]},
      { titulo: "Catálogo y consulta", tipo: "tres", tarjetas: [
        { id: "categorias", icono: "categorias", titulo: "Categorías, marcas y unidades", desc: "Organiza la clasificación y las unidades de medida." },
        { id: "precios", icono: "historial", titulo: "Historial de precios", desc: "Consulta los cambios de precio de cada producto." },
        { id: "buscar", icono: "buscar", titulo: "Buscar productos", desc: "Encuentra productos por nombre, código o categoría." },
      ]},
      { titulo: "Configuración comercial", tipo: "tres", tarjetas: [
        { id: "stock-minimo", icono: "alerta", titulo: "Stock mínimo y plazo de vencimiento", desc: "Define mínimos de stock y avisos de vencimiento." },
        { id: "promociones", icono: "promo", titulo: "Promociones", desc: "Configura descuentos, ofertas y su vigencia." },
        { id: "medios-pago", icono: "pago", titulo: "Medios de pago y cuentas QR", desc: "Gestiona formas de pago y cuentas de cobro QR." },
      ]},
      { titulo: "Actividad y seguridad", tipo: "pie", tarjetas: [
        { id: "historial", icono: "historial", titulo: "Historial de operaciones", desc: "Revisa la actividad y los cambios de los usuarios." },
        { id: "respaldo", icono: "respaldo", titulo: "Respaldar y restaurar información", desc: "Protege tus datos y recupera una copia de seguridad." },
      ]},
    ],
  },
};

// Devuelve una tarjeta por su id, solo si el rol tiene permiso de verla
function buscarTarjeta(rol, id) {
  const panel = PANELES[rol];
  if (!panel) return null;
  for (const s of panel.secciones) for (const t of s.tarjetas) if (t.id === id) return t;
  return null;
}

const svg = (nombre) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[nombre]}</svg>`;
