import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Profile } from '../models/profile.model';
import { getToken, setToken } from './token-storage';

export interface Account {
  id: string;
  email: string;
  createdAt: string;
}

export type RegisterProfilePayload = Omit<
  Profile,
  'id' | 'accountId' | 'createdAt' | 'lastActive' | 'profileCompletion' | 'isVerified' | 'isPremium'
>;

export interface RegisterPayload {
  email: string;
  password: string;
  profile: RegisterProfilePayload;
}

export interface AuthResult {
  success: boolean;
  message?: string;
  profile?: Profile;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly accountSignal = signal<Account | null>(null);
  readonly account = computed(() => this.accountSignal());
  readonly isLoggedIn = computed(() => !!this.accountSignal());

  constructor(private http: HttpClient, private router: Router) {}

  /** Called once at app startup to restore a session from a stored JWT, if any. */
  async restoreSession(): Promise<Profile | null> {
    if (!getToken()) return null;
    try {
      const res = await firstValueFrom(this.http.get<{ account: Account; profile: Profile | null }>('/api/auth/me'));
      this.accountSignal.set(res.account);
      return res.profile;
    } catch {
      setToken(null);
      this.accountSignal.set(null);
      return null;
    }
  }

  async login(email: string, password: string): Promise<AuthResult> {
    try {
      const res = await firstValueFrom(
        this.http.post<{ token: string; account: Account; profile: Profile | null }>('/api/auth/login', { email, password })
      );
      setToken(res.token);
      this.accountSignal.set(res.account);
      return { success: true, profile: res.profile ?? undefined };
    } catch (err: any) {
      return { success: false, message: err?.error?.message || 'Login failed.' };
    }
  }

  logout(): void {
    setToken(null);
    this.accountSignal.set(null);
    this.router.navigateByUrl('/');
  }

  async register(payload: RegisterPayload): Promise<AuthResult> {
    try {
      const res = await firstValueFrom(
        this.http.post<{ token: string; account: Account; profile: Profile }>('/api/auth/register', payload)
      );
      setToken(res.token);
      this.accountSignal.set(res.account);
      return { success: true, profile: res.profile };
    } catch (err: any) {
      return { success: false, message: err?.error?.message || 'Registration failed.' };
    }
  }

  async getDemoCredentials(): Promise<{ email: string; password: string } | null> {
    try {
      return await firstValueFrom(this.http.get<{ email: string; password: string } | null>('/api/auth/demo-credentials'));
    } catch {
      return null;
    }
  }

  currentAccountId(): string | null {
    return this.accountSignal()?.id ?? null;
  }
}
