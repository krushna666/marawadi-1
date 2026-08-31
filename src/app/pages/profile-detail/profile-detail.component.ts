import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { AuthService } from '../../services/auth.service';
import { InteractionService } from '../../services/interaction.service';
import { Profile } from '../../models/profile.model';

@Component({
  selector: 'app-profile-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile-detail.component.html',
  styleUrl: './profile-detail.component.scss',
})
export class ProfileDetailComponent {
  profile?: Profile;
  myProfile?: Profile;
  activePhoto = 0;
  activeTab: 'about' | 'family' | 'career' | 'preference' | 'photos' = 'about';
  messageText = '';
  sentMessages: string[] = [];
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private profileService: ProfileService,
    public auth: AuthService,
    public interactions: InteractionService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id')!;
      this.profile = this.profileService.getById(id);
      this.notFound = !this.profile;
      this.activePhoto = 0;
      this.activeTab = 'about';
      this.myProfile = this.profileService.getMyProfile();
      window.scrollTo({ top: 0 });
    });
  }

  get age(): number {
    return this.profile ? this.profileService.age(this.profile) : 0;
  }

  get heightLabel(): string {
    if (!this.profile) return '';
    const totalInches = this.profile.heightCm / 2.54;
    const ft = Math.floor(totalInches / 12);
    const inch = Math.round(totalInches % 12);
    return `${ft}'${inch}" (${this.profile.heightCm} cm)`;
  }

  get isOwnProfile(): boolean {
    return !!this.myProfile && !!this.profile && this.myProfile.id === this.profile.id;
  }

  get isShortlisted(): boolean {
    return !!this.myProfile && !!this.profile && this.interactions.isShortlisted(this.myProfile.id, this.profile.id);
  }

  get hasSentInterest(): boolean {
    return !!this.myProfile && !!this.profile && this.interactions.hasSentInterest(this.myProfile.id, this.profile.id);
  }

  get isSameGotra(): boolean {
    return !!this.myProfile && !!this.profile && !this.isOwnProfile && this.profileService.isSameGotra(this.myProfile, this.profile);
  }

  requireLogin(): boolean {
    if (!this.auth.isLoggedIn()) {
      this.router.navigateByUrl('/login');
      return true;
    }
    return false;
  }

  toggleShortlist(): void {
    if (this.requireLogin() || !this.myProfile || !this.profile) return;
    this.interactions.toggleShortlist(this.myProfile.id, this.profile.id);
  }

  sendInterest(): void {
    if (this.requireLogin() || !this.myProfile || !this.profile) return;
    this.interactions.sendInterest(this.myProfile.id, this.profile.id);
  }

  sendMessage(): void {
    if (this.requireLogin() || !this.myProfile || !this.profile || !this.messageText.trim()) return;
    this.interactions.sendMessage(this.myProfile.id, this.profile.id, this.messageText.trim());
    this.sentMessages.push(this.messageText.trim());
    this.messageText = '';
  }
}
