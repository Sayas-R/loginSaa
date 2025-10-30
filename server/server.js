const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000; 


const dbURI = 'mongodb://localhost:27017/Login'; 
mongoose.connect(dbURI)
  .then(() => console.log('Backend conectado a MongoDB.'))
  .catch(err => console.error('Error de conexión a MongoDB:', err));

app.use(express.json()); 
app.use(cors({ origin: 'http://localhost:5173' })); 

const usuarioSchema = new mongoose.Schema({
    correo: { type: String, required: true },
    contraseña: { type: String, required: true },
    rol: { type: String, required: true },
    año: { type: Number, required: true }
}, { collection: 'PruebaLogin' });

const Usuario = mongoose.model('Usuario', usuarioSchema);

app.post('/login', async (req, res) => {
    const { correo, contraseña, rol, año } = req.body;

    try {
        const usuario = await Usuario.findOne({
            correo: correo,
            contraseña: contraseña,
            rol: rol,
            año: parseInt(año) 
        });

        if (usuario) {
            return res.status(200).json({ message: 'Login exitoso', user: usuario });
        } else {
            return res.status(401).json({ message: 'Credenciales, rol o año no válidos.' });
        }

    } catch (error) {
        console.error('Error durante el login:', error);
        return res.status(500).json({ message: 'Error interno del servidor.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});