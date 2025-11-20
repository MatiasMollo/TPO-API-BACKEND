import { ObraSocial } from "../models/ObraSocial.js"

export const getObrasSociales = async (req,res) => {
    let filtros = {}

    if(req.body){
        if(req.body.nombre) filtros.nombre = req.body.nombre
        if(req.body.id) filtros.id = req.body.id
    }

    const os = await ObraSocial.findAll({where:filtros})
    return res.json({obras_sociales: os});
}

export const storeObraSocial = async (req, res) => {
    const {nombre} = req.body
    const os = await ObraSocial.create({nombre})

    return res.json({obra_social:os})
}

export const updateObraSocial = async (req, res) => {
    const {id} = req.params
    const {nombre} = req.body
    const os = await ObraSocial.findOne({where:{id}})

    os.nombre = nombre
    await os.save()

    return res.json({obra_social: os})
}

export const deleteObraSocial = async (req, res) => {
    const {id} = req.params
    const os = await ObraSocial.findOne({where:{id}})
    await os.destroy();
    
    return res.json({obra_social: os})
}