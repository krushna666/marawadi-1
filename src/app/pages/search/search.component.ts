import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { AuthService } from '../../services/auth.service';
import { InteractionService } from '../../services/interaction.service';
import { ProfileCardComponent } from '../../shared/profile-card/profile-card.component';
import { Profile, SearchFilters } from '../../models/profile.model';
import {
  RELIGIONS,
  CASTES_BY_RELIGION,
  GOTRAS_BY_CASTE,
  DEFAULT_GOTRAS,
  BLOOD_GROUPS,
  MOTHER_TONGUES,
  STATES_INDIA,
  CITIES_BY_STATE,
  EDUCATION_LEVELS,
  EMPLOYED_IN,
  DIETS,
  MARITAL_STATUSES,
} from '../../data/constants';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, ProfileCardComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
})
export class SearchComponent {
  religions = RELIGIONS;
  motherTongues = MOTHER_TONGUES;
  states = STATES_INDIA;
  education = EDUCATION_LEVELS;
  employedInOptions = EMPLOYED_IN;
  diets = DIETS;
  maritalStatuses = MARITAL_STATUSES;
  bloodGroups = BLOOD_GROUPS;

  filters: SearchFilters = {
    gender: 'female',
    ageMin: 18,
    ageMax: 60,
    heightMin: 140,
    heightMax: 210,
  };

  sortBy: 'recent' | 'ageAsc' | 'ageDesc' | 'income' = 'recent';
  page = 1;
  pageSize = 12;
  filtersOpen = false;

  allResults: Profile[] = [];
  myProfileId: string | undefined;

  constructor(
    private profileService: ProfileService,
    private auth: AuthService,
    public interactions: InteractionService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.myProfileId = this.profileService.getMyProfile()?.id;
    const qp = this.route.snapshot.queryParamMap;
    if (qp.get('gender')) this.filters.gender = qp.get('gender') as 'male' | 'female';
    if (qp.get('ageMin')) this.filters.ageMin = Number(qp.get('ageMin'));
    if (qp.get('ageMax')) this.filters.ageMax = Number(qp.get('ageMax'));
    if (qp.get('religion')) this.filters.religion = qp.get('religion')!;
    this.runSearch();
  }

  get castesForReligion(): string[] {
    return this.filters.religion ? CASTES_BY_RELIGION[this.filters.religion] ?? [] : [];
  }

  get gotrasForCaste(): string[] {
    return this.filters.caste ? GOTRAS_BY_CASTE[this.filters.caste] ?? DEFAULT_GOTRAS : [];
  }

  get citiesForState(): string[] {
    return this.filters.state ? CITIES_BY_STATE[this.filters.state] ?? [] : [];
  }

  runSearch(): void {
    this.page = 1;
    this.allResults = this.profileService.search(this.filters, this.myProfileId);
  }

  resetFilters(): void {
    this.filters = { gender: 'female', ageMin: 18, ageMax: 60, heightMin: 140, heightMax: 210 };
    this.runSearch();
  }

  get sortedResults(): Profile[] {
    const results = [...this.allResults];
    switch (this.sortBy) {
      case 'ageAsc':
        return results.sort((a, b) => this.profileService.age(a) - this.profileService.age(b));
      case 'ageDesc':
        return results.sort((a, b) => this.profileService.age(b) - this.profileService.age(a));
      case 'income':
        return results.sort((a, b) => b.annualIncome - a.annualIncome);
      default:
        return results.sort((a, b) => new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime());
    }
  }

  get pagedResults(): Profile[] {
    const start = (this.page - 1) * this.pageSize;
    return this.sortedResults.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.sortedResults.length / this.pageSize));
  }

  goToPage(p: number): void {
    if (p < 1 || p > this.totalPages) return;
    this.page = p;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  isShortlisted(p: Profile): boolean {
    return !!this.myProfileId && this.interactions.isShortlisted(this.myProfileId, p.id);
  }

  hasSentInterest(p: Profile): boolean {
    return !!this.myProfileId && this.interactions.hasSentInterest(this.myProfileId, p.id);
  }

  onShortlistToggle(p: Profile): void {
    if (!this.myProfileId) {
      this.router.navigateByUrl('/login');
      return;
    }
    this.interactions.toggleShortlist(this.myProfileId, p.id);
  }

  onSendInterest(p: Profile): void {
    if (!this.myProfileId) {
      this.router.navigateByUrl('/login');
      return;
    }
    this.interactions.sendInterest(this.myProfileId, p.id);
  }
}
