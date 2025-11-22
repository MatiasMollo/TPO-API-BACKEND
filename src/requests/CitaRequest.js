import { body, validationResult } from "express-validator";
import { Cita } from "../models/Cita.js";

class CitaRequest
{

    static get = [
        body("fecha")
            .optional({nullable: true})
            .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage("La fecha debe tener formato YYYY-MM-DD")
            .customSanitizer((fechaStr, { req }) => {
                // parsear como fecha LOCAL (medianoche local)
                const [y, m, d] = fechaStr.split('-').map(Number);
                const fechaLocal = new Date(y, m - 1, d);
                req.body._fechaLocal = fechaLocal;
                return fechaLocal;
            }),
                
        body("hora")
            .optional({nullable: true})
            .matches(/^\d{1,2}:[0-5][0-9]$/).withMessage("La hora debe tener formato H:mm o HH:mm (ej. 7:05 o 10:00)"),

        body("estado")
            .optional({nullable: true})
            .isString().withMessage("El estado debe ser una cadena de texto")
            
    ]

    static store = [
        body('nombre')
            .isString().withMessage("El nombre debe ser una cadena de texto"),
        
        body('telefono')
            .isNumeric().withMessage("El teléfono debe ser numérico"),

        body('email')
            .isEmail().withMessage("El email es inválido"),

        body('obra_social')
            .isNumeric().withMessage("La obra social es inválida"),
        
        body('fecha')
            .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage("La fecha debe tener formato YYYY-MM-DD")
            .customSanitizer((fechaStr, { req }) => {
                // parsear como fecha LOCAL (medianoche local)
                const [y, m, d] = fechaStr.split('-').map(Number);
                const fechaLocal = new Date(y, m - 1, d);
                req.body._fechaLocal = fechaLocal;
                return fechaLocal;
            })
            .custom((fecha) => {
                const hoy = new Date();
                hoy.setHours(0,0,0,0); // inicio del día de hoy
                hoy.setHours(hoy.getHours() - 3) // Eliminado restricción UTC / UTC - 3

                if (!(fecha instanceof Date) || isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }

                if (fecha.getTime() < hoy.getTime()) {
                    throw new Error('La fecha debe ser igual o superior al día de hoy');
                }

                return true;
            }),
        
        body("hora")
            .matches(/^\d{1,2}:[0-5][0-9]$/).withMessage("La hora debe tener formato H:mm o HH:mm (ej. 7:05 o 10:00)")
            .custom((hora, { req }) => {
                // obtener la fecha parseada por el custom de 'fecha' (si existe)
                let fecha = req.body.fecha;
                if (!fecha || isNaN(fecha.getTime())) {
                    return true;
                }

                const hoy = new Date();
                const [hh, mm] = hora.split(':').map(Number);
                if(hh < 0 || hh >= 24 || mm < 0 || mm >= 60)
                    throw new Error('Hora inválida');

                if (
                    fecha.getUTCFullYear() === hoy.getFullYear() &&
                    fecha.getUTCMonth() === hoy.getMonth() &&
                    fecha.getUTCDate() === hoy.getDate()
                ) {
                    const fechaConHora = new Date(fecha.getUTCFullYear(), fecha.getUTCMonth(), fecha.getUTCDate(), hh, mm, 0, 0);
                    if (fechaConHora.getTime() <= Date.now()) {
                        throw new Error('Para la fecha de hoy, la hora debe ser posterior a la hora actual');
                    }
                }
                return true;
            }),

        body("motivo")
            .optional({nullable: true})
            .isString(),

        (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });
            next();
        }
    ];

    static confirm = [
        async (req,res,next) => {
            const citaExists = await existsCita(req);
            if(!citaExists) return res.status(404).json({error: "La cita no existe"})
            next();
        }
    ]

    static cancel = [
        async (req,res,next) => {
            const citaExists = await existsCita(req);
            if(!citaExists) return res.status(404).json({error: "La cita no existe"})
            next();
        }
    ]
}

/**
 * Verifica que exista la cita en la DB
 * @param req 
 * @returns 
 */
const existsCita = async (req) => {
    const {id} = req.params;
    const cita = await Cita.findOne({where:{id}});

    return cita !== null;
}

export default CitaRequest