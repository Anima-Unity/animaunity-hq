export type VerificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface DoctorScheduleItem {
  id?: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
}

export interface DoctorVerificationItem {
  id: string; // doctorProfileId
  userId: string;
  clinicId?: string;
  clinicName?: string;
  fullName: string;
  title?: string;
  licenseNumber: string; // Nomor SIP
  specialization?: string;
  bio?: string;
  photoUrl?: string;
  consultationFee?: string;
  isLeadDoctor: boolean;
  status: VerificationStatus;
  sipDocumentUrl?: string;
  rejectionReason?: string;
  schedules?: DoctorScheduleItem[];
}

export interface VerifyDoctorPayload {
  doctorId: string;
  status: 'APPROVED' | 'REJECTED';
  rejectionReason?: string;
}

export interface VerifyClinicPayload {
  clinicId: string;
  verified: boolean;
}
