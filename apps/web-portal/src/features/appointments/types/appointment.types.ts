export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export type MedicalRecordType = 'VACCINE' | 'CHECKUP' | 'SURGERY' | 'TREATMENT' | 'WEIGHT';

export interface AppointmentItem {
  id: string;
  doctorProfileId: string;
  doctorName: string;
  clinicId?: string;
  clinicName?: string;
  petId: string;
  petName: string;
  petSpecies?: string;
  petBreed?: string;
  ownerName?: string;
  ownerPhone?: string;
  appointmentDate: string; // ISO format (YYYY-MM-DD)
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface UpdateStatusPayload {
  appointmentId: string;
  status: AppointmentStatus;
}

export interface CreateMedicalRecordPayload {
  appointmentId: string;
  type: MedicalRecordType;
  title: string;
  diagnosis?: string;
  prescription?: string;
  weightKg?: number;
  nextDueDate?: string; // YYYY-MM-DD
  notes?: string;
  autoSetCompleted?: boolean;
}
