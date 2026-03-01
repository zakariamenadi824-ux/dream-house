
lucide.createIcons();


document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            

            btn.innerHTML = '<span class="flex items-center justify-center"><svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Processing...</span>';
            btn.disabled = true;
            

            setTimeout(() => {
                btn.innerHTML = '✓ Request Sent Successfully';
                btn.classList.replace('bg-gray-900', 'bg-green-600');
                btn.classList.replace('hover:bg-gray-800', 'hover:bg-green-700');
                
                bookingForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.replace('bg-green-600', 'bg-gray-900');
                    btn.classList.replace('hover:bg-green-700', 'hover:bg-gray-800');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }


    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.classList.add('shadow-sm');
            header.classList.replace('py-4', 'py-0'); // Compact slightly if it had padding
        } else {
            header.classList.remove('shadow-sm');
        }
    });
});
