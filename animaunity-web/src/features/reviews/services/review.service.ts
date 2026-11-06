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
  doctorReply: string | null;
  doctorRepliedAt: string | null;
  createdAt: string;
}

export interface ReplyReviewPayload {
  reply: string;
}

export const reviewService = {
  async getClinicReviews(clinicId: string): Promise<VetReviewItem[]> {
    const res = await apiClient.get<VetReviewItem[]>(`/vets/clinics/${clinicId}/reviews`);
    return res.data;
  },

  async replyReview(reviewId: string, payload: ReplyReviewPayload): Promise<VetReviewItem> {
    const res = await apiClient.post<VetReviewItem>(`/vets/reviews/${reviewId}/reply`, payload);
    return res.data;
  },
};
