/* =========================================================
   KKN DESA MARGAWANGI — GALLERY.JS
   Menangani logika khusus halaman Galeri: filter kategori
   (masonry), dan lightbox saat foto diklik.

   File ini aman dimuat di semua halaman karena setiap fungsi
   memeriksa dulu apakah elemen targetnya ada di halaman
   (guard clause), sehingga tidak menimbulkan error di halaman
   selain galeri.html.

   Diimplementasikan penuh pada tahap "Galeri".
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const galleryGrid = document.querySelector('.gallery-grid');
  if (!galleryGrid) return; // bukan halaman galeri, hentikan di sini

  initGalleryFilter();
  initLightbox();
});

/**
 * initGalleryFilter
 * Akan menangani: klik tombol filter kategori -> menampilkan/
 * menyembunyikan item galeri sesuai kategori dengan animasi.
 */
function initGalleryFilter() {
  // TODO: diimplementasikan pada tahap Galeri
}

/**
 * initLightbox
 * Akan menangani: klik foto -> membuka lightbox fullscreen
 * dengan animasi zoom, navigasi next/prev, dan tombol tutup.
 */
function initLightbox() {
  // TODO: diimplementasikan pada tahap Galeri
}
