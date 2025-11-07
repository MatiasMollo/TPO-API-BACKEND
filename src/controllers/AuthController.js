import jwt from 'jsonwebtoken';
import { Usuario } from '../models/Usuario.js';
import bcrypt from 'bcrypt';


export const register = (req,res) => {
    const {email, password} = req.body;

    return res.status(201).json({
        message: 'Usuario registrado correctamente',
        user: {email}
    })
}

export const login = async (req,res) => {
    const {email, password} = req.body

    if (!email || !password) {
        return res.status(400).json({ message: 'Faltan datos' });
    }

    const usuario = await Usuario.findOne({where:{email}})
    if(!usuario) return res.status(400).json({message: "No se encontró el usuario"});

    const passwordMatch = await bcrypt.compare(password, usuario.password)
    if (passwordMatch) {
        const token = jwt.sign(
            {email},
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )

        return res.status(200).json({ message: 'Login exitoso', token: token });
    }

    return res.status(401).json({message: 'Credenciales inválidas'})
}