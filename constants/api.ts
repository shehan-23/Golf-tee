
// Prefer an environment override if provided (Expo: EXPO_PUBLIC_API_URL)
const ENV_URL = process.env.EXPO_PUBLIC_API_URL;

// Default to localhost for local development. For emulators or physical devices
// set `EXPO_PUBLIC_API_URL` in your environment to the correct host:
// - Android emulator (AVD): http://10.0.2.2:5000
// - iOS simulator / desktop: http://localhost:5000
// - Physical device: http://<YOUR_PC_IP>:5000
const DEFAULT_URL = 'https://indecisively-unarboured-kiara.ngrok-free.dev';


export const BASE_URL = ENV_URL || DEFAULT_URL;

// Helper to build URLs
export const api = (path: string) => `${BASE_URL}${path.startsWith('/') ? path : '/' + path}`;

// Fetch with timeout to avoid indefinite hangs if the server is unreachable
export async function fetchWithTimeout(path: string, init?: RequestInit, timeoutMs = 15000): Promise<Response> {
	return Promise.race([
		fetch(api(path), init),
		new Promise<Response>((_, reject) => setTimeout(() => reject(new Error('Request timeout')), timeoutMs))
	]) as Promise<Response>;
}
