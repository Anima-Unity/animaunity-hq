<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;

// Domain Imports
use App\Domain\Report\Models\Report;
use App\Domain\Report\Data\ReportData;
use App\Domain\Report\Actions\SubmitReportAction;
use App\Domain\Report\Actions\UpdateReportStatusAction;
use App\Domain\Report\Actions\DeleteReportAction;

// Request Imports
use App\Http\Requests\Admin\Report\UpdateReportRequest;
use App\Http\Requests\Public\Report\StoreReportRequest;

class ReportManagementController extends Controller
{
    /**
     * Dashboard Admin
     */
    public function index(): View
    {
        $reports = Report::latest()->paginate(10);
        
        return view('components.pages.admin.reports.index', [
            'reports' => $reports
        ]);
    }

    /**
     * Form Lapor (Public)
     */
    public function create(): View
    {
        return view('components.pages.public.reports.create');
    }

    /**
     * Submit Laporan (Public) - Menggunakan Action Logic Kompresi
     */
    public function store(
        StoreReportRequest $request, 
        SubmitReportAction $action
    ): RedirectResponse
    {
        // 1. Convert Request ke DTO (Logic Auth ada di dalam DTO)
        $data = ReportData::fromRequest($request);

        // 2. Eksekusi Action (Upload, Resize, Create DB)
        $newReport = $action->execute($data);

        return redirect()->route('report.success', ['report' => $newReport->id]);
    }

    /**
     * Detail Laporan (Admin)
     */
    public function show(Report $report): View
    {
        // Biasanya show hanya read-only, atau redirect ke edit
        return view('components.pages.admin.reports.edit', compact('report'));
    }

    /**
     * Form Edit Laporan (Admin)
     */
    public function edit(Report $report): View
    {
        return view('components.pages.public.reports.edit', [
            'report' => $report
        ]);
    }

    /**
     * Update Status & Notifikasi (Admin)
     */
    public function update(
        UpdateReportRequest $request, 
        Report $report, 
        UpdateReportStatusAction $action
    ): RedirectResponse
    {
        // 1. Convert Request ke DTO
        $data = ReportData::fromRequest($request);

        // 2. Eksekusi Action (Update Status & Kirim Notif)
        $action->execute($report, $data);

        return redirect()->route('admin.reports.index')
            ->with('success', 'Laporan ID ' . $report->id . ' berhasil diperbarui.');
    }

    /**
     * Hapus Laporan & Foto (Admin)
     */
    public function destroy(
        Report $report, 
        DeleteReportAction $action
    ): RedirectResponse
    {
        $action->execute($report);

        return redirect()->route('admin.reports.index')
            ->with('success', 'Laporan ID ' . $report->id . ' telah dihapus permanen.');
    }
}
