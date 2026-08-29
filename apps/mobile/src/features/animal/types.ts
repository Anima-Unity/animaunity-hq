// apps/mobile/src/features/animal/types.ts
export type PetStatus = 'AVAILABLE' | 'ADOPTED' | 'REGISTERED' | 'PENDING' | 'PENDING_ADOPTION' | 'SUSPENDED';
export type PetGender = 'MALE' | 'FEMALE' | 'UNKNOWN';
export type PetSize = 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
export type MedicalRecordType = 'VACCINE' | 'CHECKUP' | 'SURGERY' | 'TREATMENT' | 'WEIGHT';

export interface PetPhoto {
  id: string;
  photoUrl: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface MedicalRecord {
  id: string;
  petId: string;
  recordDate: string;
  type: MedicalRecordType;
  title: string;
  clinicName?: string;
  vetName?: string;
  notes?: string;
  weightKg?: number;
  nextDueDate?: string;
  attachmentPath?: string;
  appointmentId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateMedicalRecordPayload {
  type: MedicalRecordType;
  title: string;
  recordDate: string;
  clinicName?: string;
  vetName?: string;
  notes?: string;
  weightKg?: number;
  nextDueDate?: string;
}

export interface PetProfile {
  id: string;
  shelterId?: string | null;
  shelterName?: string;
  userId?: string | null;
  name: string;
  species?: string | null;
  breed?: string | null;
  color?: string | null;
  dateOfBirth?: string | null;
  ageMonths?: number | null;
  gender?: PetGender | null;
  size?: PetSize | null;
  distinctiveFeatures?: string | null;
  microchipId?: string | null;
  photoPath?: string | null;
  photoUrls?: string[];
  photos?: PetPhoto[];
  description?: string | null;
  status: PetStatus;
  createdAt: string;
  updatedAt?: string;
  medicalRecords?: MedicalRecord[];
}

export interface PetFilterParams {
  status?: string;
  species?: string;
  breed?: string;
  gender?: string;
  size?: string;
  shelterId?: string;
  search?: string;
  page?: number;
  sizePerPage?: number;
}

export interface PetCatalogResponse {
  content: PetProfile[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface PetCreatePayload {
  name: string;
  species?: string;
  breed?: string;
  color?: string;
  dateOfBirth?: string;
  ageMonths?: number;
  gender?: PetGender;
  size?: PetSize;
  distinctiveFeatures?: string;
  microchipId?: string;
  description?: string;
}

export interface PetUpdatePayload extends Partial<PetCreatePayload> {
  status?: PetStatus;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface ThemeColors {
  background: string;
  text: string;
  textSecondary: string;
  cardBg: string;
  border: string;
  divider: string;
  primaryTint: string;
  primaryMint: string;
  accent: string;
  success: string;
  info: string;
  genderMale: string;
  genderFemale: string;

  subtleBgPrimary: string;
  subtleBgSuccess: string;
  subtleBgWarning: string;
  subtleBgAccent: string;
  subtleBgInfo: string;

  subtleTextAccent: string;
  subtleTextSuccess: string;
  subtleTextWarning: string;
  subtleTextInfo: string;
}
