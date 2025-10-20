
// Prefer an environment override if provided (Expo: EXPO_PUBLIC_API_URL)
const ENV_URL = process.env.EXPO_PUBLIC_API_URL;

// Sensible defaults by platform
// - Android emulator maps host to 10.0.2.2
// - iOS simulator can use localhost
// - For physical devices, set EXPO_PUBLIC_API_URL to your LAN IP: http://<your-ip>:5000
const DEFAULT_URL = 'http://192.168.8.120:5000';

export const BASE_URL = ENV_URL || DEFAULT_URL!;

// Helper to build URLs
export const api = (path: string) => `${BASE_URL}${path.startsWith('/') ? path : '/' + path}`;

// Fetch with timeout to avoid indefinite hangs if the server is unreachable
export async function fetchWithTimeout(path: string, init?: RequestInit, timeoutMs = 15000): Promise<Response> {
	return Promise.race([
		fetch(api(path), init),
		new Promise<Response>((_, reject) => setTimeout(() => reject(new Error('Request timeout')), timeoutMs))
	]) as Promise<Response>;
}
