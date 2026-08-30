export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export interface AppointmentItem {
  id: string;
  petName: string;
  petBreed?: string;
  petSpecies?: string;
  ownerName: string;
  ownerPhone?: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface UpdateStatusPayload {
  appointmentId: string;
  status: AppointmentStatus;
}
