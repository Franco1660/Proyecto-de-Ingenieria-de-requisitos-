/* Panel de control: se arma según el rol de la sesión iniciada */
const sesion = Auth.requerirSesion();
if (sesion) {
  const panel = PANELES[sesion.rol];
  document.title = `MINIMARKET · Panel del ${panel.etiqueta.toLowerCase()}`;
  montarCabecera(sesion);

  document.getElementById("eyebrow").textContent = panel.eyebrow;
  document.getElementById("subtitulo").textContent = panel.subtitulo;

  const tarjeta = (t, tipo, i) => {
    const estilo = tipo === "grande" ? (i === 0 ? "tarjeta--destacada" : "tarjeta--suave") : "";
    return `
      <a class="tarjeta tarjeta--${tipo} ${estilo}" href="modulo.html?m=${t.id}">
        <span class="tarjeta__icono">${svg(t.icono)}</span>
        <span class="tarjeta__texto"><strong>${t.titulo}</strong><small>${t.desc}</small></span>
        <span class="tarjeta__flecha">${svg("flecha")}</span>
      </a>`;
  };

  document.getElementById("secciones").innerHTML = panel.secciones.map(s => `
    <section class="seccion">
      <h2 class="seccion__titulo">${s.titulo}</h2>
      <div class="rejilla rejilla--${s.tipo}">
        ${s.tarjetas.map((t, i) => tarjeta(t, s.tipo, i)).join("")}
      </div>
    </section>`).join("");
}
