const images = [
    'https://via.placeholder.com/1400x600/084c61/ffffff?text=Foto+Iniziale+Rappresentativa',
    'https://via.placeholder.com/1400x600/4b4f54/ffffff?text=Scatto+Sostenibile',
    'https://via.placeholder.com/1400x600/2e2f31/ffffff?text=Momenti+Live'
];
let idx = 0;
const heroImage = document.getElementById('heroImage');
setInterval(() => {
    idx = (idx + 1) % images.length;
    heroImage.style.opacity = '0.7';
    setTimeout(() => {
        heroImage.src = images[idx];
        heroImage.style.opacity = '1';
    }, 200);
}, 4500);
heroImage.style.transition = 'opacity 0.2s ease';

document.getElementById('supportBtn').onclick = () => {
    const block = document.getElementById('supportContent');
    const isOpen = block.style.display === 'block';
    block.style.display = isOpen ? 'none' : 'block';
    document.getElementById('supportBtn').style.animation = isOpen ? 'none' : 'glow 0.6s ease-in-out';
};

const accordionButtons = document.querySelectorAll('.acc-btn');
accordionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        const isOpen = target.style.maxHeight && target.style.maxHeight !== '0px';
        document.querySelectorAll('.acc-body').forEach(el => el.style.maxHeight = null);
        if (!isOpen) {
            target.style.maxHeight = target.scrollHeight + 'px';
            btn.style.animation = 'glow 0.6s ease-in-out';
        }
    });
});

document.getElementById('pdfInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    const preview = document.getElementById('pdfPreview');
    if (file && file.type === 'application/pdf') {
        preview.innerHTML = `<iframe src="${URL.createObjectURL(file)}" style="width:100%;height:360px;border:none;border-radius:0.6rem;"></iframe>`;
    } else {
        preview.textContent = 'Seleziona un PDF valido.';
    }
});

// Scroll animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -100px 0px' };
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.member-card, .acc-btn').forEach(el => observer.observe(el));

// Navbar active link highlight on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});
