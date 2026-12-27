/* ============================================
   CONTACT FORM — Formspree submit
   ============================================ */

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const inputs = contactForm.querySelectorAll('.form-input');
        let valid = true;

        inputs.forEach((input) => {
            const ok =
                input.value.trim() !== '' &&
                (input.type !== 'email' ||
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));

            input.classList.toggle('invalid', !ok);
            if (!ok) valid = false;
        });

        if (!valid) {
            formStatus.textContent = 'Please fill all fields correctly.';
            formStatus.className = 'form-status error';
            return;
        }

        const btn = contactForm.querySelector('.contact-submit');
        const originalHTML = btn.innerHTML;

        btn.disabled = true;
        btn.innerHTML = '<span>Sending...</span>';
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        try {
            const res = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { Accept: 'application/json' }
            });

            if (res.ok) {
                formStatus.textContent = 'Message sent! I will reply soon.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            } else {
                const data = await res.json().catch(() => ({}));
                formStatus.textContent =
                    data.error || 'Something went wrong. Try again.';
                formStatus.className = 'form-status error';
            }
        } catch {
            formStatus.textContent = 'Network error. Check your connection.';
            formStatus.className = 'form-status error';
        } finally {
            btn.disabled = false;
            btn.innerHTML = originalHTML;
        }
    });
}