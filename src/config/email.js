import dotenv from 'dotenv';
dotenv.config()

export const emailConfig = {
  provider: 'resend',
  apiKey: process.env.RESEND_API_KEY,
  from: process.env.EMAIL_FROM || 'no-reply@example.com',
  sandbox: process.env.EMAIL_SANDBOX === 'true'
};

if (!emailConfig.apiKey) {
  console.warn('WARNING: RESEND_API_KEY no está configurada. No se enviarán emails.');
}