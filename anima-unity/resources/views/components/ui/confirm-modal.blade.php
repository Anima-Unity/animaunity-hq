<div 
    x-data="{ 
        show: false, 
        actionUrl: '', 
        actionMethod: 'POST',
        title: 'Anda yakin?', 
        content: 'Tindakan ini tidak dapat dibatalkan.',
        confirmText: 'Konfirmasi',
        confirmColor: 'indigo'
    }"
    x-on:open-confirm-modal.window="
        show = true;
        actionUrl = $event.detail.actionUrl;
        actionMethod = $event.detail.actionMethod || 'POST';
        title = $event.detail.title || 'Anda yakin?';
        content = $event.detail.content || 'Tindakan ini tidak dapat dibatalkan.';
        confirmText = $event.detail.confirmText || 'Konfirmasi';
        confirmColor = $event.detail.confirmColor || 'indigo';
    "
    x-on:keydown.escape.window="show = false"
    x-show="show"
    x-cloak
    class="fixed inset-0 z-50 flex items-center justify-center p-4"
>
    <div x-show="show" x-transition:enter="ease-out duration-300" x-transition:enter-start="opacity-0" x-transition:enter-end="opacity-100" x-transition:leave="ease-in duration-200" x-transition:leave-start="opacity-100" x-transition:leave-end="opacity-0" class="fixed inset-0 bg-black/50 backdrop-blur-sm"></div>

    <div 
        x-show="show" 
        x-transition:enter="ease-out duration-300" 
        x-transition:enter-start="opacity-0 scale-95" 
        x-transition:enter-end="opacity-100 scale-100" 
        x-transition:leave="ease-in duration-200" 
        x-transition:leave-start="opacity-100 scale-100" 
        x-transition:leave-end="opacity-0 scale-95"
        @click.away="show = false"
        class="relative w-full max-w-md bg-white rounded-2xl shadow-xl p-6"
    >
        <div class="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full"
             :class="{
                'bg-red-100': confirmColor === 'red',
                'bg-indigo-100': confirmColor === 'indigo'
             }">
            <svg class="h-6 w-6" :class="{
                    'text-red-600': confirmColor === 'red',
                    'text-indigo-600': confirmColor === 'indigo'
                 }" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
        </div>

        <div class="mt-3 text-center sm:mt-5">
            <h3 class="text-lg font-semibold leading-6 text-gray-900" x-text="title"></h3>
            <div class="mt-2">
                <p class="text-sm text-gray-500" x-text="content"></p>
            </div>
        </div>

        <form :action="actionUrl" method="POST" class="mt-5 sm:mt-6 grid grid-cols-2 gap-3">
            @csrf
            <input type="hidden" name="_method" :value="actionMethod">
            
            <button 
                type="button" 
                @click="show = false"
                class="inline-flex justify-center w-full rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors"
            >
                Batal
            </button>
            <button 
                type="submit"
                class="inline-flex justify-center w-full rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors"
                :class="{
                    'bg-red-600 hover:bg-red-500': confirmColor === 'red',
                    'bg-indigo-600 hover:bg-indigo-500': confirmColor === 'indigo'
                }"
                x-text="confirmText"
            >
            </button>
        </form>
    </div>
</div>
