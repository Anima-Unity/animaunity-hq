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
  photoUrl?: string | null;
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
  imageUrl?: string;
  bannerUrl?: string;
  operatingHours?: string;
  leadDoctorId?: string;
}

export interface UpdateClinicPayload {
  name?: string;
  address?: string;
  city?: string;
  phone?: string;
  facilities?: string[];
  imageUrl?: string;
  bannerUrl?: string;
  operatingHours?: string;
  latitude?: number;
  longitude?: number;
}

export interface VetClinicDetail {
  id: string;
  name: string;
  tagline?: string;
  address: string;
  city: string;
  phone: string;
  whatsapp?: string;
  doctorInCharge: string;
  doctorTitle: string;
  rating: number;
  totalReviews: number;
  isOpen: boolean;
  isEmergency24h: boolean;
  isVerified: boolean;
  facilities: string[];
  imageUrl?: string;
  bannerUrl?: string;
  operatingHours?: string;
  latitude: number;
  longitude: number;
}

export interface HandoverLeadDoctorPayload {
  newLeadDoctorId: string;
}
