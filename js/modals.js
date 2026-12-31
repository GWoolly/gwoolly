// --- Helper Function ---
function updateModalScrollProgress(modal, preferredSource) {
  if (!modal) return;

  const body = modal.querySelector('.modal-body');
  const progress = modal.querySelector('.modal-scroll-progress');
  const fill = modal.querySelector('.modal-scroll-progress-fill');
  const thumb = modal.querySelector('.modal-scroll-progress-thumb');
  if (!body || !progress || !fill || !thumb) return;

  let source = modal;
  if (preferredSource &&
      preferredSource.scrollHeight > preferredSource.clientHeight) {
    source = preferredSource;
  } else if (body.clientHeight > 0 &&
      body.scrollHeight > body.clientHeight) {
    source = body;
  }

  const scrollableDistance = source.scrollHeight - source.clientHeight;
  const percentage = scrollableDistance > 0
    ? Math.min(100, Math.max(0, (source.scrollTop / scrollableDistance) * 100))
    : 0;

  fill.style.height = `${percentage}%`;
  progress.setAttribute('aria-valuenow', Math.round(percentage).toString());
  thumb.setAttribute('aria-valuenow', Math.round(percentage).toString());
}

function getModalScrollSource(modal, preferredSource) {
  const body = modal.querySelector('.modal-body');
  let source = modal;
  if (preferredSource &&
      preferredSource.scrollHeight > preferredSource.clientHeight) {
    source = preferredSource;
  } else if (body && body.clientHeight > 0 &&
      body.scrollHeight > body.clientHeight) {
    source = body;
  }
  return source;
}

function setModalScrollPercentage(modal, source, percentage) {
  const scrollableDistance = source.scrollHeight - source.clientHeight;
  if (scrollableDistance <= 0) return;

  source.scrollTop = scrollableDistance * Math.min(100, Math.max(0, percentage)) / 100;
  updateModalScrollProgress(modal, source);
}

let modalScrollDrag = null;

document.addEventListener('pointerdown', event => {
  const rail = event.target.closest('.modal-scroll-progress');
  if (rail && event.button === 0 &&
      !event.target.closest('.modal-scroll-progress-thumb')) {
    const modal = rail.closest('.portfolio-modal');
    const source = getModalScrollSource(modal);
    if (!modal || source.scrollHeight <= source.clientHeight) return;

    const railRect = rail.getBoundingClientRect();
    const percentage = (event.clientY - railRect.top) / railRect.height * 100;
    setModalScrollPercentage(modal, source, percentage);
    event.preventDefault();
    return;
  }

  const thumb = event.target.closest('.modal-scroll-progress-thumb');
  if (!thumb || event.button !== 0) return;

  const modal = thumb.closest('.portfolio-modal');
  const source = getModalScrollSource(modal);
  if (!modal || source.scrollHeight <= source.clientHeight) return;

  const thumbRect = thumb.getBoundingClientRect();
  modalScrollDrag = {
    pointerId: event.pointerId,
    modal,
    source,
    thumb,
    offsetY: event.clientY - (thumbRect.top + thumbRect.height / 2)
  };
  thumb.setPointerCapture(event.pointerId);
  event.preventDefault();
});

document.addEventListener('pointermove', event => {
  if (!modalScrollDrag || modalScrollDrag.pointerId !== event.pointerId) return;

  const progress = modalScrollDrag.modal.querySelector('.modal-scroll-progress');
  const railRect = progress.getBoundingClientRect();
  if (railRect.height <= 0) return;

  const y = event.clientY - modalScrollDrag.offsetY - railRect.top;
  const percentage = y / railRect.height * 100;
  setModalScrollPercentage(modalScrollDrag.modal, modalScrollDrag.source, percentage);
});

document.addEventListener('pointerup', event => {
  if (!modalScrollDrag || modalScrollDrag.pointerId !== event.pointerId) return;
  modalScrollDrag.thumb.releasePointerCapture(event.pointerId);
  modalScrollDrag = null;
});

document.addEventListener('pointercancel', event => {
  if (modalScrollDrag && modalScrollDrag.pointerId === event.pointerId) {
    modalScrollDrag = null;
  }
});

document.addEventListener('keydown', event => {
  const thumb = event.target.closest('.modal-scroll-progress-thumb');
  if (!thumb) return;

  const modal = thumb.closest('.portfolio-modal');
  const source = getModalScrollSource(modal);
  const scrollableDistance = source.scrollHeight - source.clientHeight;
  if (scrollableDistance <= 0) return;

  const currentPercentage = source.scrollTop / scrollableDistance * 100;
  let percentage = currentPercentage;
  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') percentage -= 2;
  else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') percentage += 2;
  else if (event.key === 'PageUp') percentage -= 10;
  else if (event.key === 'PageDown') percentage += 10;
  else if (event.key === 'Home') percentage = 0;
  else if (event.key === 'End') percentage = 100;
  else return;

  setModalScrollPercentage(modal, source, percentage);
  event.preventDefault();
});

function updateOpenModalProgress() {
  document.querySelectorAll('.portfolio-modal.in, .portfolio-modal.fade.in').forEach(modal => {
    updateModalScrollProgress(modal);
  });
}

function updateModalCloseButtonPosition(modal) {
  const button = modal.querySelector('.modal-body button.btn-default[data-dismiss="modal"]');
  const column = modal.querySelector('.modal-body .col-xs-12');
  if (!button || !column) return;

  if (!window.matchMedia('(max-width: 767px), (orientation: portrait)').matches) {
    button.style.left = '';
    return;
  }

  const columnRect = column.getBoundingClientRect();
  const columnCenter = columnRect.left + columnRect.width / 2;
  button.style.left = `${window.innerWidth / 2 - columnCenter}px`;
}

function updateOpenModalCloseButtonPositions() {
  document.querySelectorAll('.portfolio-modal.in, .portfolio-modal.fade.in').forEach(modal => {
    updateModalCloseButtonPosition(modal);
  });
}

document.addEventListener('scroll', function(event) {
  const source = event.target;
  if (!(source instanceof Element)) return;

  const modal = source.closest('.portfolio-modal');
  if (modal) {
    updateModalScrollProgress(modal, source);
  }
}, true);

$(document).on('shown.bs.modal', '.portfolio-modal', function() {
  updateModalScrollProgress(this);
  updateModalCloseButtonPosition(this);
});

window.addEventListener('resize', updateOpenModalProgress);
window.addEventListener('resize', updateOpenModalCloseButtonPositions);

function isModalEscapeBlocked() {
  // Check for gallery modal
  const galleryElement = document.querySelector('.gallery-modal.active');
  const galleryActive = galleryElement !== null;
  
  // Check for game embeds
  const gameElement = document.querySelector('iframe.game-embed, canvas.game-embed');
  const gameActive = gameElement !== null;
  
  // More robust fullscreen detection with detailed logging
  const fullscreenElement = document.fullscreenElement || 
                           document.webkitFullscreenElement || 
                           document.mozFullScreenElement || 
                           document.msFullscreenElement;
  
  // Log what was detected as fullscreen
  if (fullscreenElement) {
    console.log('Fullscreen element detected:', fullscreenElement);
  }
  
  const fullscreenActive = fullscreenElement !== null;
  
  console.log('Escape check — gallery:', galleryActive, 'game:', gameActive, 'fullscreen:', fullscreenActive);
  
  // TEMPORARY: Allow escape to work regardless of fullscreen status for debugging
  // Remove the "fullscreenActive ||" below to enable proper fullscreen detection
  return gameActive;
}

// --- Global Escape Handler ---
$(document).on('keyup', function(e) {
  if (e.key !== "Escape" && e.which !== 27) return; // Escape key only
  
  console.log('Escape key pressed');
  
  // Handle different types of modals
  const $galleryModal = $('.gallery-modal.active');
  const $portfolioModal = $('.portfolio-modal.modal.fade.in, .portfolio-modal.fade.in');
  const $bootstrapModal = $('.modal.show, .modal.in').not('.portfolio-modal, .gallery-modal');
  
  // Debug what modals are found
  console.log('Gallery modals found:', $galleryModal.length);
  console.log('Portfolio modals found:', $portfolioModal.length);
  console.log('Bootstrap modals found:', $bootstrapModal.length);
  
  // Determine which modal to close (prioritize top-level modals)
  let modalToClose = null;
  let modalType = "";
  
  if ($galleryModal.length > 0) {
    modalToClose = $galleryModal;
    modalType = "gallery";
  } else if ($portfolioModal.length > 0) {
    modalToClose = $portfolioModal;
    modalType = "portfolio";
  } else if ($bootstrapModal.length > 0) {
    modalToClose = $bootstrapModal.last();
    modalType = "bootstrap";
  }
  
  if (!modalToClose) {
    console.log('No open modals found');
    return;
  }
  
  console.log('Modal found to close:', modalType, modalToClose);
  
  // Check if modal closing should be blocked
  if (isModalEscapeBlocked()) {
    console.log('Escape blocked (global)');
    e.stopPropagation();
    e.preventDefault();
    return;
  }
  
  console.log('Closing modal:', modalType);
  
  // Close based on modal type
  switch (modalType) {
    case "gallery":
      $galleryModal.removeClass('active');
      console.log('Gallery modal closed');
      break;
    case "portfolio":
      // Try using the modal's close button first
      const closeBtn = $portfolioModal.find('.close-modal, .close, [data-dismiss="modal"]');
      if (closeBtn.length > 0) {
        closeBtn.click();
        console.log('Triggered close button click');
      } else {
        // Manual close as fallback
        $portfolioModal.removeClass('in').addClass('out');
        setTimeout(function() {
          $portfolioModal.hide().removeClass('out');
        }, 300);
        console.log('Portfolio modal closed manually');
      }
      break;
    case "bootstrap":
      try {
        modalToClose.modal('hide');
        console.log('Bootstrap modal closed');
      } catch (err) {
        modalToClose.removeClass('show in').hide();
        console.log('Manual hide fallback due to error:', err);
      }
      break;
  }
  
  // Prevent default behavior to avoid double handling
  e.preventDefault();
  e.stopPropagation();
});


// Close modal when clicking elements with close-modal class
$(document).on('click', '.close-modal', function(e) {
  e.preventDefault();
  
  // Find the parent modal
  const $parentModal = $(this).closest('.modal, .gallery-modal, .portfolio-modal');
  
  if ($parentModal.length === 0) {
    console.log('No parent modal found for close button');
    return;
  }
  
  console.log('Closing modal via close-modal button:', $parentModal);
  
  // Close based on modal type
  if ($parentModal.hasClass('gallery-modal')) {
    $parentModal.removeClass('active');
    console.log('Gallery modal closed');
  } else if ($parentModal.hasClass('portfolio-modal')) {
    $parentModal.removeClass('in').addClass('out');
    setTimeout(function() {
      $parentModal.hide().removeClass('out');
    }, 300);
    console.log('Portfolio modal closed');
  } else {
    // Standard Bootstrap modal
    try {
      $parentModal.modal('hide');
      console.log('Bootstrap modal closed');
    } catch (err) {
      $parentModal.removeClass('show in').hide();
      console.log('Manual hide fallback due to error:', err);
    }
  }
});


// Close gallery modal when clicking on gallery-content (modal background)
$(document).on('click', '.gallery-content', function(e) {
  // Only close if clicking directly on gallery-content
  // (not on child elements within gallery-content)
  if (e.target === this) {
    // Find the parent gallery-modal and remove active class
    const $galleryModal = $(this).closest('.gallery-modal');
    $galleryModal.removeClass('active');
    console.log('Gallery modal closed by clicking on gallery-content background');
  }
});

// Also handle direct clicks on gallery-modal
$(document).on('click', '.gallery-modal', function(e) {
  // Only close if clicking directly on the modal background
  // (not on child elements within the modal)
  if (e.target === this) {
    $(this).removeClass('active');
    console.log('Gallery modal closed by clicking on gallery-modal background');
  }
});

// Close gallery modal when clicking on close button
$(document).on('click', '.gallery-modal .close-modal', function(e) {
  e.preventDefault();
  e.stopPropagation(); // Prevent event from bubbling to the modal background
  
  const $galleryModal = $(this).closest('.gallery-modal');
  if ($galleryModal.length > 0) {
    $galleryModal.removeClass('active');
    console.log('Gallery modal closed via close button');
  }
});