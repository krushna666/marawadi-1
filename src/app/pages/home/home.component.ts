import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProfileCardComponent } from '../../shared/profile-card/profile-card.component';
import { ProfileService } from '../../services/profile.service';
import { RELIGIONS, MOTHER_TONGUES, STATES_INDIA } from '../../data/constants';
import { Profile } from '../../models/profile.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ProfileCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  religions = RELIGIONS;
  motherTongues = MOTHER_TONGUES;
  states = STATES_INDIA;

  lookingFor: 'female' | 'male' = 'female';
  ageMin = 21;
  ageMax = 35;
  religion = '';

  featured: Profile[] = [];

  stats = [
    { label: 'Verified Profiles', value: '12.4L+' },
    { label: 'Success Stories', value: '85,000+' },
    { label: 'New Members Daily', value: '3,200+' },
    { label: 'Years of Trust', value: '25+' },
  ];

  steps = [
    { icon: '📝', title: 'Create Your Profile', desc: 'Sign up in minutes and tell us about yourself and what you are looking for.' },
    { icon: '🔍', title: 'Search & Filter', desc: 'Browse verified profiles using powerful filters — community, gotra, city, education & more.' },
    { icon: '💬', title: 'Connect', desc: 'Send interests, chat, and get to know your matches at your own pace.' },
    { icon: '💍', title: 'Find Your Match', desc: 'Meet the one, plan your journey together, and begin your happily ever after.' },
  ];

  testimonials = [
    { names: 'Rohan & Priya', text: 'We found each other through Marwadi Samaj and got married within a year. Forever grateful!', photo: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { names: 'Aditya & Neha', text: 'The filters made it so easy to find someone who matched our family values.', photo: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { names: 'Karan & Simran', text: 'Verified profiles gave us peace of mind. Highly recommend this platform!', photo: 'https://randomuser.me/api/portraits/women/44.jpg' },
  ];

  constructor(private profileService: ProfileService, private router: Router) {}

  ngOnInit(): void {
    this.featured = this.profileService
      .getAll()
      .filter((p) => p.isPremium || p.isVerified)
      .slice(0, 8);
  }

  search(): void {
    this.router.navigate(['/search'], {
      queryParams: {
        gender: this.lookingFor,
        ageMin: this.ageMin,
        ageMax: this.ageMax,
        religion: this.religion || undefined,
      },
    });
  }
}
