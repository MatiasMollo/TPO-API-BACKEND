import { Resend } from 'resend';
import { emailConfig } from '../config/email.js';

let resendClient = null;
if (emailConfig.apiKey) {
  resendClient = new Resend(emailConfig.apiKey);
} else {
  console.warn('RESEND_API_KEY no configurada — emails no se enviarán con Resend.');
}

export async function send({ to, subject, html, text }) {
  if (!resendClient) throw new Error('Email client no inicializado. Falta RESEND_API_KEY o fallback no configurado.');

    try {
        const res = await resendClient.emails.send({
            from: emailConfig.from,
            to,
            subject,
            html,
            text
        });
        console.log('Email enviado, response id:', res.id ?? JSON.stringify(res));
        return res;
  } catch (err) {
        console.error('Error al enviar email:', err?.message ?? err);
    throw err;
  }
}