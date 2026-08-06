export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}
// core/models/auth.models.ts
export interface AuthResponse {
  token: string;
  refreshToken: string;
  expiration: string;
  email: string;
  fullName: string;
}

