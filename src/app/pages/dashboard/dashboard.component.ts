import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { InteractionService } from '../../services/interaction.service';
import { ProfileCardComponent } from '../../shared/profile-card/profile-card.component';
import { Profile } from '../../models/profile.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ProfileCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  myProfile?: Profile;
  matches: Profile[] = [];
  receivedCount = 0;
  sentCount = 0;
  shortlistCount = 0;

  constructor(private profileService: ProfileService, private interactions: InteractionService) {}

  ngOnInit(): void {
    this.myProfile = this.profileService.getMyProfile();
    if (!this.myProfile) return;
    this.matches = this.profileService.getMatches(this.myProfile).slice(0, 4);
    this.receivedCount = this.interactions.getReceivedInterests(this.myProfile.id).length;
    this.sentCount = this.interactions.getSentInterests(this.myProfile.id).length;
    this.shortlistCount = this.interactions.getShortlisted(this.myProfile.id).length;
  }

  get age(): number {
    return this.myProfile ? this.profileService.age(this.myProfile) : 0;
  }
}
