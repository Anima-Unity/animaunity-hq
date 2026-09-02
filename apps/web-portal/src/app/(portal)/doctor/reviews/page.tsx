'use client';

import { Star, MessageSquare, AlertCircle, RefreshCw, ThumbsUp } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useMyDoctorProfileQuery } from '@/features/clinic-management/services/clinic-management.service';
import { reviewService, VetReviewItem } from '@/features/reviews/services/review.service';

export default function DoctorReviewsPage() {
  const { data: profile, isLoading: profileLoading } = useMyDoctorProfileQuery();
  
  // DTO flat mapping dari DoctorProfileResponseDto
  const clinicId = profile?.clinicId || profile?.clinic?.id;
  const clinicName = profile?.clinicName || profile?.clinic?.name;

  const {
    data: reviews = [],
    isLoading: reviewsLoading,
    isRefetching,
    refetch,
    error: reviewError,
  } = useQuery<VetReviewItem[]>({
    queryKey: ['clinic-reviews', clinicId],
    queryFn: () => reviewService.getClinicReviews(clinicId!),
    enabled: !!clinicId,
  });

  const loading = profileLoading || reviewsLoading;

  const averageRating = reviews.length
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const formatDoctorName = (name: string) => {
    return name.trim().toLowerCase().startsWith('drh') ? name : `drh. ${name}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Ulasan & Rating Fasyankes</h1>
          <p className="text-sm text-muted-foreground">
            Ulasan dan penilaian dari pemilik hewan peliharaan {clinicName ? `di ${clinicName}` : ''}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={loading || isRefetching || !clinicId}
          className="gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${isRefetching ? 'animate-spin' : ''}`} />
          Segarkan
        </Button>
      </div>

      {!profileLoading && !clinicId ? (
        <div className="flex items-center gap-3 rounded-lg border border-amber-500/20 bg-amber-50/50 p-4 text-sm text-amber-800 dark:bg-amber-950/20 dark:text-amber-300">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Profil dokter Anda belum terhubung dengan instansi klinik fasyankes mana pun.</span>
        </div>
      ) : reviewError ? (
        <div className="flex items-center gap-3 rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Gagal memuat daftar ulasan fasyankes.</span>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Rata-rata Rating</CardDescription>
                <CardTitle className="text-3xl font-bold flex items-center gap-2">
                  <span>{averageRating}</span>
                  <div className="flex text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-5 w-5 ${
                          s <= Math.round(Number(averageRating))
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground/30'
                        }`}
                      />
                    ))}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Dari total {reviews.length} ulasan pasien</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Ulasan</CardDescription>
                <CardTitle className="text-3xl font-bold flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  <span>{reviews.length}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Ulasan terverifikasi dari janji temu</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Tingkat Kepuasan</CardDescription>
                <CardTitle className="text-3xl font-bold flex items-center gap-2">
                  <ThumbsUp className="h-6 w-6 text-emerald-500" />
                  <span>
                    {reviews.length
                      ? `${Math.round((reviews.filter((r) => r.rating >= 4).length / reviews.length) * 100)}%`
                      : '0%'}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">Persentase rating bintang 4 dan 5</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Daftar Feedback Pasien</h2>

            {loading ? (
              <div className="text-center py-12 text-sm text-muted-foreground">Memuat ulasan...</div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-12 rounded-lg border border-dashed text-sm text-muted-foreground">
                Belum ada ulasan untuk fasyankes ini.
              </div>
            ) : (
              <div className="grid gap-4">
                {reviews.map((item) => (
                  <Card key={item.id} className="border-border/60">
                    <CardContent className="pt-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">{item.reviewerName}</span>
                          {item.doctorName && (
                            <Badge variant="outline" className="text-xs">
                              {formatDoctorName(item.doctorName)}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex text-amber-500">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= item.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-muted-foreground/30'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(item.createdAt).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {item.comment || <span className="italic">Tidak menyertakan komentar teks.</span>}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
