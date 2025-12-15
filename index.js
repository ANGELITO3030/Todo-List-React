import express from 'express';  // Importamos Express
import cors from 'cors';        // Para habilitar CORS y evitar problemas con el frontend

const app = express();

// Middleware
app.use(cors());  // Habilitar CORS
app.use(express.json());  // Para poder recibir datos en formato JSON

// Ruta principal
app.get("/", (req, res) => {
  res.json({ message: "¡Backend funcionando!" });
});

// Iniciar el servidor en el puerto 3000 o el puerto proporcionado por el entorno (en Railway)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor funcionando en el puerto ${PORT}`);
});
