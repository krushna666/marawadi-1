import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProfileService } from '../../services/profile.service';
import { InteractionService } from '../../services/interaction.service';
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
  MARITAL_STATUSES,
  EMPLOYED_IN,
  DIETS,
  FAMILY_STATUS,
} from '../../data/constants';
import { Profile } from '../../models/profile.model';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { mismatch: true } : null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  religions = RELIGIONS;
  motherTongues = MOTHER_TONGUES;
  countries = COUNTRIES;
  states = STATES_INDIA;
  education = EDUCATION_LEVELS;
  occupations = OCCUPATIONS;
  maritalStatuses = MARITAL_STATUSES;
  employedInOptions = EMPLOYED_IN;
  diets = DIETS;
  familyStatuses = FAMILY_STATUS;
  bloodGroups = BLOOD_GROUPS;
  profileForOptions = ['Myself', 'Son', 'Daughter', 'Brother', 'Sister', 'Relative', 'Friend'];

  step = 1;
  totalSteps = 5;
  errorMessage = '';
  loading = false;

  form = this.fb.group({
    profileFor: ['Myself', Validators.required],
    gender: ['male', Validators.required],
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    dob: ['', Validators.required],
    maritalStatus: ['Never Married', Validators.required],

    religion: ['Hindu', Validators.required],
    caste: ['', Validators.required],
    gotra: ['', Validators.required],
    gotraOther: [''],
    motherTongue: ['Marwari', Validators.required],
    country: ['India', Validators.required],
    state: ['Rajasthan', Validators.required],
    city: ['', Validators.required],

    heightCm: [170, [Validators.required, Validators.min(120), Validators.max(220)]],
    bloodGroup: ['', Validators.required],
    education: ['', Validators.required],
    occupation: ['', Validators.required],
    employedIn: ['Private', Validators.required],
    annualIncome: [5, [Validators.required, Validators.min(0)]],
    diet: ['Vegetarian', Validators.required],

    aboutMe: ['', [Validators.required, Validators.minLength(20)]],

    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required],
  }, { validators: passwordMatchValidator });

  get castesForReligion(): string[] {
    return CASTES_BY_RELIGION[this.form.value.religion || 'Hindu'] ?? [];
  }

  get gotrasForCaste(): string[] {
    const caste = this.form.value.caste;
    return [...(caste ? GOTRAS_BY_CASTE[caste] ?? DEFAULT_GOTRAS : DEFAULT_GOTRAS), 'Other'];
  }

  get citiesForState(): string[] {
    return CITIES_BY_STATE[this.form.value.state || 'Rajasthan'] ?? [];
  }

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private profiles: ProfileService,
    private interactions: InteractionService,
    private router: Router
  ) {}

  private stepFields: Record<number, string[]> = {
    1: ['profileFor', 'gender', 'firstName', 'lastName', 'dob', 'maritalStatus'],
    2: ['religion', 'caste', 'gotra', 'motherTongue', 'country', 'state', 'city'],
    3: ['heightCm', 'bloodGroup', 'education', 'occupation', 'employedIn', 'annualIncome', 'diet'],
    4: ['aboutMe'],
    5: ['email', 'password', 'confirmPassword'],
  };

  isStepValid(step: number): boolean {
    return this.stepFields[step].every((f) => this.form.get(f)?.valid);
  }

  next(): void {
    const fields = this.stepFields[this.step];
    fields.forEach((f) => this.form.get(f)?.markAsTouched());
    if (!this.isStepValid(this.step)) return;
    if (this.step < this.totalSteps) this.step++;
  }

  prev(): void {
    if (this.step > 1) this.step--;
  }

  goToStep(s: number): void {
    if (s < this.step) this.step = s;
  }

  async submit(): Promise<void> {
    this.errorMessage = '';
    Object.keys(this.form.controls).forEach((f) => this.form.get(f)?.markAsTouched());
    if (this.form.invalid) {
      if (this.form.errors?.['mismatch']) {
        this.errorMessage = 'Passwords do not match.';
      }
      return;
    }

    this.loading = true;
    const v = this.form.getRawValue();
    const resolvedGotra = v.gotra === 'Other' ? (v.gotraOther || 'Other').trim() : v.gotra!;

    const profile: RegisterProfilePayload = {
      profileFor: v.profileFor as Profile['profileFor'],
      firstName: v.firstName!,
      lastName: v.lastName!,
      gender: v.gender as Profile['gender'],
      dob: v.dob!,
      heightCm: Number(v.heightCm),
      weightKg: 65,
      maritalStatus: v.maritalStatus as Profile['maritalStatus'],
      religion: v.religion!,
      caste: v.caste!,
      gotra: resolvedGotra,
      bloodGroup: v.bloodGroup!,
      motherTongue: v.motherTongue!,
      country: v.country!,
      state: v.state!,
      city: v.city!,
      education: v.education!,
      occupation: v.occupation!,
      employedIn: v.employedIn as Profile['employedIn'],
      annualIncome: Number(v.annualIncome),
      diet: v.diet as Profile['diet'],
      familyType: 'Nuclear',
      familyStatus: 'Middle Class',
      fatherOccupation: '',
      motherOccupation: '',
      siblings: 0,
      aboutMe: v.aboutMe!,
      hobbies: [],
      photos: [],
      horoscopeAvailable: false,
      partnerPreference: {
        ageMin: 21,
        ageMax: 35,
        heightMin: 150,
        heightMax: 190,
        maritalStatus: ['Never Married'],
        religion: [v.religion!],
        motherTongue: [v.motherTongue!],
        education: [],
        location: [v.state!],
        incomeMin: 0,
        excludeSameGotra: true,
      },
    };

    const result = await this.auth.register({ email: v.email!, password: v.password!, profile });
    this.loading = false;
    if (result.success) {
      if (result.profile) {
        this.profiles.upsertIntoCache(result.profile);
        await this.interactions.loadForProfile(result.profile.id);
      }
      this.router.navigateByUrl('/dashboard');
    } else {
      this.errorMessage = result.message || 'Registration failed.';
      this.step = 5;
    }
  }
}

type RegisterProfilePayload = Omit<
  Profile,
  'id' | 'accountId' | 'createdAt' | 'lastActive' | 'profileCompletion' | 'isVerified' | 'isPremium'
>;
