const express = require("express");
const { proyectos } = require("../data/proyectos");

const router = express.Router();

function normalizar(valor) {
  return String(valor || "")
    .trim()
    .toLowerCase();
}

router.get("/publicos", (req, res) => {
  const { texto, ciclo, curso } = req.query;

  const textoNormalizado = normalizar(texto);
  const cicloNormalizado = normalizar(ciclo);
  const cursoNormalizado = normalizar(curso);

  const resultados = proyectos.filter((proyecto) => {
    if (proyecto.estado !== "PUBLICADO") {
      return false;
    }

    const coincideTexto =
      !textoNormalizado ||
      normalizar(proyecto.titulo).includes(textoNormalizado) ||
      normalizar(proyecto.descripcion).includes(textoNormalizado);

    const coincideCiclo =
      !cicloNormalizado || normalizar(proyecto.ciclo) === cicloNormalizado;

    const coincideCurso =
      !cursoNormalizado || normalizar(proyecto.curso) === cursoNormalizado;

    return coincideTexto && coincideCiclo && coincideCurso;
  });

  res.json({
    total: resultados.length,
    filtros: {
      texto: texto || "",
      ciclo: ciclo || "",
      curso: curso || ""
    },
    data: resultados
  });
});

module.exports = router;
