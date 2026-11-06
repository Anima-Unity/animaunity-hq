import { api } from '@/services/api/client';
import type {
  VetClinicEntity,
  DoctorProfileEntity,
  BookingSubmissionPayload,
  AppointmentResponse,
  VetReviewEntity,
  CreateVetReviewPayload,
} from '../types';

export const vetApi = {
  /**
   * Mengambil daftar klinik terdekat dari koordinat GPS user
   */
  async getClinics(params?: {
    lat?: number;
    lon?: number;
    search?: string;
    city?: string;
  }): Promise<VetClinicEntity[]> {
    const response = await api.get<VetClinicEntity[]>('/vets', { params });
    return response.data;
  },

  /**
   * Mengambil daftar dokter hewan di klinik tertentu
   */
  async getDoctorsByClinic(clinicId: string): Promise<DoctorProfileEntity[]> {
    const response = await api.get<DoctorProfileEntity[]>(`/vets/clinics/${clinicId}/doctors`);
    return response.data;
  },

  /**
   * Submit reservasi janji temu dokter hewan
   */
  async createAppointment(payload: BookingSubmissionPayload): Promise<AppointmentResponse> {
    const response = await api.post<AppointmentResponse>('/vets/appointments', payload);
    return response.data;
  },

  /**
   * Mengambil riwayat janji temu milik Pet Owner yang login
   */
  async getMyAppointments(): Promise<AppointmentResponse[]> {
    const response = await api.get<AppointmentResponse[]>('/vets/appointments/me');
    return response.data;
  },

  /**
   * Mengambil daftar ulasan suatu klinik
   */
  async getClinicReviews(clinicId: string): Promise<VetReviewEntity[]> {
    const response = await api.get<VetReviewEntity[]>(`/vets/clinics/${clinicId}/reviews`);
    return response.data;
  },

  /**
   * Memberikan ulasan pasca konsultasi selesai
   */
  async createReview(payload: CreateVetReviewPayload): Promise<VetReviewEntity> {
    const response = await api.post<VetReviewEntity>('/vets/reviews', payload);
    return response.data;
  },
};
