require('dotenv').config();
if (process.env.DNS_SERVERS) {
  require('node:dns').setServers(process.env.DNS_SERVERS.split(','));
}

const express = require('express');
const mongoose = require('mongoose');
const usuariosRoutes = require('./routes/usuarios');

const app = express();
app.use(express.json());
app.use('/usuarios', usuariosRoutes);

app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
  })
  .catch(err => {
    console.error('Error de conexión:', err.message);
    process.exit(1);
  });