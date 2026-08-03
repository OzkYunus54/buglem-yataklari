document.addEventListener('DOMContentLoaded', () => {

    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalFeatures = document.getElementById('modalFeatures');
    const closeBtn = document.querySelector('.close-btn');

    const detailButtons = document.querySelectorAll('.btn-detail');

    detailButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();

            const title = button.getAttribute('data-title') || 'Ürün Detayı';
            const desc = button.getAttribute('data-description') || 'Açıklama bulunamadı.';
            const features = button.getAttribute('data-features') || 'Sertlik: Ortopedik | Garanti: 10 Yıl';

            if (modalTitle) modalTitle.textContent = title;
            if (modalDesc) modalDesc.textContent = desc;
            if (modalFeatures) modalFeatures.textContent = features;

            if (modal) modal.style.display = 'flex';
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            alert(`Teşekkürler Sayın ${name}!\nMesajınız tarafımıza ulaştı. En kısa sürede ${email} adresiniz üzerinden dönüş yapılacaktır.`);

            contactForm.reset();
        });
    }

});