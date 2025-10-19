import jwt from 'jsonwebtoken';


export const register = (req,res) => {
    const {username, password} = req.body;

    return res.status(201).json({
        message: 'Usuario registrado correctamente',
        user: {username}
    })
}

export const login = (req,res) => {
    const {username, password} = req.body

    if (!username || !password) {
        return res.status(400).json({ message: 'Faltan datos' });
    }

    // Validación simulada
    if (username === 'admin' && password === '1234') {

        const token = jwt.sign(
            {username},
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )

        return res.json({ message: 'Login exitoso', token: token });
    }

    return res.status(401).json({message: 'Credenciales inválidas'})
}