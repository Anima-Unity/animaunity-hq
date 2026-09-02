export interface DoctorScheduleItem {
  id?: string;
  dayOfWeek: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  isActive?: boolean;
}

export interface DoctorSchedulePayload {
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  isActive?: boolean;
}

export interface DoctorInClinic {
  id: string;
  fullName: string;
  title?: string;
  licenseNumber: string;
  specialization?: string;
  isLeadDoctor: boolean;
  status: string;
  consultationFee?: string;
}

export interface CreateClinicPayload {
  name: string;
  address: string;
  city: string;
  latitude?: number;
  longitude?: number;
  phoneNumber: string;
  email?: string;
  description?: string;
  facilities?: string;
  leadDoctorId?: string;
}

export interface HandoverLeadDoctorPayload {
  newLeadDoctorId: string;
}
