import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { InterestRecord, MessageRecord, ShortlistRecord } from '../models/profile.model';

@Injectable({ providedIn: 'root' })
export class InteractionService {
  private sentCache: InterestRecord[] = [];
  private receivedCache: InterestRecord[] = [];
  private shortlistCache: ShortlistRecord[] = [];
  private hydratedForProfileId: string | null = null;

  constructor(private http: HttpClient) {}

  /** Called after login/register (and at app init if a session is restored) to hydrate this user's interactions. */
  async loadForProfile(profileId: string): Promise<void> {
    try {
      const [sent, received, shortlist] = await Promise.all([
        firstValueFrom(this.http.get<InterestRecord[]>(`/api/interests/sent/${profileId}`)),
        firstValueFrom(this.http.get<InterestRecord[]>(`/api/interests/received/${profileId}`)),
        firstValueFrom(this.http.get<ShortlistRecord[]>(`/api/shortlist/${profileId}`)),
      ]);
      this.sentCache = sent;
      this.receivedCache = received;
      this.shortlistCache = shortlist;
      this.hydratedForProfileId = profileId;
    } catch {
      this.sentCache = [];
      this.receivedCache = [];
      this.shortlistCache = [];
    }
  }

  clear(): void {
    this.sentCache = [];
    this.receivedCache = [];
    this.shortlistCache = [];
    this.hydratedForProfileId = null;
  }

  // ---- Interests ----
  sendInterest(fromProfileId: string, toProfileId: string): void {
    if (this.sentCache.some((r) => r.fromProfileId === fromProfileId && r.toProfileId === toProfileId)) return;
    const optimistic: InterestRecord = {
      id: 'pending-' + Date.now(),
      fromProfileId,
      toProfileId,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    this.sentCache = [...this.sentCache, optimistic];
    firstValueFrom(this.http.post<InterestRecord>('/api/interests', { fromProfileId, toProfileId }))
      .then((saved) => {
        this.sentCache = this.sentCache.map((r) => (r.id === optimistic.id ? saved : r));
      })
      .catch(() => {
        this.sentCache = this.sentCache.filter((r) => r.id !== optimistic.id);
      });
  }

  withdrawInterest(fromProfileId: string, toProfileId: string): void {
    this.sentCache = this.sentCache.filter((r) => !(r.fromProfileId === fromProfileId && r.toProfileId === toProfileId));
    firstValueFrom(this.http.delete('/api/interests', { body: { fromProfileId, toProfileId } })).catch(() => {});
  }

  respondToInterest(interestId: string, status: 'accepted' | 'declined'): void {
    this.receivedCache = this.receivedCache.map((r) => (r.id === interestId ? { ...r, status } : r));
    firstValueFrom(this.http.patch(`/api/interests/${interestId}`, { status })).catch(() => {});
  }

  getSentInterests(profileId: string): InterestRecord[] {
    return this.hydratedForProfileId === profileId ? this.sentCache : [];
  }

  getReceivedInterests(profileId: string): InterestRecord[] {
    return this.hydratedForProfileId === profileId ? this.receivedCache : [];
  }

  hasSentInterest(fromProfileId: string, toProfileId: string): boolean {
    if (this.hydratedForProfileId !== fromProfileId) return false;
    return this.sentCache.some((r) => r.fromProfileId === fromProfileId && r.toProfileId === toProfileId);
  }

  // ---- Shortlist ----
  toggleShortlist(ownerProfileId: string, targetProfileId: string): boolean {
    const idx = this.shortlistCache.findIndex((r) => r.ownerProfileId === ownerProfileId && r.targetProfileId === targetProfileId);
    const nowShortlisted = idx === -1;
    if (idx >= 0) {
      this.shortlistCache = this.shortlistCache.filter((_, i) => i !== idx);
    } else {
      this.shortlistCache = [
        ...this.shortlistCache,
        { id: 'pending-' + Date.now(), ownerProfileId, targetProfileId, createdAt: new Date().toISOString() },
      ];
    }
    firstValueFrom(this.http.post<{ shortlisted: boolean }>('/api/shortlist/toggle', { ownerProfileId, targetProfileId })).catch(() => {});
    return nowShortlisted;
  }

  isShortlisted(ownerProfileId: string, targetProfileId: string): boolean {
    if (this.hydratedForProfileId !== ownerProfileId) return false;
    return this.shortlistCache.some((r) => r.ownerProfileId === ownerProfileId && r.targetProfileId === targetProfileId);
  }

  getShortlisted(ownerProfileId: string): ShortlistRecord[] {
    return this.hydratedForProfileId === ownerProfileId ? this.shortlistCache : [];
  }

  // ---- Messages ----
  sendMessage(fromProfileId: string, toProfileId: string, text: string): void {
    firstValueFrom(this.http.post<MessageRecord>('/api/messages', { fromProfileId, toProfileId, text })).catch(() => {});
  }

  async getConversation(profileIdA: string, profileIdB: string): Promise<MessageRecord[]> {
    try {
      return await firstValueFrom(this.http.get<MessageRecord[]>(`/api/messages/${profileIdA}/${profileIdB}`));
    } catch {
      return [];
    }
  }
}
