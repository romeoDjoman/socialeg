export default ({ env }: { env: any }) => {
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    'users-permissions': {
      config: {
        register: {
          allowedFields: [
            'firstName',
            'lastName',
            'phone',
            'profileType',
            'university',
            'studentId',
            'graduationYear',
            'barNumber',
            'barAssociation',
            'specialization',
            'firmName',
            'companyName',
            'siret',
            'sector',
            'position'
          ],
        },
        emailConfirmation: {
          options: {
            from: env('EMAIL_FROM', 'no-reply@socialeg.com'),
            replyTo: env('EMAIL_REPLY_TO', 'contact@socialeg.com'),
            subject: 'Confirmation de votre compte Socialeg',
          },
          template: {
            html: `
              <html>
                <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                  <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #4A342E;">Bienvenue sur Socialeg !</h2>
                    <p>Merci de vous être inscrit. Pour activer votre compte, veuillez cliquer sur le bouton ci-dessous :</p>
                    <div style="text-align: center; margin: 30px 0;">
                      <a href="<%= URL %>/api/auth/email-confirmation?confirmation=<%= USER_CONFIRMATION_TOKEN %>" 
                         style="background-color: #4A342E; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                        Confirmer mon compte
                      </a>
                    </div>
                    <p>Si le bouton ne fonctionne pas, copiez et collez le lien suivant dans votre navigateur :</p>
                    <p style="word-break: break-all; color: #666; background: #f9f9f9; padding: 10px; border-radius: 5px;">
                      <%= URL %>/api/auth/email-confirmation?confirmation=<%= USER_CONFIRMATION_TOKEN %>
                    </p>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
                    <p style="font-size: 12px; color: #999;">Cet email a été envoyé automatiquement pour sécuriser votre accès à Socialeg.</p>
                  </div>
                </body>
              </html>
            `,
            text: `Bienvenue sur Socialeg ! Merci de vous être inscrit. Pour activer votre compte, veuillez copier et coller le lien suivant dans votre navigateur : <%= URL %>/api/auth/email-confirmation?confirmation=<%= USER_CONFIRMATION_TOKEN %>`,
          },
        },
      },
    },
    email: {
      config: {
        provider: 'nodemailer',
        providerOptions: {
          host: env('SMTP_HOST'),
          port: env.int('SMTP_PORT'),
          auth: {
            user: env('SMTP_USER'),
            pass: env('SMTP_PASS'),
          },
        },
        settings: {
          defaultFrom: env('EMAIL_FROM', 'no-reply@socialeg.com'),
          defaultReplyTo: env('EMAIL_REPLY_TO', 'contact@socialeg.com'),
        },
      },
    },
    ...(isProduction ? {
      upload: {
        config: {
          provider: 'cloudinary',
          providerOptions: {
            cloud_name: env('CLOUDINARY_NAME'),
            api_key: env('CLOUDINARY_KEY'),
            api_secret: env('CLOUDINARY_SECRET'),
          },
          actionOptions: {
            upload: {},
            uploadStream: {},
            delete: {},
          },
        },
      },
    } : {}),
  };
};
