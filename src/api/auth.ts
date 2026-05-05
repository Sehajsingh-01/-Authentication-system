import axios from 'axios';
import type { LoginPayload, RegisterPayload, ApiResponse, User } from '../types';

// Since this is a frontend-only demo (no real backend running),
// we simulate the API with localStorage-based mock responses.
// In production, replace BASE_URL with your real backend URL.
const BASE_URL = '/api/auth';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Mock helpers ───────────────────────────────────────────────────────────
function getUsers(): Record<string, { id: string; name: string; email: string; password: string; createdAt: string }> {
  try {
    return JSON.parse(localStorage.getItem('_mock_users') || '{}');
  } catch {
    return {};
  }
}

function saveUsers(users: ReturnType<typeof getUsers>) {
  localStorage.setItem('_mock_users', JSON.stringify(users));
}

function generateToken(userId: string): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({ sub: userId, iat: Date.now(), exp: Date.now() + 86400000 }));
  const signature = btoa(`${userId}-secret-${Date.now()}`);
  return `${header}.${payload}.${signature}`;
}

function parseToken(token: string): { sub: string } | null {
  try {
    const parts = token.split('.');
    return JSON.parse(atob(parts[1]));
  } catch {
    return null;
  }
}

function simulateDelay(ms = 900) {
  return new Promise((r) => setTimeout(r, ms));
}

// ─── Auth API (Mock) ────────────────────────────────────────────────────────
export async function registerUser(payload: RegisterPayload): Promise<ApiResponse<User>> {
  await simulateDelay();
  const users = getUsers();
  const existing = Object.values(users).find((u) => u.email === payload.email);
  if (existing) {
    throw { response: { data: { message: 'An account with this email already exists.' } } };
  }

  // Simple password hash simulation (NOT real bcrypt — backend would do this)
  const id = `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const newUser = {
    id,
    name: payload.name,
    email: payload.email,
    password: btoa(payload.password), // simulated hash
    createdAt: new Date().toISOString(),
  };

  users[id] = newUser;
  saveUsers(users);

  const token = generateToken(id);
  const user: User = { id, name: payload.name, email: payload.email, createdAt: newUser.createdAt };

  return { success: true, message: 'Account created successfully!', token, user };
}

export async function loginUser(payload: LoginPayload): Promise<ApiResponse<User>> {
  await simulateDelay();
  const users = getUsers();
  const found = Object.values(users).find((u) => u.email === payload.email);

  if (!found) {
    throw { response: { data: { message: "We couldn't find an account with that email." } } };
  }

  if (atob(found.password) !== payload.password) {
    throw { response: { data: { message: 'Incorrect password. Please try again.' } } };
  }

  const token = generateToken(found.id);
  const user: User = { id: found.id, name: found.name, email: found.email, createdAt: found.createdAt };
  return { success: true, message: 'Welcome back!', token, user };
}

export async function getProfile(token: string): Promise<ApiResponse<User>> {
  await simulateDelay(400);
  const parsed = parseToken(token);
  if (!parsed) throw { response: { data: { message: 'Invalid or expired session.' } } };

  const users = getUsers();
  const found = users[parsed.sub];
  if (!found) throw { response: { data: { message: 'User not found.' } } };

  const user: User = { id: found.id, name: found.name, email: found.email, createdAt: found.createdAt };
  return { success: true, message: 'Profile fetched.', user };
}
