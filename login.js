const form = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje");
const boton = form.querySelector("button");

function error(texto, campo) {
  mensaje.textContent = texto;
  form.querySelectorAll("input").forEach(i => i.removeAttribute("aria-invalid"));
  if (campo) { campo.setAttribute("aria-invalid", "true"); campo.focus(); }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const correo = form.correo.value.trim();
  const clave = form.clave.value;

  // Validación en el navegador (la validación real se repite en el servidor)
  if (!correo || !/^\S+@\S+\.\S+$/.test(correo)) return error("Escribe un correo válido.", form.correo);
  if (!clave) return error("Escribe tu contraseña.", form.clave);

  error("");
  boton.disabled = true;

  try {
    // TODO: cambia la URL por la de tu servidor (API)
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ correo, clave }),
    });

    if (res.ok) {
      window.location.href = "panel.html"; // pantalla según el rol del usuario
    } else if (res.status === 423) {
      error("Cuenta bloqueada por intentos fallidos. Espera o consulta al administrador.");
    } else if (res.status === 403) {
      error("Tu cuenta está desactivada. Consulta al administrador.");
    } else {
      error("Correo o contraseña incorrectos.");
    }
  } catch {
    error("No se pudo conectar con el servidor. Intenta de nuevo.");
  } finally {
    boton.disabled = false;
  }
});
