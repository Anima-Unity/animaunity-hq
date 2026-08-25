export interface ThemeColors {
  background: string; text: string; textSecondary: string; cardBg: string;
  border: string; primaryTint: string; primaryMint: string; accent: string;
  success: string; info: string; subtleBgPrimary: string; subtleBgSuccess: string;
  subtleBgAccent: string; subtleBgInfo: string;
}

export interface MedicalRecord {
  vaccinationStatus: 'Up-to-Date' | 'Pending' | 'Overdue';
  weight: number;
  nextVeterinaryVisit: string;
}

export interface PetProfile {
  id: string;
  name: string;
  species: string;
  breed: string;
  ownershipStatus: 'Registered' | 'In Shelter' | 'Adopted';
  gender: 'Male' | 'Female' | 'Unknown';
  microchipNumber: string;
  ageDisplay: string;
  photoUri: string;
  medicalRecord: MedicalRecord;
}

export interface AdoptionListing {
  id: string;
  name: string;
  species: string;
  breed: string;
  gender: 'Male' | 'Female';
  ageDisplay: string;
  isUrgentAdoption: boolean;
  compatibilityScore: number;
  photoUri: string;
  characteristics: string[];
}
