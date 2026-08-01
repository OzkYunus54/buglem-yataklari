const contactForm = document.querySelector('.contact form');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        alert(`Teşekkürler ${name}! Mesajınız bize ulaştı. En kısa sürede ${email} adresiniz üzerinden dönüş yapacağız.`);

        contactForm.reset();
    });
}