<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Domain\Report\Models\Report;

class HomeController extends Controller
{
    /**
     * Tampilkan dashboard "Laporan Saya" untuk user.
     */
    public function index(Request $request)
    {
        $user = Auth::user();

        // 1. Data Statistik — 1 query saja, bukan 3
        $statusCounts = $user->reports()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $counts = [
            'total'      => $statusCounts->sum(),
            'processing' => $statusCounts->get('processing', 0),
            'completed'  => $statusCounts->get('completed', 0),
        ];

        // 2. Query Data dengan filter status
        $reports = $user->reports()
            ->when($request->status, function ($query) use ($request) {
                return $query->where('status', $request->status);
            })
            ->latest()
            ->paginate(5)
            ->withQueryString();

        // 3. Cek apakah ini request AJAX?
        if ($request->ajax()) {
            return view('components.pages.user.my-reports.partials.list', compact('reports'))->render();
        }

        // Akses biasa → halaman penuh
        return view('components.pages.user.home', compact('reports', 'counts'));
    }

    /**
     * Tampilkan detail satu laporan milik user.
     */
    public function show(Report $report)
    {
        if (Auth::id() !== $report->reported_by_user_id) {
            abort(403, 'Anda tidak diizinkan melihat laporan ini.');
        }

        return view('components.pages.user.my-reports.detail', ['report' => $report]);
    }
}
