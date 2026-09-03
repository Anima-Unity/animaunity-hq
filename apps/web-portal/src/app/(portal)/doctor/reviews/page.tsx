'use client';

import { useState } from 'react';
import { Star, MessageSquare, AlertCircle, RefreshCw, ThumbsUp, CornerDownRight, Send, CheckCircle2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useMyDoctorProfileQuery } from '@/features/clinic-management/services/clinic-management.service';
import { reviewService, VetReviewItem } from '@/features/reviews/services/review.service';

export default function DoctorReviewsPage() {
  const queryClient = useQueryClient();
  const { data: profile, isLoading: profileLoading } = useMyDoctorProfileQuery();

  const clinicId = profile?.clinicId || profile?.clinic?.id;
  const clinicName = profile?.clinicName || profile?.clinic?.name;

  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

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

  const replyMutation = useMutation({
    mutationFn: ({ reviewId, reply }: { reviewId: string; reply: string }) =>
      reviewService.replyReview(reviewId, { reply }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clinic-reviews', clinicId] });
      setActiveReplyId(null);
      setReplyText('');
    },
  });

  const loading = profileLoading || reviewsLoading;

  const averageRating = reviews.length
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const formatDoctorName = (name: string) => {
    return name.trim().toLowerCase().startsWith('drh') ? name : `drh. ${name}`;
  };

  const handleStartReply = (item: VetReviewItem) => {
    setActiveReplyId(item.id);
    setReplyText(item.doctorReply || '');
  };

  const handleSendReply = (reviewId: string) => {
    if (!replyText.trim()) return;
    replyMutation.mutate({ reviewId, reply: replyText.trim() });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Ulasan & Rating Fasyankes</h1>
          <p className="text-sm text-muted-foreground">
            Kelola ulasan pasien dan tanggapi secara resmi {clinicName ? `di ${clinicName}` : ''}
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
                    <CardContent className="pt-6 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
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

                      <p className="text-sm text-muted-foreground">
                        {item.comment || <span className="italic">Tidak menyertakan komentar teks.</span>}
                      </p>

                      {item.doctorReply && activeReplyId !== item.id && (
                        <div className="mt-3 rounded-lg bg-muted/60 p-3 text-sm border-l-4 border-primary">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-xs text-primary flex items-center gap-1.5">
                              <CheckCircle2 className="h-3.5 w-3.5" /> Tanggapan Klinik
                            </span>
                            {item.doctorRepliedAt && (
                              <span className="text-[11px] text-muted-foreground">
                                {new Date(item.doctorRepliedAt).toLocaleDateString('id-ID', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </span>
                            )}
                          </div>
                          <p className="text-muted-foreground text-xs">{item.doctorReply}</p>
                        </div>
                      )}

                      <div className="pt-2 border-t border-border/40 flex flex-col gap-2">
                        {activeReplyId === item.id ? (
                          <div className="space-y-2 mt-2">
                            <Textarea
                              placeholder="Tulis tanggapan resmi dari pihak dokter/klinik..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              rows={3}
                              className="text-sm"
                            />
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setActiveReplyId(null)}
                                disabled={replyMutation.isPending}
                              >
                                Batal
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleSendReply(item.id)}
                                disabled={replyMutation.isPending || !replyText.trim()}
                                className="gap-1.5"
                              >
                                <Send className="h-3.5 w-3.5" />
                                {replyMutation.isPending ? 'Mengirim...' : 'Kirim Balasan'}
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs h-8 gap-1.5"
                              onClick={() => handleStartReply(item)}
                            >
                              <CornerDownRight className="h-3.5 w-3.5" />
                              {item.doctorReply ? 'Edit Balasan' : 'Balas Ulasan'}
                            </Button>
                          </div>
                        )}
                      </div>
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
