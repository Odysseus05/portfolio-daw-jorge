export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

export interface AuthenticatedUser {
  id: number;
  email: string;
  roles: string[];
  lastLogin?: string;
  displayName?: string | null;
  avatarUrl?: string | null;
  avatarColor?: string | null;
  highContrast?: boolean | null;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name?: string;
}

