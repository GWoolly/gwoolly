document.addEventListener('DOMContentLoaded', function () {
    var videoPreviews = document.querySelectorAll('.video-preview');

    function resetPreview(preview) {
        var overlay = preview.querySelector('.video-preview-overlay');
        var video = preview.querySelector('video');
        var iframes = preview.querySelectorAll('iframe');

        preview.classList.remove('is-playing');

        if (overlay) {
            overlay.style.display = '';
        }

        if (video) {
            video.pause();
            video.currentTime = 0;
            video.style.display = 'none';
        }

        iframes.forEach(function (iframe) {
            var originalSrc = iframe.dataset.originalSrc;

            iframe.style.display = 'none';
            if (originalSrc) {
                iframe.src = originalSrc;
            }
        });
    }

    videoPreviews.forEach(function (preview) {
        // Click to play video
        preview.addEventListener('click', function () {
            var overlay = this.querySelector('.video-preview-overlay');
            var video = this.querySelector('video');
            var iframe = this.querySelector('iframe');

            if (overlay) {
                overlay.style.display = 'none';
            }
            this.classList.add('is-playing');

            if (video) {
                video.style.display = 'block';
                video.play();
            } else if (iframe) {
                iframe.style.display = 'block';

                if (!iframe.dataset.originalSrc) {
                    iframe.dataset.originalSrc = iframe.src;
                }

                var src = iframe.dataset.originalSrc;
                if (!src.includes('autoplay=1')) {
                    iframe.src = src + (src.includes('?') ? '&' : '?') + 'autoplay=1';
                } else {
                    iframe.src = src;
                }
            }
        });

        // Modal close event to reset video
        var modal = preview.closest('.portfolio-modal');
        if (modal) {
            modal.addEventListener('hidden.bs.modal', function () {
                resetPreview(preview);
            });
        }
    });

    document.addEventListener('click', function (event) {
        var closeButton = event.target.closest('.close-modal');
        if (!closeButton) return;

        var modal = closeButton.closest('.portfolio-modal');
        if (!modal) return;

        modal.querySelectorAll('.video-preview').forEach(resetPreview);
    });

    document.addEventListener('keyup', function (event) {
        if (event.key !== 'Escape' && event.keyCode !== 27) return;

        document.querySelectorAll('.portfolio-modal.modal.in, .portfolio-modal.modal.fade.in')
            .forEach(function (modal) {
                modal.querySelectorAll('.video-preview').forEach(resetPreview);
            });
    });
});