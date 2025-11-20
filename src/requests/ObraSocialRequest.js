import { body, param, validationResult } from "express-validator";
import { ObraSocial } from "../models/ObraSocial.js";

class ObraSocialRequest
{
    static store = [
        body('nombre')
            .isString().withMessage("Se requiere especificar el nombre de la obra social")
            .notEmpty().withMessage("El nombre de la obra social no puede estar vacío"),

        (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });
            next();
        }
    ]

    static update = [
        param('id')
            .isNumeric(),

        body('nombre')
            .isString().withMessage("Se requiere especificar el nombre de la obra social")
            .notEmpty().withMessage("El nombre de la obra social no puede estar vacío"),

        async (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });

            const {id} = req.params;
            const os = await ObraSocial.findOne({where: {id}})

            if(!os) return res.status(400).json({error: "La obra social no existe en la base de datos"})
            
            next();
        }
    ]

    static delete = [
        param('id').isNumeric(),

        async (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });

            const {id} = req.params;
            const os = await ObraSocial.findOne({where: {id}})

            if(!os) return res.status(400).json({error: "La obra social no existe o fue eliminada"})
            
            next();
        }
    ]
}

export default ObraSocialRequest