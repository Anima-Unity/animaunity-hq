export interface VetClinicEntity {
  id: string;
  name: string;
  tagline: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  doctorInCharge: string;
  doctorTitle: string;
  rating: number;
  totalReviews: number;
  isOpen: boolean;
  isEmergency24h: boolean;
  facilities: string[];
  imageUrl: string;
  latitude: number;
  longitude: number;
  color: string;
  consultationFee: string;
  operatingHours: string;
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

export interface BookingSubmissionData {
  clinic: ProcessedVetSpot;
  petId: string;
  petName: string;
  petBreed?: string;
  petPhoto?: string;
  serviceName: string;
  timeSlot: string;
  notes: string;
}
