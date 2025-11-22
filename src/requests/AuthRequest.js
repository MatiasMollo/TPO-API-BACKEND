import { body, validationResult } from "express-validator";

class AuthRequest
{
    static login = [
        body('email')
            .isEmail().withMessage('Email inválido')
            .normalizeEmail(),

        body('password')
            .notEmpty().withMessage('La contraseña es requerida y debe ser de tipo texto')
            .isString().withMessage("La contraseña debe ser de tipo texto"),

        (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });
            next();
        }
    ]
}

export default AuthRequest;