export const SERVER_IP = '172.24.167.14';
const SERVER_PORT = '8000';
const SERVER_HTTPS_PORT = '8443';

export const USE_HTTPS = true;
export const BASE_URL = '/';
export const USE_LOCALHOST = false;

export const getServerHost = (): string => {
  return USE_LOCALHOST ? 'localhost' : SERVER_IP;
};

export const isTauri = (): boolean => {
  return !USE_HTTPS;
};

export const getApiBaseUrl = (): string => {
  const tauriMode = isTauri();
  const host = getServerHost();
  const baseUrl = USE_HTTPS 
    ? `https://${host}:${SERVER_HTTPS_PORT}/api`
    : `http://${host}:${SERVER_PORT}/api`;
  
  if (tauriMode || USE_LOCALHOST) {
    return baseUrl;
  } else {
    return '/api';
  }
};

export const getApiBaseUrlLazy = (): string => {
  return getApiBaseUrl();
};

export const getServerInfo = () => {
  const host = getServerHost();
  return {
    ip: host,
    port: SERVER_PORT,
    httpsPort: SERVER_HTTPS_PORT,
    useHttps: USE_HTTPS,
    useLocalhost: USE_LOCALHOST,
    url: USE_HTTPS ? `https://${host}:${SERVER_HTTPS_PORT}` : `http://${host}:${SERVER_PORT}`,
    httpUrl: `http://${host}:${SERVER_PORT}`,
    httpsUrl: `https://${host}:${SERVER_HTTPS_PORT}`
  };
};
