export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest extends LoginRequest {
  name: string;
}

export interface PublicUser {
  id: string;
  email: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user?: PublicUser;
}
