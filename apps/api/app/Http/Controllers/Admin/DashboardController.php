<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\View\View;
use App\Http\ViewModels\Admin\DashboardViewModel;

class DashboardController extends Controller
{
    public function index(): View
    {
        // 1. Inisialisasi ViewModel
        $viewModel = new DashboardViewModel();

        // 2. Ambil Data
        $data = $viewModel->stats();

        // 3. Kirim ke View
        // Kita kirim array $data, nanti di view aksesnya: $quick_stats['total_users']
        return view('components.pages.admin.dashboard.index', $data);
    }
}
