(function () {
  'use strict';

  const RATIO_W = 16;
  const RATIO_H = 7;
  const OUTPUT_W = 1600;
  const OUTPUT_H = 700;
  const MAX_INPUT_BYTES = 5 * 1024 * 1024;
  const stateByInput = new WeakMap();

  let modal = null;
  let viewport = null;
  let image = null;
  let zoomInput = null;
  let activeInput = null;
  let activeState = null;
  let pointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;

  function ensureModal() {
    if (modal) return;

    modal = document.createElement('div');
    modal.className = 'rv-crop-modal';
    modal.hidden = true;
    modal.innerHTML = `
      <div class="rv-crop-backdrop" data-crop-cancel></div>
      <section class="rv-crop-dialog" role="dialog" aria-modal="true" aria-labelledby="rvCropTitle">
        <div class="rv-crop-head">
          <div>
            <div class="rv-crop-kicker">🏆 Winner photo</div>
            <h2 id="rvCropTitle">Crop photo to fit the showcase</h2>
            <p>Drag the image to reposition it. Use the slider to zoom.</p>
          </div>
          <button type="button" class="rv-crop-close" data-crop-cancel aria-label="Close cropper">×</button>
        </div>

        <div class="rv-crop-stage-wrap">
          <div class="rv-crop-stage" style="--rv-crop-ratio:${RATIO_W}/${RATIO_H}">
            <img class="rv-crop-image" alt="Photo being cropped" draggable="false">
            <div class="rv-crop-grid" aria-hidden="true"></div>
          </div>
        </div>

        <div class="rv-crop-controls">
          <label for="rvCropZoom">Zoom</label>
          <span>−</span>
          <input id="rvCropZoom" type="range" min="1" max="3" step="0.01" value="1">
          <span>+</span>
        </div>

        <div class="rv-crop-hint">The visible area is exactly what will be saved for the Luisaliksik winner banner.</div>

        <div class="rv-crop-actions">
          <button type="button" class="rv-crop-btn rv-crop-btn-secondary" data-crop-cancel>Cancel</button>
          <button type="button" class="rv-crop-btn rv-crop-btn-primary" data-crop-confirm>✓ Use this crop</button>
        </div>
      </section>`;

    document.body.appendChild(modal);
    viewport = modal.querySelector('.rv-crop-stage');
    image = modal.querySelector('.rv-crop-image');
    zoomInput = modal.querySelector('#rvCropZoom');

    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-crop-cancel]')) closeCropper(true);
      if (event.target.closest('[data-crop-confirm]')) confirmCrop();
    });

    zoomInput.addEventListener('input', () => {
      if (!activeState) return;
      activeState.zoom = Number(zoomInput.value) || 1;
      clampOffset();
      renderTransform();
    });

    viewport.addEventListener('pointerdown', startDrag);
    viewport.addEventListener('pointermove', moveDrag);
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    document.addEventListener('keydown', (event) => {
      if (!modal || modal.hidden) return;
      if (event.key === 'Escape') closeCropper(true);
    });
  }

  function toast(message, type) {
    if (window.RVUX && typeof window.RVUX.toast === 'function') {
      window.RVUX.toast(message, type || 'info', 4500);
      return;
    }
    window.alert(message);
  }

  function openCropper(input, file, reuseOriginal) {
    ensureModal();

    if (!file || !/^image\/(jpeg|png|webp)$/i.test(file.type)) {
      toast('Choose a JPG, PNG, or WebP image.', 'error');
      input.value = '';
      return;
    }
    if (file.size > MAX_INPUT_BYTES) {
      toast('Winner photos must be 5 MB or smaller.', 'error');
      input.value = '';
      return;
    }

    const previous = stateByInput.get(input);
    const originalFile = reuseOriginal && previous?.originalFile ? previous.originalFile : file;
    const previousUrl = previous?.objectUrl;
    if (previousUrl) URL.revokeObjectURL(previousUrl);

    const objectUrl = URL.createObjectURL(originalFile);
    const current = {
      input,
      originalFile,
      objectUrl,
      croppedFile: previous?.croppedFile || null,
      croppedUrl: previous?.croppedUrl || null,
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
      baseScale: 1,
      naturalWidth: 0,
      naturalHeight: 0,
      ready: false,
    };
    stateByInput.set(input, current);
    activeInput = input;
    activeState = current;

    image.onload = () => {
      if (activeState !== current) return;
      current.naturalWidth = image.naturalWidth;
      current.naturalHeight = image.naturalHeight;
      current.zoom = 1;
      current.offsetX = 0;
      current.offsetY = 0;
      zoomInput.value = '1';
      current.ready = true;
      requestAnimationFrame(() => {
        calculateBaseScale();
        clampOffset();
        renderTransform();
      });
    };
    image.src = objectUrl;

    modal.hidden = false;
    document.documentElement.classList.add('rv-crop-open');
    document.body.classList.add('rv-crop-open');
  }

  function closeCropper(cancelled) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.documentElement.classList.remove('rv-crop-open');
    document.body.classList.remove('rv-crop-open');

    if (cancelled && activeInput) {
      const current = stateByInput.get(activeInput);
      if (!current?.croppedFile) activeInput.value = '';
    }

    pointerId = null;
    activeInput = null;
    activeState = null;
    image.removeAttribute('src');
  }

  function calculateBaseScale() {
    if (!activeState?.ready) return;
    const rect = viewport.getBoundingClientRect();
    const scaleX = rect.width / activeState.naturalWidth;
    const scaleY = rect.height / activeState.naturalHeight;
    activeState.baseScale = Math.max(scaleX, scaleY);
  }

  function renderedSize() {
    if (!activeState) return { width: 0, height: 0 };
    const scale = activeState.baseScale * activeState.zoom;
    return {
      width: activeState.naturalWidth * scale,
      height: activeState.naturalHeight * scale,
    };
  }

  function clampOffset() {
    if (!activeState?.ready) return;
    const rect = viewport.getBoundingClientRect();
    const size = renderedSize();
    const maxX = Math.max(0, (size.width - rect.width) / 2);
    const maxY = Math.max(0, (size.height - rect.height) / 2);
    activeState.offsetX = Math.max(-maxX, Math.min(maxX, activeState.offsetX));
    activeState.offsetY = Math.max(-maxY, Math.min(maxY, activeState.offsetY));
  }

  function renderTransform() {
    if (!activeState?.ready) return;
    const scale = activeState.baseScale * activeState.zoom;
    image.style.width = `${activeState.naturalWidth * scale}px`;
    image.style.height = `${activeState.naturalHeight * scale}px`;
    image.style.transform = `translate(calc(-50% + ${activeState.offsetX}px), calc(-50% + ${activeState.offsetY}px))`;
  }

  function startDrag(event) {
    if (!activeState?.ready || event.button !== 0) return;
    pointerId = event.pointerId;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragOriginX = activeState.offsetX;
    dragOriginY = activeState.offsetY;
    viewport.setPointerCapture?.(pointerId);
    viewport.classList.add('is-dragging');
    event.preventDefault();
  }

  function moveDrag(event) {
    if (!activeState?.ready || pointerId !== event.pointerId) return;
    activeState.offsetX = dragOriginX + (event.clientX - dragStartX);
    activeState.offsetY = dragOriginY + (event.clientY - dragStartY);
    clampOffset();
    renderTransform();
  }

  function endDrag(event) {
    if (pointerId !== event.pointerId) return;
    viewport.releasePointerCapture?.(pointerId);
    pointerId = null;
    viewport.classList.remove('is-dragging');
  }

  function cropToBlob() {
    return new Promise((resolve, reject) => {
      if (!activeState?.ready) {
        reject(new Error('The photo is not ready yet.'));
        return;
      }

      const rect = viewport.getBoundingClientRect();
      const scale = activeState.baseScale * activeState.zoom;
      const renderedW = activeState.naturalWidth * scale;
      const renderedH = activeState.naturalHeight * scale;

      const imageLeft = rect.width / 2 - renderedW / 2 + activeState.offsetX;
      const imageTop = rect.height / 2 - renderedH / 2 + activeState.offsetY;

      let sourceX = (0 - imageLeft) / scale;
      let sourceY = (0 - imageTop) / scale;
      let sourceW = rect.width / scale;
      let sourceH = rect.height / scale;

      sourceX = Math.max(0, Math.min(activeState.naturalWidth - sourceW, sourceX));
      sourceY = Math.max(0, Math.min(activeState.naturalHeight - sourceH, sourceY));

      const canvas = document.createElement('canvas');
      canvas.width = OUTPUT_W;
      canvas.height = OUTPUT_H;
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, OUTPUT_W, OUTPUT_H);
      ctx.drawImage(image, sourceX, sourceY, sourceW, sourceH, 0, 0, OUTPUT_W, OUTPUT_H);

      canvas.toBlob((blob) => {
        if (!blob) reject(new Error('Could not create the cropped image.'));
        else resolve(blob);
      }, 'image/jpeg', 0.9);
    });
  }

  async function confirmCrop() {
    if (!activeInput || !activeState) return;
    const confirmButton = modal.querySelector('[data-crop-confirm]');
    confirmButton.disabled = true;
    confirmButton.textContent = 'Cropping…';

    try {
      const blob = await cropToBlob();
      const base = (activeState.originalFile.name || 'winner-photo').replace(/\.[^.]+$/, '').replace(/[^a-z0-9_-]+/gi, '-');
      const croppedFile = new File([blob], `${base}-cropped.jpg`, { type: 'image/jpeg', lastModified: Date.now() });

      if (activeState.croppedUrl) URL.revokeObjectURL(activeState.croppedUrl);
      activeState.croppedFile = croppedFile;
      activeState.croppedUrl = URL.createObjectURL(blob);
      stateByInput.set(activeInput, activeState);
      showPreview(activeInput, activeState);
      toast('Winner photo cropped and ready to upload.', 'success');
      closeCropper(false);
    } catch (error) {
      toast(error.message || 'Could not crop the photo.', 'error');
    } finally {
      confirmButton.disabled = false;
      confirmButton.textContent = '✓ Use this crop';
    }
  }

  function showPreview(input, state) {
    const field = input.closest('.rv-award-photo-field');
    if (!field || !state?.croppedUrl) return;
    let preview = field.querySelector('.rv-crop-preview');
    if (!preview) {
      preview = document.createElement('div');
      preview.className = 'rv-crop-preview';
      field.appendChild(preview);
    }
    preview.innerHTML = `
      <div class="rv-crop-preview-image"><img alt="Cropped winner photo preview"></div>
      <div class="rv-crop-preview-meta">
        <strong>✓ Crop ready</strong>
        <span>1600 × 700 landscape</span>
        <button type="button" class="rv-crop-adjust">Adjust crop</button>
      </div>`;
    preview.querySelector('img').src = state.croppedUrl;
  }

  document.addEventListener('change', (event) => {
    const input = event.target.closest('input[type="file"][name="winner_photo"]');
    if (!input) return;
    const file = input.files?.[0];
    if (!file) return;
    openCropper(input, file, false);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.rv-crop-adjust');
    if (!button) return;
    const field = button.closest('.rv-award-photo-field');
    const input = field?.querySelector('input[type="file"][name="winner_photo"]');
    const state = input ? stateByInput.get(input) : null;
    if (input && state?.originalFile) openCropper(input, state.originalFile, true);
  });

  window.addEventListener('resize', () => {
    if (!modal || modal.hidden || !activeState?.ready) return;
    calculateBaseScale();
    clampOffset();
    renderTransform();
  });

  window.RVAwardCropper = {
    getCroppedFile(input) {
      return input ? (stateByInput.get(input)?.croppedFile || null) : null;
    },
    clear(input) {
      const state = input ? stateByInput.get(input) : null;
      if (state?.objectUrl) URL.revokeObjectURL(state.objectUrl);
      if (state?.croppedUrl) URL.revokeObjectURL(state.croppedUrl);
      if (input) stateByInput.delete(input);
    }
  };
})();
