import { apiClient } from '@/lib/api-client';

export interface VetReviewItem {
  id: string;
  clinicId: string;
  clinicName: string;
  doctorProfileId: string | null;
  doctorName: string | null;
  userId: string;
  reviewerName: string;
  appointmentId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
}

export const reviewService = {
  async getClinicReviews(clinicId: string): Promise<VetReviewItem[]> {
    const res = await apiClient.get<VetReviewItem[]>(`/vets/clinics/${clinicId}/reviews`);
    return res.data;
  },
};
