import { MailService } from '@sendgrid/mail';

// Verify if we have the API key
const apiKey = process.env.SENDGRID_API_KEY || '';

// Create mail service
const mailService = new MailService();
if (apiKey) {
  mailService.setApiKey(apiKey);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  // Check if we have an API key
  if (!apiKey) {
    console.error('SendGrid API key is not set');
    return false;
  }
  
  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || "",
      html: params.html || "",
    });
    console.log('Email sent successfully');
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}