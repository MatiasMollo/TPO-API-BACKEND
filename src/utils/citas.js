import { Cliente } from "../models/Cliente.js";
import { send } from "../services/emails.js";

/**
 * Envía un correo confirmando la cita
 * @param {Cita} 
 */
export async function sendCitaConfirmed (cita){
    const cliente = await Cliente.findOne({where:{id:cita.cliente_id}})
    send({
        to: cliente.email,
        subject: 'Tu cita fue confirmada',
        html: `
            <p>Hola ${cliente.nombre}</p>
            <p>Tu cita fue confirmada para el día <b>${cita.fecha}</b> a las <b>${cita.hora}hs</b></p>
            `
    })
}

/**
 * Envía un correo confirmando la cita
 * @param {Cita} 
 */
export async function sendCitaReceived (cita){
    const cliente = await Cliente.findOne({where:{id:cita.cliente_id}})
    send({
        to: cliente.email,
        subject: 'Solicitud de cita recibida',
        html: `
            <p>Hola ${cliente.nombre}</p>
            <p>Recibimos una solicitud de cita para el día <b>${cita.fecha}</b> a las <b>${cita.hora}hs</b>. Confirmaremos la misma a la brevedad</p>
            `
    })
}

/**
 * Envía un correo confirmando la cita
 * @param {Cita} 
 */
export async function sendCitaCancelled (cita){
    const cliente = await Cliente.findOne({where:{id:cita.cliente_id}})
    send({
        to: cliente.email,
        subject: 'Tu cita fue cancelada',
        html: `
            <p>Hola ${cliente.nombre}</p>
            <p>Lamentamos informarte que tu cita para el día <b>${cita.fecha}</b> a las <b>${cita.hora}hs</b> fue cancelada</p>
            `
    })
}
