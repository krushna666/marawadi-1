import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Profile, SearchFilters } from '../models/profile.model';
import { AuthService } from './auth.service';

function calcAge(dob: string): number {
  const birth = new Date(dob);
  const diff = Date.now() - birth.getTime();
  return Math.floor(diff / (365.25 * 24 * 3600 * 1000));
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly cache = signal<Profile[]>([]);

  constructor(private http: HttpClient, private auth: AuthService) {}

  /** Fetches every profile once (called from the app initializer) and hydrates the in-memory cache. */
  async loadAll(): Promise<void> {
    try {
      const profiles = await firstValueFrom(this.http.get<Profile[]>('/api/profiles'));
      this.cache.set(profiles);
    } catch {
      this.cache.set([]);
    }
  }

  upsertIntoCache(profile: Profile): void {
    const list = this.cache();
    const idx = list.findIndex((p) => p.id === profile.id);
    if (idx === -1) {
      this.cache.set([...list, profile]);
    } else {
      const next = [...list];
      next[idx] = profile;
      this.cache.set(next);
    }
  }

  age(profile: Profile): number {
    return calcAge(profile.dob);
  }

  getAll(): Profile[] {
    return this.cache();
  }

  getById(id: string): Profile | undefined {
    return this.cache().find((p) => p.id === id);
  }

  getByAccountId(accountId: string): Profile | undefined {
    return this.cache().find((p) => p.accountId === accountId);
  }

  getMyProfile(): Profile | undefined {
    const accountId = this.auth.currentAccountId();
    if (!accountId) return undefined;
    return this.getByAccountId(accountId);
  }

  async update(updated: Profile): Promise<Profile> {
    const saved = await firstValueFrom(this.http.put<Profile>(`/api/profiles/${updated.id}`, updated));
    this.upsertIntoCache(saved);
    return saved;
  }

  async uploadPhoto(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('photo', file);
    const res = await firstValueFrom(this.http.post<{ url: string }>('/api/upload/photo', formData));
    return res.url;
  }

  search(filters: SearchFilters, excludeId?: string): Profile[] {
    let results = this.cache();
    if (excludeId) {
      results = results.filter((p) => p.id !== excludeId);
    }
    if (filters.gender) {
      results = results.filter((p) => p.gender === filters.gender);
    }
    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      results = results.filter(
        (p) =>
          `${p.firstName} ${p.lastName}`.toLowerCase().includes(kw) ||
          p.city.toLowerCase().includes(kw) ||
          p.occupation.toLowerCase().includes(kw) ||
          p.caste.toLowerCase().includes(kw)
      );
    }
    if (filters.ageMin != null) {
      results = results.filter((p) => this.age(p) >= filters.ageMin!);
    }
    if (filters.ageMax != null) {
      results = results.filter((p) => this.age(p) <= filters.ageMax!);
    }
    if (filters.heightMin != null) {
      results = results.filter((p) => p.heightCm >= filters.heightMin!);
    }
    if (filters.heightMax != null) {
      results = results.filter((p) => p.heightCm <= filters.heightMax!);
    }
    if (filters.maritalStatus) {
      results = results.filter((p) => p.maritalStatus === filters.maritalStatus);
    }
    if (filters.religion) {
      results = results.filter((p) => p.religion === filters.religion);
    }
    if (filters.caste) {
      results = results.filter((p) => p.caste === filters.caste);
    }
    if (filters.gotra) {
      results = results.filter((p) => p.gotra === filters.gotra);
    }
    if (filters.bloodGroup) {
      results = results.filter((p) => p.bloodGroup === filters.bloodGroup);
    }
    if (filters.motherTongue) {
      results = results.filter((p) => p.motherTongue === filters.motherTongue);
    }
    if (filters.country) {
      results = results.filter((p) => p.country === filters.country);
    }
    if (filters.state) {
      results = results.filter((p) => p.state === filters.state);
    }
    if (filters.city) {
      results = results.filter((p) => p.city === filters.city);
    }
    if (filters.education) {
      results = results.filter((p) => p.education === filters.education);
    }
    if (filters.employedIn) {
      results = results.filter((p) => p.employedIn === filters.employedIn);
    }
    if (filters.incomeMin != null) {
      results = results.filter((p) => p.annualIncome >= filters.incomeMin!);
    }
    if (filters.diet) {
      results = results.filter((p) => p.diet === filters.diet);
    }
    if (filters.manglik) {
      results = results.filter((p) => p.manglik === filters.manglik);
    }
    if (filters.withPhoto) {
      results = results.filter((p) => p.photos.length > 0);
    }
    return results;
  }

  getMatches(profile: Profile): Profile[] {
    const oppositeGender = profile.gender === 'male' ? 'female' : 'male';
    const pref = profile.partnerPreference;
    return this.cache()
      .filter((p) => p.id !== profile.id && p.gender === oppositeGender)
      .filter((p) => {
        const age = this.age(p);
        const ageOk = age >= pref.ageMin && age <= pref.ageMax;
        const heightOk = p.heightCm >= pref.heightMin && p.heightCm <= pref.heightMax;
        const religionOk = pref.religion.length === 0 || pref.religion.includes(p.religion);
        const maritalOk = pref.maritalStatus.length === 0 || pref.maritalStatus.includes(p.maritalStatus);
        const incomeOk = p.annualIncome >= pref.incomeMin;
        const gotraOk = !pref.excludeSameGotra || p.gotra !== profile.gotra;
        return ageOk && heightOk && religionOk && maritalOk && incomeOk && gotraOk;
      })
      .sort((a, b) => b.profileCompletion - a.profileCompletion);
  }

  isSameGotra(a: Profile, b: Profile): boolean {
    return a.gotra === b.gotra;
  }
}
