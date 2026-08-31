import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { Profile } from '../../models/profile.model';
import {
  RELIGIONS,
  CASTES_BY_RELIGION,
  GOTRAS_BY_CASTE,
  DEFAULT_GOTRAS,
  BLOOD_GROUPS,
  MOTHER_TONGUES,
  COUNTRIES,
  STATES_INDIA,
  CITIES_BY_STATE,
  EDUCATION_LEVELS,
  OCCUPATIONS,
  HOBBIES,
  MARITAL_STATUSES,
  EMPLOYED_IN,
  DIETS,
  FAMILY_STATUS,
} from '../../data/constants';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-profile.component.html',
  styleUrl: './edit-profile.component.scss',
})
export class EditProfileComponent {
  religions = RELIGIONS;
  motherTongues = MOTHER_TONGUES;
  countries = COUNTRIES;
  states = STATES_INDIA;
  education = EDUCATION_LEVELS;
  occupations = OCCUPATIONS;
  hobbiesList = HOBBIES;
  maritalStatuses = MARITAL_STATUSES;
  employedInOptions = EMPLOYED_IN;
  diets = DIETS;
  familyStatuses = FAMILY_STATUS;
  bloodGroups = BLOOD_GROUPS;
  gotraOther = '';

  profile?: Profile;
  activeTab: 'personal' | 'family' | 'career' | 'photos' | 'preference' = 'personal';
  saved = false;
  gotraSelect = '';

  constructor(private profileService: ProfileService, private router: Router) {}

  ngOnInit(): void {
    const p = this.profileService.getMyProfile();
    if (!p) {
      this.router.navigateByUrl('/login');
      return;
    }
    this.profile = JSON.parse(JSON.stringify(p));
    if (this.profile) {
      if (this.gotrasForCaste.includes(this.profile.gotra)) {
        this.gotraSelect = this.profile.gotra;
      } else {
        this.gotraSelect = 'Other';
        this.gotraOther = this.profile.gotra;
      }
    }
  }

  get castesForReligion(): string[] {
    return this.profile ? CASTES_BY_RELIGION[this.profile.religion] ?? [] : [];
  }

  get gotrasForCaste(): string[] {
    const caste = this.profile?.caste;
    return [...(caste ? GOTRAS_BY_CASTE[caste] ?? DEFAULT_GOTRAS : DEFAULT_GOTRAS), 'Other'];
  }

  onCasteChange(): void {
    this.gotraSelect = '';
    this.gotraOther = '';
  }

  get citiesForState(): string[] {
    return this.profile ? CITIES_BY_STATE[this.profile.state] ?? [] : [];
  }

  toggleHobby(hobby: string): void {
    if (!this.profile) return;
    const idx = this.profile.hobbies.indexOf(hobby);
    if (idx >= 0) {
      this.profile.hobbies.splice(idx, 1);
    } else {
      this.profile.hobbies.push(hobby);
    }
  }

  hasHobby(hobby: string): boolean {
    return !!this.profile?.hobbies.includes(hobby);
  }

  photoUploading = false;
  photoError = '';

  async onPhotoSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file || !this.profile) return;
    this.photoError = '';
    this.photoUploading = true;
    try {
      const url = await this.profileService.uploadPhoto(file);
      this.profile.photos.push(url);
    } catch (err: any) {
      this.photoError = err?.error?.message || 'Photo upload failed. Please try a smaller image.';
    } finally {
      this.photoUploading = false;
    }
  }

  removePhoto(index: number): void {
    this.profile?.photos.splice(index, 1);
  }

  togglePrefMaritalStatus(status: string): void {
    if (!this.profile) return;
    const list = this.profile.partnerPreference.maritalStatus as string[];
    const idx = list.indexOf(status);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(status);
  }

  hasPrefMaritalStatus(status: string): boolean {
    return !!this.profile?.partnerPreference.maritalStatus.includes(status as never);
  }

  saving = false;
  saveError = '';

  async save(): Promise<void> {
    if (!this.profile) return;
    this.profile.gotra = this.gotraSelect === 'Other' ? (this.gotraOther.trim() || 'Other') : this.gotraSelect;
    this.saveError = '';
    this.saving = true;
    try {
      this.profile = await this.profileService.update(this.profile);
      this.saved = true;
      setTimeout(() => (this.saved = false), 2500);
    } catch (err: any) {
      this.saveError = err?.error?.message || 'Could not save your profile. Please try again.';
    } finally {
      this.saving = false;
    }
  }
}
