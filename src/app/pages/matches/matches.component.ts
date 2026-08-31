import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { InteractionService } from '../../services/interaction.service';
import { ProfileCardComponent } from '../../shared/profile-card/profile-card.component';
import { Profile } from '../../models/profile.model';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule, RouterLink, ProfileCardComponent],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.scss',
})
export class MatchesComponent {
  myProfile?: Profile;
  matches: Profile[] = [];

  constructor(
    private profileService: ProfileService,
    public interactions: InteractionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.myProfile = this.profileService.getMyProfile();
    if (!this.myProfile) {
      this.router.navigateByUrl('/login');
      return;
    }
    this.matches = this.profileService.getMatches(this.myProfile);
  }

  isShortlisted(p: Profile): boolean {
    return !!this.myProfile && this.interactions.isShortlisted(this.myProfile.id, p.id);
  }
  hasSentInterest(p: Profile): boolean {
    return !!this.myProfile && this.interactions.hasSentInterest(this.myProfile.id, p.id);
  }
  onShortlistToggle(p: Profile): void {
    if (!this.myProfile) return;
    this.interactions.toggleShortlist(this.myProfile.id, p.id);
  }
  onSendInterest(p: Profile): void {
    if (!this.myProfile) return;
    this.interactions.sendInterest(this.myProfile.id, p.id);
  }
}
