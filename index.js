import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';
import authRoutes from './src/routes/auth.routes.js';
import materialsRoutes from './src/routes/materials.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.json({ ok: true, mensaje: 'API de Materiales Eléctricos funcionando correctamente' });
});

app.use('/auth', authRoutes);
app.use('/api/materials', materialsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'El recurso solicitado no existe' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

export default app;