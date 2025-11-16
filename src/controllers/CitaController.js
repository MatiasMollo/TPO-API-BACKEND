import { Cliente } from '../models/Cliente.js';
import { Cita } from '../models/Cita.js'


//  Exportar todas las citas y hacer uno con búsqueda
export const getCitas = async (req, res) => {
    let filtros = {};

    if(req.body){
        if(req.body.fecha) filtros.fecha = req.body.fecha;
        if(req.body.estado) filtros.estado = req.body.estado;
        if(req.body.hora) filtros.hora = req.body.hora
    }

    const citas = await Cita.findAll({where:filtros})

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

    return res.status(200).json({cita});
}