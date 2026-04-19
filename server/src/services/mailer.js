const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

const sendResetEmail = async (to, nom, resetToken) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;

  await transporter.sendMail({
    from: `"Elite Voyage CI" <${process.env.GMAIL_USER}>`,
    to,
    subject: 'Réinitialisation de votre mot de passe - Elite Voyage CI',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: #f9f9f9;">
        <div style="background: #fff; border-radius: 16px; padding: 40px; border: 1px solid #e8e8e8;">
          <h1 style="font-family: Georgia, serif; color: #00704A; margin-bottom: 8px;">Elite Voyage CI</h1>
          <h2 style="color: #1a1a2e; margin-bottom: 24px;">Réinitialisation de votre mot de passe</h2>
          <p style="color: #555; line-height: 1.6;">Bonjour <strong>${nom}</strong>,</p>
          <p style="color: #555; line-height: 1.6;">Vous avez demandé la réinitialisation de votre mot de passe. Cliquez sur le bouton ci-dessous pour choisir un nouveau mot de passe.</p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${resetUrl}" style="background: #00704A; color: #fff; padding: 14px 32px; border-radius: 50px; text-decoration: none; font-weight: 500; font-size: 15px;">
              Réinitialiser mon mot de passe
            </a>
          </div>
          <p style="color: #999; font-size: 13px; line-height: 1.6;">Ce lien expire dans <strong>1 heure</strong>. Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
          <hr style="border: none; border-top: 1px solid #e8e8e8; margin: 24px 0;">
          <p style="color: #999; font-size: 12px; text-align: center;">Elite Voyage CI — Grand-Bassam, Côte d'Ivoire</p>
        </div>
      </div>
    `,
  });
};

module.exports = { sendResetEmail };

const sendWelcomeEmail = async (to, nom) => {
  await transporter.sendMail({
    from: `"Elite Voyage CI" <${process.env.GMAIL_USER}>`,
    to,
    subject: 'Bienvenue chez Elite Voyage CI !',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: #f9f9f9;">
        <div style="background: #fff; border-radius: 16px; padding: 40px; border: 1px solid #e8e8e8;">
          <h1 style="font-family: Georgia, serif; color: #00704A; margin-bottom: 8px;">Elite Voyage CI</h1>
          <h2 style="color: #1a1a2e; margin-bottom: 24px;">Bienvenue, ${nom} !</h2>
          <p style="color: #555; line-height: 1.7;">Votre compte a été créé avec succès. Nous sommes ravis de vous compter parmi nos membres.</p>
          <p style="color: #555; line-height: 1.7;">Avec Elite Voyage CI, vous pouvez :</p>
          <ul style="color: #555; line-height: 2; padding-left: 20px;">
            <li>Réserver vos vols sans stress</li>
            <li>Être accompagné de A à Z dans vos démarches</li>
            <li>Recevoir vos billets et itinéraires directement</li>
          </ul>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${process.env.CLIENT_URL}" style="background: #00704A; color: #fff; padding: 14px 32px; border-radius: 50px; text-decoration: none; font-weight: 500; font-size: 15px;">
              Découvrir nos destinations
            </a>
          </div>
          <p style="color: #999; font-size: 13px; line-height: 1.6;">Pour toute question, contactez-nous sur WhatsApp au +225 07 18 32 04 43.</p>
          <hr style="border: none; border-top: 1px solid #e8e8e8; margin: 24px 0;">
          <p style="color: #999; font-size: 12px; text-align: center;">Elite Voyage CI — Grand-Bassam, Côte d'Ivoire</p>
        </div>
      </div>
    `,
  });
};

module.exports = { sendResetEmail, sendWelcomeEmail };
