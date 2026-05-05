export default ({ env }: { env: any }) => ({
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
});
