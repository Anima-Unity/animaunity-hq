export interface DoctorScheduleEntity {
  id?: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
}

export interface DoctorProfileEntity {
  id: string;
  userId: string;
  clinicId?: string;
  clinicName?: string;
  fullName: string;
  title?: string;
  licenseNumber: string;
  specialization?: string;
  bio?: string;
  photoUrl?: string;
  consultationFee?: string;
  isLeadDoctor: boolean;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  sipDocumentUrl?: string;
  schedules: DoctorScheduleEntity[];
}

export interface VetClinicEntity {
  id: string;
  name: string;
  tagline?: string;
  address: string;
  city: string;
  phone: string;
  whatsapp?: string;
  doctorInCharge: string;
  doctorTitle: string;
  leadDoctorId?: string;
  leadDoctorSip?: string;
  rating: number;
  totalReviews: number;
  open?: boolean;
  isOpen?: boolean;
  emergency24h?: boolean;
  isEmergency24h?: boolean;
  verified?: boolean;
  isVerified?: boolean;
  facilities: string[];
  imageUrl?: string;
  bannerUrl?: string;
  latitude: number;
  longitude: number;
  color: string;
  consultationFee?: string;
  operatingHours?: string;
}


export interface ProcessedVetSpot extends VetClinicEntity {
  distanceStr: string;
  etaStr: string;
}

export interface UserCoordinates {
  latitude: number;
  longitude: number;
  city?: string;
  district?: string;
}

export interface BookingSubmissionPayload {
  doctorProfileId: string;
  petId: string;
  appointmentDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  notes?: string;
}

export interface BookingSubmissionData {
  clinic: ProcessedVetSpot;
  doctorProfileId?: string;
  petId: string;
  petName: string;
  petBreed?: string;
  petPhoto?: string;
  serviceName: string;
  appointmentDate: string;
  timeSlot: string; // e.g. "09:00 - 10:00"
  notes?: string;
}

export interface AppointmentResponse {
  id: string;
  doctorProfileId: string;
  doctorName: string;
  clinicId?: string;
  clinicName?: string;
  petId: string;
  petName: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  notes?: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  createdAt: string;
}

export interface VetReviewEntity {
  id: string;
  clinicId: string;
  clinicName?: string;
  doctorProfileId?: string;
  doctorName?: string;
  userId: string;
  reviewerName: string;
  appointmentId: string;
  rating: number;
  comment?: string;
  doctorReply?: string | null;
  doctorRepliedAt?: string | null;
  createdAt: string;
}

export interface CreateVetReviewPayload {
  appointmentId: string;
  rating: number;
  comment?: string;
}
