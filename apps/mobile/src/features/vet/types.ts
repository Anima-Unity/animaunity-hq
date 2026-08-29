export type VetSpecialization = 
  | 'ALL'
  | 'Surgeon'
  | 'Feline'
  | 'Canine'
  | 'Exotic'
  | 'General';

export interface DoctorProfile {
  id: string;
  name: string;
  licenseNumber: string;
  specialization: string;
  category: VetSpecialization;
  clinicName: string;
  practiceAddress: string;
  latitude: number;
  longitude: number;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  distanceKm?: number;
  nextAvailable: string;
  isVerified: boolean;
  isOpenNow: boolean;
  phone?: string;
}

export interface UserCoordinates {
  latitude: number;
  longitude: number;
  city?: string;
  district?: string;
}
