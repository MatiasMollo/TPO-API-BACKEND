import { Cliente } from '../models/Cliente.js';
import { Cita } from '../models/Cita.js'
import { combineDateAndTime, sendCitaCancelled, sendCitaConfirmed, sendCitaReceived } from '../utils/citas.js';
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { ObraSocial } from '../models/ObraSocial.js';
dotenv.config()


/**
 * Retorna la información de las citas. 
 * En caso de enviarse un token JWT válido, inyecta los datos del cliente
 * @returns 
 */
export const getCitas = async (req, res) => {
    let filtros = {};
    let includeClientData = false;

    if(req.query){
        if(req.query.fecha) filtros.fecha = req.query.fecha;
        if(req.query.estado) filtros.estado = req.query.estado;
        if(req.query.hora) filtros.hora = req.query.hora
        if(req.query.id) filtros.id = req.query.id
    }

    const header = req.headers.authorization;
    if (header && header.startsWith('Bearer ')) {
        try {
            const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
            includeClientData = true;
        } catch (error) {}
    }

    const options = {where:filtros}
    if (includeClientData) {
        options.include = [{
            model: Cliente,
            as: 'cliente',
            ...(req.query.nombre ? { where: { nombre: req.query.nombre } } : {}),
            include: {
                model: ObraSocial,
                as: 'obraSocial'
            }
        }];
    }

    const citas = await Cita.findAll(options)

    return res.status(200).json({citas})
}

export const storeCita = async (req,res) => {
    const {nombre, email, telefono, obra_social, fecha, hora, motivo} = req.body;

    let cliente = await Cliente.findOne({where:{email}});

    // Si no existe el cliente se crea
    if(!cliente){
        cliente = await Cliente.create({
            nombre,
            email,
            telefono,
            obra_social_id: obra_social,
        })
    }

    const cita = await Cita.create({
        fecha,
        hora,
        cliente_id: cliente.id,
        motivo: motivo ?? '',
    })
    await sendCitaReceived(cita);

    return res.status(200).json({cita});
}

export const confirmCita = async (req, res) => {
    const {id} = req.params;
    const cita = await Cita.findOne({where:{id}});

    if(cita.estado != 'pendiente')
        return res.status(400).json({error: "La cita no puede confirmarse debido a su estado"})

    cita.estado = 'confirmado';
    await cita.save()
    await sendCitaConfirmed(cita)

    return res.status(200).json({cita})
}

export const cancelCita = async (req, res) => {
    const {id} = req.params;
    const cita = await Cita.findOne({where:{id}});

    let fechaCita = combineDateAndTime(cita.fecha, cita.hora)

    if(cita.estado == 'cancelado' || fechaCita.getTime() < Date.now())
        return res.status(400).json({error: "La cita no puede cancelarse"})

    cita.estado = 'cancelado';
    await cita.save()
    await sendCitaCancelled(cita)
    
    return res.status(200).json({cita})
}