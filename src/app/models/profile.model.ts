export type Gender = 'male' | 'female';
export type MaritalStatus = 'Never Married' | 'Divorced' | 'Widowed' | 'Awaiting Divorce';

export interface Account {
  id: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface PartnerPreference {
  ageMin: number;
  ageMax: number;
  heightMin: number; // cm
  heightMax: number; // cm
  maritalStatus: MaritalStatus[];
  religion: string[];
  motherTongue: string[];
  education: string[];
  location: string[];
  incomeMin: number; // lakhs per annum
  excludeSameGotra: boolean;
}

export interface Profile {
  id: string;
  accountId: string;
  profileFor: 'Myself' | 'Son' | 'Daughter' | 'Brother' | 'Sister' | 'Relative' | 'Friend';
  firstName: string;
  lastName: string;
  gender: Gender;
  dob: string; // yyyy-mm-dd
  heightCm: number;
  weightKg: number;
  maritalStatus: MaritalStatus;
  religion: string;
  caste: string;
  subCaste?: string;
  gotra: string;
  bloodGroup: string;
  motherTongue: string;
  country: string;
  state: string;
  city: string;
  education: string;
  educationDetail?: string;
  occupation: string;
  employedIn: 'Private' | 'Government' | 'Business' | 'Self Employed' | 'Not Working';
  annualIncome: number; // lakhs
  diet: 'Vegetarian' | 'Non-Vegetarian' | 'Eggetarian' | 'Vegan';
  familyType: 'Nuclear' | 'Joint';
  familyStatus: 'Middle Class' | 'Upper Middle Class' | 'Rich' | 'Affluent';
  fatherOccupation: string;
  motherOccupation: string;
  siblings: number;
  aboutMe: string;
  hobbies: string[];
  photos: string[];
  horoscopeAvailable: boolean;
  manglik?: 'Yes' | 'No' | "Don't Know";
  partnerPreference: PartnerPreference;
  isVerified: boolean;
  isPremium: boolean;
  profileCompletion: number;
  createdAt: string;
  lastActive: string;
}

export interface InterestRecord {
  id: string;
  fromProfileId: string;
  toProfileId: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

export interface ShortlistRecord {
  id: string;
  ownerProfileId: string;
  targetProfileId: string;
  createdAt: string;
}

export interface MessageRecord {
  id: string;
  fromProfileId: string;
  toProfileId: string;
  text: string;
  createdAt: string;
}

export interface SearchFilters {
  keyword?: string;
  gender?: Gender;
  ageMin?: number;
  ageMax?: number;
  heightMin?: number;
  heightMax?: number;
  maritalStatus?: MaritalStatus | '';
  religion?: string;
  caste?: string;
  gotra?: string;
  bloodGroup?: string;
  motherTongue?: string;
  country?: string;
  state?: string;
  city?: string;
  education?: string;
  employedIn?: string;
  incomeMin?: number;
  diet?: string;
  manglik?: string;
  withPhoto?: boolean;
}
