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
        host: env('SMTP_HOST', 'smtp.mailtrap.io'),
        port: env.int('SMTP_PORT', 2525),
        auth: {
          user: env('SMTP_USER'),
          pass: env('SMTP_PASS'),
        },
      },
      settings: {
        defaultFrom: 'no-reply@socialeg.com',
        defaultReplyTo: 'contact@socialeg.com',
      },
    },
  },
});
