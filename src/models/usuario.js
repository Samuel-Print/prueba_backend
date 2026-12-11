const mongoose = require ('mongoose');

const direccionSchema = new mongoose.Schema8({
    calle: {type: String, required: true},
    ciudad: {type: String, required: true},
    pais: {type: String, required: true},
    codigo_postal: {type: String, required: true}
}, {_id: false });

const usuarioSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    edad: {type: Number, min: 0,},
    fecha_creacion: {type: Date, default: Date.now},
    direcciones: [direccionSchema]
});

module.exports = mongoose.model('Usuario', usuarioSchema);