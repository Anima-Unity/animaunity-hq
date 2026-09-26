import React from 'react';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Syringe, Calendar } from 'lucide-react';

interface PublicMedicalRecord {
  type: string;
  recordDate: string;
  nextDueDate?: string;
}

async function getMedicalSummary(id: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';
  try {
    const res = await fetch(`${API_URL}/pets/${id}/medical-summary`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error('Failed to fetch medical summary');
    }

    const data = await res.json();
    return data.data as PublicMedicalRecord[];
  } catch (error) {
    console.error('Fetch error:', error);
    return null;
  }
}

export default async function PublicPetMedicalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const summary = await getMedicalSummary(id);

  if (!summary) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-indigo-600 text-white p-6 text-center">
            <div className="flex justify-center mb-3">
              <div className="bg-white/20 p-3 rounded-full">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">Verified Health Summary</CardTitle>
            <CardDescription className="text-indigo-100">
              Official public vaccination record verified by AnimaUnity
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-6 text-slate-600">
              <Syringe className="w-5 h-5" />
              <h3 className="font-semibold text-lg">Vaccination Records</h3>
            </div>

            {summary.length > 0 ? (
              <div className="space-y-4">
                {summary.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 transition-colors">
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-slate-800">{record.type}</span>
                      <div className="flex items-center gap-1 text-slate-500 text-sm">
                        <Calendar className="w-3 h-3" />
                        <span>Given: {record.recordDate}</span>
                      </div>
                    </div>
                    {record.nextDueDate && (
                      <div className="text-right">
                        <Badge variant="secondary" className="bg-indigo-50 text-indigo-600 border-indigo-100 font-medium">
                          Next: {record.nextDueDate}
                        </Badge>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-500 italic">No public vaccination records found for this pet.</p>
              </div>
            )}

            <div className="mt-8 p-4 bg-slate-100 rounded-lg text-center">
              <p className="text-xs text-slate-400">
                This is a public verification page. For full medical history, please contact the pet owner or authorized veterinarian.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
