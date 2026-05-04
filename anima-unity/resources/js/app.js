import './bootstrap';
import NProgress from 'nprogress';
import Alpine from 'alpinejs';
import intersect from '@alpinejs/intersect';
import 'nprogress/nprogress.css';

NProgress.configure({ 
    showSpinner: false,
    trickleSpeed: 100
});

// Start saat navigasi
/*document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link && !link.hasAttribute('target')) {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
            NProgress.start();
        }
    }
});*/

// Start saat form submit
/*document.addEventListener('submit', function() {
    NProgress.start();
});*/

// Done lebih cepat - saat DOM ready, bukan tunggu semua asset
document.addEventListener('DOMContentLoaded', function() {
    NProgress.done();
});

// Backup: done saat window load
window.addEventListener('load', function() {
    NProgress.done(true); // Force complete
});

// Handle back/forward
window.addEventListener('pageshow', function() {
    NProgress.done(true);
});

Alpine.plugin(intersect);

window.Alpine = Alpine;

Alpine.start();
