export type PetStatus = 'AVAILABLE' | 'ADOPTED' | 'REGISTERED' | 'PENDING_ADOPTION';
export type PetGender = 'MALE' | 'FEMALE' | 'UNKNOWN';
export type PetSize = 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';

export interface MedicalRecord {
  id: string;
  petId: string;
  recordDate: string;
  type: string;
  notes?: string;
  vetName?: string;
  attachmentPath?: string;
  appointmentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PetProfile {
  id: string;
  userId?: string;
  shelterId?: string;
  name: string;
  species?: string;
  breed?: string;
  ageMonths?: number;
  dateOfBirth?: string;
  gender?: PetGender;
  size?: PetSize;
  color?: string;
  distinctiveFeatures?: string;
  description?: string;
  status: PetStatus;
  microchipId?: string;
  photoPath?: string;
  createdAt: string;
  updatedAt: string;
  medicalRecords?: MedicalRecord[];
}

export interface ThemeColors {
  background: string;
  text: string;
  textSecondary: string;
  cardBg: string;
  border: string;
  divider: string;            // BARU — dipakai AdoptedPetCard sebagai border footer (lebih halus dari `border`)
  primaryTint: string;
  primaryMint: string;
  accent: string;
  success: string;
  info: string;
  genderMale: string;         // BARU — sebelumnya AdoptedPetCard/UserPetCard fallback ke `info`/`accent`
  genderFemale: string;       // BARU

  subtleBgPrimary: string;
  subtleBgSuccess: string;
  subtleBgWarning: string;    // BARU — dipakai status "Vaksin Segera"
  subtleBgAccent: string;
  subtleBgInfo: string;

  subtleTextAccent: string;   // BARU — teks kontras di atas subtleBgAccent (alert medis, vaksin kadaluarsa)
  subtleTextSuccess: string;  // BARU — teks kontras di atas subtleBgSuccess (vaksin aktif, paspor aktif)
  subtleTextWarning: string;  // BARU — teks kontras di atas subtleBgWarning (vaksin segera)
  subtleTextInfo: string;     // BARU — teks kontras di atas subtleBgInfo (shelter banner, sertifikat)
}
