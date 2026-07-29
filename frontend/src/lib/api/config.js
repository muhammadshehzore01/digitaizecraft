// D:\digitaizecraft\frontend\src\lib\api\config.js
const isServer = typeof window === "undefined";

/**
 * Django API Configuration
 */

const INTERNAL_API_URL =
  process.env.INTERNAL_API_URL ||
  "http://digitizecraft_backend:8000/api";


const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000/api";


const PUBLIC_MEDIA_URL =
  process.env.NEXT_PUBLIC_MEDIA_URL ||
  "http://localhost:8000";


export const API_BASE_URL = isServer
  ? INTERNAL_API_URL
  : PUBLIC_API_URL;


export const MEDIA_BASE_URL = PUBLIC_MEDIA_URL;


export const API_TIMEOUT = 15000;

export const API_RETRY = 2;

export const IS_SERVER = isServer;


export default {
  API_BASE_URL,
  MEDIA_BASE_URL,
  API_TIMEOUT,
  API_RETRY,
  IS_SERVER,
};
