<?php use function Laravel\Folio\name; name('design-system.show'); ?>

<x-layouts.design-system 
    :title="Str::title(str_replace('-', ' ', $page))"
    :current-category="$category" 
    :current-page="$page"
>
    <div class="mb-6">
        <nav class="text-sm font-medium text-gray-500 mb-1 capitalize">
            {{ $category }} / {{ str_replace('-', ' ', $page) }}
        </nav>
        <h1 class="text-2xl font-bold text-gray-900 capitalize">
            {{ str_replace('-', ' ', $page) }}
        </h1>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[500px]">
        <div class="border-b border-gray-100 bg-gray-50 px-4 py-2 flex items-center justify-between">
            <span class="text-xs text-gray-400 font-mono">Preview</span>
        </div>
        
        <div class="p-8 flex justify-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
            <div class="w-full max-w-4xl">
                @if(view()->exists("design-system.{$category}.{$page}"))
                    @include("design-system.{$category}.{$page}")
                @else
                    <div class="p-4 bg-red-50 text-red-600 rounded-lg border border-red-200">
                        Error: File view <code>resources/views/design-system/{{$category}}/{{$page}}.blade.php</code> tidak ditemukan.
                    </div>
                @endif
            </div>
        </div>
    </div>
</x-layouts.design-system>