
const emailjs = require('@emailjs/nodejs');
const env = require('./env');

async function sendOtpMail(to, otp) {
  return emailjs.send(
    env.emailjs.serviceId,
    env.emailjs.templateId,
    {
      to_email: to,
      otp: otp,
    },
    {
      publicKey: env.emailjs.publicKey,
      privateKey: env.emailjs.privateKey,
    }
  );
}

module.exports = { sendOtpMail };
