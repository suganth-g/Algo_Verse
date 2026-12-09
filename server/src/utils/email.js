import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from './logger.js';

let transporter = null;

function getTransporter() {
  if (!env.EMAIL_HOST) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.EMAIL_HOST,
      port: env.EMAIL_PORT || 587,
      secure: env.EMAIL_PORT === 465,
      auth: env.EMAIL_USER ? { user: env.EMAIL_USER, pass: env.EMAIL_PASSWORD } : undefined,
    });
  }
  return transporter;
}

export async function sendEmail({ to, subject, text }) {
  const client = getTransporter();
  if (!client) {
    if (env.NODE_ENV === 'development') {
      logger.info({ to, subject }, 'Email provider not configured; skipping SMTP send in dev');
    }
    return { delivered: false, reason: 'provider_not_configured' };
  }

  await client.sendMail({
    from: env.EMAIL_FROM,
    to,
    subject,
    text,
  });
  return { delivered: true };
}
