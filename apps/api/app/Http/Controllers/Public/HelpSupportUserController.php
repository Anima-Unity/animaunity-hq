<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\View\View;

class HelpSupportUserController extends Controller
{
    public function helpAndSupport(): View
    {
        return view('components.pages.guest.static.help&support');
    }
}
