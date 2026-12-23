const domain = import.meta.env.VERCEL_PROJECT_PRODUCTION_URL;
const configured = import.meta.env.SITE_URL || (domain && 'https://' + domain);

function productionRoot(value: string) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.href !== url.origin + '/') {
    throw new Error('SITE_URL must be an HTTPS origin without credentials, path, query or fragment.');
  }
  return url.href;
}

export const origin = configured ? productionRoot(configured) : undefined;
if (!origin && import.meta.env.VERCEL_ENV === 'production') {
  throw new Error('Set SITE_URL or expose Vercel system environment variables.');
}
