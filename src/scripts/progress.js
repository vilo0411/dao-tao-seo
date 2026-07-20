/* ============================================================
   Theo dõi tiến độ học — lưu trong localStorage của trình duyệt.
   "Tiến độ được lưu tự động trong trình duyệt của bạn."
   ============================================================ */

const STORAGE_KEY = 'dao-tao-seo:completed';

export function getCompleted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function isCompleted(slug) {
  return getCompleted().has(slug);
}

export function setCompleted(slug, done) {
  const set = getCompleted();
  if (done) set.add(slug);
  else set.delete(slug);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    /* bỏ qua nếu trình duyệt chặn localStorage */
  }
  document.dispatchEvent(
    new CustomEvent('progress:changed', { detail: { slug, done } })
  );
  return set;
}

export function toggleCompleted(slug) {
  return setCompleted(slug, !isCompleted(slug));
}

/* Đồng bộ giao diện dựa trên trạng thái đã lưu. Gọi khi trang tải xong. */
export function syncUI() {
  const completed = getCompleted();

  // Đánh dấu các mục sidebar
  document.querySelectorAll('[data-module-slug]').forEach((el) => {
    const slug = el.getAttribute('data-module-slug');
    el.classList.toggle('is-done', completed.has(slug));
  });

  // Cập nhật thanh tiến độ tổng
  updateProgressBars(completed.size);

  // Cập nhật nút "đánh dấu đã học" trên trang module
  document.querySelectorAll('[data-complete-btn]').forEach((btn) => {
    const slug = btn.getAttribute('data-complete-btn');
    applyBtnState(btn, completed.has(slug));
  });
}

function updateProgressBars(count) {
  document.querySelectorAll('[data-progress-fill]').forEach((el) => {
    const total = Number(el.getAttribute('data-total')) || 1;
    const pct = Math.round((count / total) * 100);
    el.style.width = pct + '%';
  });
  document.querySelectorAll('[data-progress-count]').forEach((el) => {
    el.textContent = String(count);
  });
}

function applyBtnState(btn, done) {
  btn.classList.toggle('is-done', done);
  const label = btn.querySelector('[data-btn-label]');
  if (label) {
    label.textContent = done ? 'Đã hoàn thành' : 'Đánh dấu đã học';
  }
}

/* Khởi tạo trên mọi trang */
export function initProgress() {
  syncUI();

  // Gắn sự kiện cho nút "đánh dấu đã học"
  document.querySelectorAll('[data-complete-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-complete-btn');
      toggleCompleted(slug);
      syncUI();
    });
  });

  // Đồng bộ giữa nhiều tab
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) syncUI();
  });
}
