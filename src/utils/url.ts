// Ghép đường dẫn với base URL của site (vd '/dao-tao-seo/') để link hoạt động
// đúng cả khi deploy dưới sub-path trên GitHub Pages lẫn khi chạy ở root.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/') {
  const clean = path.replace(/^\//, '');
  return clean ? `${BASE}/${clean}` : `${BASE}/`;
}
