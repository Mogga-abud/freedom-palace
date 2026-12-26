import axios from 'axios';
import { siteConfig } from '../config/siteConfig';

/**
 * Public website → Freedom Palace API proxy.
 * No authentication is used: all endpoints are public.
 * The proxy layer in front of Lenient POS handles upstream auth.
 */
export const api = axios.create({
  baseURL: siteConfig.apiBase,
  headers: { 'Content-Type': 'application/json' }
});