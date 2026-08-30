export type VerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';

export interface DoctorVerificationItem {
  id: string; // doctorProfileId
  userId: string;
  fullName: string;
  email: string;
  phone?: string;
  sipNumber: string;
  sipDocumentUrl?: string;
  specialization?: string;
  clinicName?: string;
  isVerified: boolean;
  status: VerificationStatus;
  createdAt: string;
}

export interface VerifyDoctorPayload {
  doctorId: string;
  status: 'VERIFIED' | 'REJECTED';
  rejectionReason?: string;
}
