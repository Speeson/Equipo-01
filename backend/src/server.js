const express = require("express");
const path = require("path");
const proyectosPublicosRouter = require("./routes/proyectosPublicos");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/proyectos", proyectosPublicosRouter);

const publicDir = path.join(__dirname, "../../frontend/public");
app.use(express.static(publicDir));

app.get("*", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});
