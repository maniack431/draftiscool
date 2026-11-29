document.addEventListener('DOMContentLoaded', () => {
    // Create lightbox DOM elements
    let overlay = document.querySelector('.lightbox-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'lightbox-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Image preview');
        overlay.innerHTML = `
            <button class="lightbox-close" type="button" aria-label="Close preview">&times;</button>
            <div class="lightbox-content">
                <img class="lightbox-img" src="" alt="" />
                <div class="lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    const lightboxImg = overlay.querySelector('.lightbox-img');
    const lightboxCaption = overlay.querySelector('.lightbox-caption');

    function openLightbox(src, alt = '') {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        if (alt && alt.trim() !== '') {
            lightboxCaption.textContent = alt;
            lightboxCaption.style.display = 'block';
        } else {
            lightboxCaption.textContent = '';
            lightboxCaption.style.display = 'none';
        }
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
        setTimeout(() => {
            if (!overlay.classList.contains('is-open')) {
                lightboxImg.src = '';
            }
        }, 220);
    }

    // Intercept clicks on image links or project detail images
    document.addEventListener('click', (e) => {
        const anchor = e.target.closest('a');
        if (anchor) {
            const href = anchor.getAttribute('href') || '';
            const isImageLink = /\.(jpe?g|png|gif|webp|svg)($|\?)/i.test(href);
            if (isImageLink) {
                e.preventDefault();
                const childImg = anchor.querySelector('img');
                const alt = childImg ? (childImg.getAttribute('alt') || '') : '';
                openLightbox(href, alt);
                return;
            }
        }

        // Allow clicking standalone images inside content (excluding small icons or cards)
        if (e.target.tagName === 'IMG' && !e.target.closest('a') && !e.target.closest('.lightbox-overlay') && !e.target.closest('.project-card')) {
            if (e.target.getAttribute('width') === '20') return;
            const src = e.target.getAttribute('src');
            if (src) {
                const alt = e.target.getAttribute('alt') || '';
                openLightbox(src, alt);
            }
        }
    });

    // Close on overlay or close button click
    overlay.addEventListener('click', (e) => {
        closeLightbox();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
            closeLightbox();
        }
    });
});
