/**
 * @file src/config/api.js
 * @description Single source of truth for the backend API base URL.
 *
 * IMPORTANT NETWORKING NOTES:
 * - Physical Phone (Expo Go): computer LAN IPv4 -> http://192.168.40.252:5000/api
 * - Android Emulator: use http://10.0.2.2:5000/api (10.0.2.2 routes to host localhost)
 * - Backend (Node/Express): MUST listen on 0.0.0.0 (app.listen(5000, '0.0.0.0'))
 *   so both physical devices on Wi-Fi and the emulator can reach it.
 */

export const API_BASE_URL = 'http://10.0.2.2:5000/api';

export const API_TIMEOUT_MS = 10000;
