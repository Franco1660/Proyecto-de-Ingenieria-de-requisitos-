/* Cabecera compartida (panel y módulos): marca, notificaciones y menú "Mi cuenta" */
function montarCabecera(sesion) {
  const rol = PANELES[sesion.rol];
  const cab = document.getElementById("cabecera");
  cab.innerHTML = `
    <a href="panel.html" class="marca__enlace" aria-label="Ir al panel de control">
      <span class="marca__nombre">MINIMARKET</span>
      <span class="marca__negocio">${NEGOCIO}</span>
    </a>
    <div class="cab__acciones">
      <button class="cab__campana" type="button" aria-label="Notificaciones">${svg("campana")}</button>
      <div class="cuenta">
        <button class="cuenta__boton" type="button" aria-haspopup="true" aria-expanded="false" id="btn-cuenta">
          <img src="img/avatar.png" alt="" width="26" height="26">
          <span class="cuenta__texto"><strong>Mi cuenta</strong><small>${rol.etiqueta}</small></span>
        </button>
        <div class="cuenta__menu" id="menu-cuenta" hidden>
          <p class="cuenta__nombre">${sesion.nombre}</p>
          <p class="cuenta__correo">${sesion.correo}</p>
          <button type="button" id="btn-salir">Cerrar sesión</button>
        </div>
      </div>
    </div>`;

  const boton = document.getElementById("btn-cuenta");
  const menu = document.getElementById("menu-cuenta");
  const alternar = (abrir) => { menu.hidden = !abrir; boton.setAttribute("aria-expanded", String(abrir)); };
  boton.addEventListener("click", (e) => { e.stopPropagation(); alternar(menu.hidden); });
  document.addEventListener("click", () => alternar(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") alternar(false); });
  document.getElementById("btn-salir").addEventListener("click", Auth.cerrarSesion);
}
