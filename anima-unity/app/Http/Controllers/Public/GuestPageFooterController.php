<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\View\View;

class GuestPageFooterController extends Controller
{
    /**
     * Halaman tautan Blog sudah ada di ArticleController::index,
     * jadi kita hanya membuat rute dan view untuk sisanya.
     */

    public function faq(): View
    {
        return view('components.pages.guest.static.faq');
    }

    public function privacyPolicy(): View
    {
        return view('components.pages.guest.static.privacy-policy');
    }

    public function termsOfService(): View
    {
        return view('components.pages.guest.static.terms-of-service');
    }
}
