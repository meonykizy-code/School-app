(function () {
  const loader = document.getElementById('htmx-top-loader');
  let activeRequests = 0;

  function startLoader() {
    if (!loader) return;
    activeRequests += 1;
    loader.classList.remove('is-done');
    loader.classList.add('is-active');
  }

  function stopLoader() {
    if (!loader) return;
    activeRequests = Math.max(0, activeRequests - 1);
    if (activeRequests === 0) {
      loader.classList.remove('is-active');
      loader.classList.add('is-done');
      setTimeout(() => {
        if (activeRequests === 0) {
          loader.classList.remove('is-done');
        }
      }, 350);
    }
  }

  document.body.addEventListener('htmx:beforeRequest', startLoader);
  document.body.addEventListener('htmx:afterRequest', stopLoader);
  document.body.addEventListener('htmx:sendError', stopLoader);
  document.body.addEventListener('htmx:responseError', function () {
    stopLoader();
    window.showAppToast({
      title: 'Request Error',
      message: 'Something went wrong while communicating with the server.',
      type: 'danger',
    });
  });

  const TOAST_STYLES = {
    success: { icon: 'bi-check-circle-fill', color: 'text-success', border: 'border-success-subtle' },
    danger: { icon: 'bi-exclamation-octagon-fill', color: 'text-danger', border: 'border-danger-subtle' },
    error: { icon: 'bi-exclamation-octagon-fill', color: 'text-danger', border: 'border-danger-subtle' },
    warning: { icon: 'bi-exclamation-triangle-fill', color: 'text-warning', border: 'border-warning-subtle' },
    info: { icon: 'bi-info-circle-fill', color: 'text-primary', border: 'border-primary-subtle' },
  };

  window.showAppToast = function ({ title = 'Notification', message = '', type = 'info' }) {
    const container = document.getElementById('toast-container');
    if (!container || !window.bootstrap) return;

    const style = TOAST_STYLES[type] || TOAST_STYLES.info;
    const toastEl = document.createElement('div');
    toastEl.className = `toast align-items-center bg-white shadow-sm rounded-4 border ${style.border}`;
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');

    toastEl.innerHTML = `
      <div class="d-flex p-2">
        <div class="toast-body d-flex align-items-start gap-2">
          <i class="bi ${style.icon} ${style.color} fs-5 mt-1"></i>
          <div>
            <div class="fw-semibold text-dark small"></div>
            <div class="text-muted small"></div>
          </div>
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;

    toastEl.querySelector('.fw-semibold').textContent = title;
    toastEl.querySelector('.text-muted').textContent = message;

    container.appendChild(toastEl);
    const toast = new bootstrap.Toast(toastEl, { delay: 4500 });
    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
    toast.show();
  };

  // Listen for HX-Trigger: {"showToast": {"title": "...", "message": "...", "type": "success"}}
  document.body.addEventListener('showToast', function (evt) {
    if (evt.detail) {
      window.showAppToast(evt.detail);
    }
  });
})();
