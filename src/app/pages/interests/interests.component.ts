import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { InteractionService } from '../../services/interaction.service';
import { InterestRecord, Profile } from '../../models/profile.model';

interface InterestRow {
  record: InterestRecord;
  profile: Profile;
}

@Component({
  selector: 'app-interests',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './interests.component.html',
  styleUrl: './interests.component.scss',
})
export class InterestsComponent {
  myProfile?: Profile;
  tab: 'received' | 'sent' = 'received';
  received: InterestRow[] = [];
  sent: InterestRow[] = [];

  constructor(
    private profileService: ProfileService,
    private interactions: InteractionService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.myProfile = this.profileService.getMyProfile();
    if (!this.myProfile) {
      this.router.navigateByUrl('/login');
      return;
    }
    const qpTab = this.route.snapshot.queryParamMap.get('tab');
    if (qpTab === 'sent' || qpTab === 'received') this.tab = qpTab;
    this.refresh();
  }

  refresh(): void {
    if (!this.myProfile) return;
    this.received = this.interactions
      .getReceivedInterests(this.myProfile.id)
      .map((record) => ({ record, profile: this.profileService.getById(record.fromProfileId)! }))
      .filter((r) => !!r.profile)
      .sort((a, b) => new Date(b.record.createdAt).getTime() - new Date(a.record.createdAt).getTime());

    this.sent = this.interactions
      .getSentInterests(this.myProfile.id)
      .map((record) => ({ record, profile: this.profileService.getById(record.toProfileId)! }))
      .filter((r) => !!r.profile)
      .sort((a, b) => new Date(b.record.createdAt).getTime() - new Date(a.record.createdAt).getTime());
  }

  accept(row: InterestRow): void {
    this.interactions.respondToInterest(row.record.id, 'accepted');
    this.refresh();
  }

  decline(row: InterestRow): void {
    this.interactions.respondToInterest(row.record.id, 'declined');
    this.refresh();
  }

  withdraw(row: InterestRow): void {
    if (!this.myProfile) return;
    this.interactions.withdrawInterest(this.myProfile.id, row.profile.id);
    this.refresh();
  }
}
