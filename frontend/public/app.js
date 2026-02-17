const textoInput = document.querySelector("#texto");
const cicloInput = document.querySelector("#ciclo");
const cursoInput = document.querySelector("#curso");
const limpiarBtn = document.querySelector("#limpiar");
const lista = document.querySelector("#lista");
const resumen = document.querySelector("#resumen");

async function cargarProyectos() {
  const params = new URLSearchParams();

  if (textoInput.value.trim()) params.set("texto", textoInput.value.trim());
  if (cicloInput.value) params.set("ciclo", cicloInput.value);
  if (cursoInput.value) params.set("curso", cursoInput.value);

  const url = `/api/proyectos/publicos${params.toString() ? `?${params.toString()}` : ""}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("No se pudo consultar la API");

    const payload = await response.json();
    renderProyectos(payload.data);
    resumen.textContent = `Resultados: ${payload.total}`;
  } catch (error) {
    resumen.textContent = "Error al cargar proyectos.";
    lista.innerHTML = `<div class="empty">${error.message}</div>`;
  }
}

function renderProyectos(proyectos) {
  if (!proyectos.length) {
    lista.innerHTML = '<div class="empty">No hay proyectos publicados con esos filtros.</div>';
    return;
  }

  lista.innerHTML = proyectos
    .map(
      (proyecto) => `
      <article class="card">
        <h3>${proyecto.titulo}</h3>
        <div class="meta">
          <span class="tag">${proyecto.ciclo}</span>
          <span class="tag">${proyecto.curso}</span>
        </div>
        <p>${proyecto.descripcion}</p>
        <small>Autor: ${proyecto.autor} | Publicado: ${proyecto.fechaPublicacion || "-"}</small>
      </article>
    `
    )
    .join("");
}

[textoInput, cicloInput, cursoInput].forEach((element) => {
  element.addEventListener("input", cargarProyectos);
  element.addEventListener("change", cargarProyectos);
});

limpiarBtn.addEventListener("click", () => {
  textoInput.value = "";
  cicloInput.value = "";
  cursoInput.value = "";
  cargarProyectos();
});

cargarProyectos();
