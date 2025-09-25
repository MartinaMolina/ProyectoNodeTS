import express from "express";
import { TestA } from "./MODELO A/testA";
import { TestB } from "./MODELO B/testB";

const app = express();
const PORT = 3000;

app.use(express.static("public"));

// Endpoint API para obtener resultados de TestA
app.get("/api/testA", (req, res) => {
  res.json({ resultado: TestA.ejecutarTestA() });
});

// Endpoint API para obtener resultados de TestB
app.get("/api/testB", (req, res) => {
  res.json({ resultado: TestB.ejecutarTestB() });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:3000`); //${PORT}
});
