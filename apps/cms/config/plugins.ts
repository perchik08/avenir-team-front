import type { Core } from '@strapi/strapi';

const hasS3Config = (env: Core.Config.Shared.ConfigParams['env']) =>
  Boolean(
    env('S3_ENDPOINT') &&
      env('S3_REGION') &&
      env('S3_BUCKET') &&
      env('S3_ACCESS_KEY_ID') &&
      env('S3_SECRET_ACCESS_KEY') &&
      env('S3_PUBLIC_URL')
  );

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => {
  if (!hasS3Config(env)) {
    return {
      upload: {
        config: {
          provider: 'local',
          providerOptions: {
            sizeLimit: 10 * 1024 * 1024,
          },
        },
      },
    };
  }

  return {
    upload: {
      config: {
        provider: 'aws-s3',
        providerOptions: {
          baseUrl: env('S3_PUBLIC_URL'),
          s3Options: {
            endpoint: env('S3_ENDPOINT'),
            region: env('S3_REGION'),
            forcePathStyle: true,
            credentials: {
              accessKeyId: env('S3_ACCESS_KEY_ID'),
              secretAccessKey: env('S3_SECRET_ACCESS_KEY'),
            },
            params: {
              Bucket: env('S3_BUCKET'),
            },
          },
        },
        actionOptions: {
          upload: {},
          uploadStream: {},
          delete: {},
        },
      },
    },
  };
};

export default config;
