import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { InteractionService } from '../../services/interaction.service';
import { ProfileCardComponent } from '../../shared/profile-card/profile-card.component';
import { Profile } from '../../models/profile.model';

@Component({
  selector: 'app-shortlist',
  standalone: true,
  imports: [CommonModule, RouterLink, ProfileCardComponent],
  templateUrl: './shortlist.component.html',
  styleUrl: './shortlist.component.scss',
})
export class ShortlistComponent {
  myProfile?: Profile;
  shortlisted: Profile[] = [];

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
    this.refresh();
  }

  refresh(): void {
    if (!this.myProfile) return;
    const records = this.interactions.getShortlisted(this.myProfile.id);
    this.shortlisted = records
      .map((r) => this.profileService.getById(r.targetProfileId))
      .filter((p): p is Profile => !!p);
  }

  hasSentInterest(p: Profile): boolean {
    return !!this.myProfile && this.interactions.hasSentInterest(this.myProfile.id, p.id);
  }

  onShortlistToggle(p: Profile): void {
    if (!this.myProfile) return;
    this.interactions.toggleShortlist(this.myProfile.id, p.id);
    this.refresh();
  }

  onSendInterest(p: Profile): void {
    if (!this.myProfile) return;
    this.interactions.sendInterest(this.myProfile.id, p.id);
  }
}
