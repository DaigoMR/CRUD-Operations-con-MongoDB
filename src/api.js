const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const ModeloUsuarios = require('./esquemaUsuarios');

// Connecting to database
const query = 'mongodb://127.0.0.1:27017/DBUsuarios';

const db = (query);
mongoose.Promise = global.Promise;

mongoose.connect(query)
    .then(() => console.log("DB conectada"))
    .catch(err => console.log("Error DB:", err));

module.exports = router;

// CREATE
router.post('/guardar', async (req, res) => {
    const nuevoUsuario = new ModeloUsuarios(req.body);
    await nuevoUsuario.save();
    res.send("Datos insertados");
});

// READ ALL
router.get('/listar', async (req, res) => {
    const data = await ModeloUsuarios.find();
    res.send(data);
});

// READ ONE
router.get('/obtener/:id', async (req, res) => {
    const data = await ModeloUsuarios.findOne({ IdUsuario: req.params.id });
    res.send(data);
});

// UPDATE
router.put('/actualizar/:id', async (req, res) => {
    const data = await ModeloUsuarios.findOneAndUpdate(
        { IdUsuario: req.params.id },
        req.body,
        { new: true }
    );
    res.send(data);
});

// DELETE
router.delete('/eliminar/:id', async (req, res) => {
    const data = await ModeloUsuarios.findOneAndDelete({ IdUsuario: req.params.id });
    res.send("Eliminado");
});

module.exports = router;