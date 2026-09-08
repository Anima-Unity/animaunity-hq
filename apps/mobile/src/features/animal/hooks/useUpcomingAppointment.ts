import { useState, useEffect, useCallback } from 'react';
import { vetApi } from '@/features/vet/services/vetApi';

export function useUpcomingAppointment(petId?: string) {
  const [upcomingText, setUpcomingText] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchUpcoming = useCallback(async () => {
    if (!petId) return;
    try {
      setLoading(true);
      const appointments = await vetApi.getMyAppointments();
      
      const validAppointments = appointments.filter(
        (apt) =>
          apt.petId === petId &&
          (apt.status === 'PENDING' || apt.status === 'CONFIRMED') &&
          new Date(apt.appointmentDate).getTime() >= new Date().getTime()
      );

      if (validAppointments.length > 0) {
        validAppointments.sort(
          (a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime()
        );

        const nearest = validAppointments[0];
        const dateObj = new Date(nearest.appointmentDate);
        const formattedDate = dateObj.toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
        });

        const doctorName = nearest.doctorName || 'Dokter Hewan';
        setUpcomingText(`${doctorName} • ${formattedDate}`);
      } else {
        setUpcomingText(null);
      }
    } catch {
      setUpcomingText(null);
    } finally {
      setLoading(false);
    }
  }, [petId]);

  useEffect(() => {
    fetchUpcoming();
  }, [fetchUpcoming]);

  return { upcomingText, loading, refetch: fetchUpcoming };
}
