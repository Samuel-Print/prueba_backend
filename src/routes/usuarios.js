const express = require('express');
const mongoose = require('mongoose');
const Usuario = require('../models/usuario');
const router = express.Router();

const manejarError = (err, res) => {
  if (err.code === 11000) return res.status(409).json({ error: 'El email ya está registrado' });
  if (err.name === 'ValidationError') {
    const detalles = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: 'Datos inválidos', detalles });
  }
  console.error(err);
  return res.status(500).json({ error: 'Error interno del servidor' });
};

const idValido = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  next();
};

// Escapa caracteres especiales para que el texto del usuario no se interprete como regex
const escaparRegex = (texto) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.post('/', async (req, res) => {
  try {
    const usuario = await Usuario.create(req.body);
    res.status(201).json(usuario);
  } catch (err) { manejarError(err, res); }
});


router.get('/buscar', async (req, res) => {
  try {
    const { ciudad } = req.query;
    if (!ciudad || typeof ciudad !== 'string') {
      return res.status(400).json({ error: 'El parámetro ciudad es requerido' });
    }
    const usuarios = await Usuario.find({
      'direcciones.ciudad': new RegExp(`^${escaparRegex(ciudad)}$`, 'i')
    });
    res.json(usuarios);
  } catch (err) { manejarError(err, res); }
});

router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
    const [usuarios, total] = await Promise.all([
      Usuario.find().sort({ fecha_creacion: -1 }).skip((page - 1) * limit).limit(limit),
      Usuario.countDocuments()
    ]);
    res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data: usuarios });
  } catch (err) { manejarError(err, res); }
});

router.get('/:id', idValido, async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(usuario);
  } catch (err) { manejarError(err, res); }
});

router.put('/:id', idValido, async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(usuario);
  } catch (err) { manejarError(err, res); }
});

router.delete('/:id', idValido, async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ mensaje: 'Usuario eliminado' });
  } catch (err) { manejarError(err, res); }
});

module.exports = router;