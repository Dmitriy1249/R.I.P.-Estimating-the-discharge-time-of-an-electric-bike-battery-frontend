import { getServerHost, USE_LOCALHOST } from '../config';

export const fixImageUrl = (url: string | null | undefined): string => {
  if (!url || url.trim() === '') {
    return './placeholder.png';
  }

  const host = getServerHost();
  let fixedUrl = url;
  
  if (USE_LOCALHOST) {
    fixedUrl = fixedUrl.replace(/http:\/\/192\.168\.\d+\.\d+:9001/g, 'http://localhost:9001');
    fixedUrl = fixedUrl.replace(/https:\/\/192\.168\.\d+\.\d+:9001/g, 'http://localhost:9001');
  } else {
    fixedUrl = fixedUrl.replace(/http:\/\/localhost:9001/g, `http://${host}:9001`);
    fixedUrl = fixedUrl.replace(/https:\/\/localhost:9001/g, `http://${host}:9001`);
  }
  
  if (typeof window !== 'undefined' && window.location.protocol === 'https:' && !USE_LOCALHOST) {
    const hostPattern = host.replace(/\./g, '\\.');
    fixedUrl = fixedUrl.replace(new RegExp(`http://${hostPattern}:9001/(.+)`, 'g'), '/minio/$1');
    fixedUrl = fixedUrl.replace(/http:\/\/localhost:9001\/(.+)/g, '/minio/$1');
  }
  
  return fixedUrl;
};
