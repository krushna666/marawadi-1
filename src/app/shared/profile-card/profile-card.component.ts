import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Profile } from '../../models/profile.model';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-profile-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.scss',
})
export class ProfileCardComponent {
  @Input({ required: true }) profile!: Profile;
  @Input() shortlisted = false;
  @Input() interestSent = false;
  @Input() showActions = true;
  @Output() shortlistToggle = new EventEmitter<Profile>();
  @Output() sendInterest = new EventEmitter<Profile>();

  constructor(private profileService: ProfileService) {}

  get age(): number {
    return this.profileService.age(this.profile);
  }

  get heightLabel(): string {
    const totalInches = this.profile.heightCm / 2.54;
    const ft = Math.floor(totalInches / 12);
    const inch = Math.round(totalInches % 12);
    return `${ft}'${inch}" (${this.profile.heightCm}cm)`;
  }

  onShortlist(ev: Event): void {
    ev.preventDefault();
    ev.stopPropagation();
    this.shortlistToggle.emit(this.profile);
  }

  onInterest(ev: Event): void {
    ev.preventDefault();
    ev.stopPropagation();
    this.sendInterest.emit(this.profile);
  }
}
