import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

// Konfigurasi global NProgress
NProgress.configure({ 
    showSpinner: true,
    easing: 'ease',
    speed: 500,
    trickleSpeed: 200,
    minimum: 0.08
});

// Auto start untuk navigasi link
document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (link && !link.hasAttribute('target') && link.href) {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
            NProgress.start();
        }
    }
});

// Auto start untuk form submit
document.addEventListener('submit', function(e) {
    if (e.target.tagName === 'FORM') {
        NProgress.start();
    }
});

// Stop progress saat halaman load
window.addEventListener('load', function() {
    NProgress.done();
});

// Handle page show (untuk back/forward browser)
window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        NProgress.done();
    }
});

// Stop progress jika ada error
window.addEventListener('error', function() {
    NProgress.done();
});

// Intercept fetch API
const originalFetch = window.fetch;
window.fetch = function(...args) {
    NProgress.start();
    return originalFetch.apply(this, args)
        .then(response => {
            NProgress.done();
            return response;
        })
        .catch(error => {
            NProgress.done();
            throw error;
        });
};

// Intercept Axios (jika ada)
if (typeof window.axios !== 'undefined') {
    window.axios.interceptors.request.use(config => {
        NProgress.start();
        return config;
    });
    
    window.axios.interceptors.response.use(
        response => {
            NProgress.done();
            return response;
        },
        error => {
            NProgress.done();
            return Promise.reject(error);
        }
    );
}

// Export untuk digunakan manual jika diperlukan
export default NProgress;

