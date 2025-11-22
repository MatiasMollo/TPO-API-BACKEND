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

/**
 * Combina una fecha (Date | "YYYY-MM-DD") y una hora ("HH:mm" o "HH:mm:ss" o "H:mm") en un Date.
 * @param {Date|string} fecha - Date o string "YYYY-MM-DD"
 * @param {string} hora - "HH:mm", "H:mm" o "HH:mm:ss"
 * @param {object} opts
 * @param {boolean} opts.utc - si true usa UTC (Date.UTC), si false usa zona local
 * @returns {Date} Fecha/hora combinada (Date). Lanza Error si no puede parsear.
 */
export function combineDateAndTime(fecha, hora, { utc = false } = {}) {
    // obtener componentes de la fecha
    let y, m, d;
    if (fecha instanceof Date && !Number.isNaN(fecha.getTime())) {
        y = fecha.getFullYear();
        m = fecha.getMonth() + 1; // 1..12
        d = fecha.getDate();
    } else if (typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        [y, m, d] = fecha.split('-').map(Number);
    } else {
        throw new Error('Fecha inválida. Debe ser Date o "YYYY-MM-DD".');
    }

    if (![y, m, d].every(Number.isFinite)) throw new Error('Fecha inválida.');

    // validar hora: acepta H:mm, HH:mm, H:mm:ss, HH:mm:ss
    if (typeof hora !== 'string' || !/^\d{1,2}:[0-5]\d(?::[0-5]\d)?$/.test(hora.trim())) {
        throw new Error('Hora inválida. Debe tener formato H:mm, HH:mm o HH:mm:ss.');
    }

    const parts = hora.trim().split(':').map(Number);
    const hh = parts[0];
    const mm = parts[1];
    const ss = parts.length === 3 ? parts[2] : 0;

    if (![hh, mm, ss].every(num => Number.isFinite(num))) throw new Error('Hora inválida.');

    if (hh < 0 || hh > 23 || mm < 0 || mm > 59 || ss < 0 || ss > 59) {
        throw new Error('Hora fuera de rango.');
    }

    if (utc) {
        return new Date(Date.UTC(y, m - 1, d, hh, mm, ss, 0));
    } else {
        return new Date(y, m - 1, d, hh, mm, ss, 0);
    }
}
