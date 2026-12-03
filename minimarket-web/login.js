const form = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje");
const boton = form.querySelector("button");

// Si ya hay una sesión abierta, entra directo al panel
if (Auth.sesion()) window.location.replace("panel.html");

function error(texto, campo) {
  mensaje.textContent = texto;
  form.querySelectorAll("input").forEach(i => i.removeAttribute("aria-invalid"));
  if (campo) { campo.setAttribute("aria-invalid", "true"); campo.focus(); }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const correo = form.correo.value.trim();
  const clave = form.clave.value;

  // Validación en el navegador (con servidor real, se repite allí)
  if (!correo || !/^\S+@\S+\.\S+$/.test(correo)) return error("Escribe un correo válido.", form.correo);
  if (!clave) return error("Escribe tu contraseña.", form.clave);

  error("");
  boton.disabled = true;

  // Con el servidor real, aquí va: fetch("/api/login", { method: "POST", ... })
  const r = await Auth.iniciarSesion(correo, clave);
  boton.disabled = false;

  if (r.ok) {
    window.location.href = "panel.html"; // el panel se arma según el rol
  } else if (r.motivo === "bloqueada") {
    error(`Demasiados intentos fallidos. Intenta de nuevo en ${r.minutos} min.`);
  } else {
    error("Correo o contraseña incorrectos.");
    form.clave.value = "";
  }
});
