export type ImagePreviewSlot = 'highlights' | 'details' | 'keyFeatures';

/**
 * Kontrol terpusat fitur popup (lightbox) gambar pada halaman Features & Solutions.
 * - Ubah `enabled` untuk menghidupkan/mematikan seluruh fitur.
 * - Atur `slots` untuk mengaktifkan/menonaktifkan per area tampilan.
 * - Tambahkan path file atau awalan folder ke `disabledImages` untuk mengecualikan gambar tertentu.
 */
export const IMAGE_PREVIEW_CONFIG = {
  enabled: true,

  slots: {
    highlights: true,
    details: true,
    keyFeatures: false,
  } satisfies Record<ImagePreviewSlot, boolean>,

  /**
   * Path file atau awalan folder yang dikecualikan (tidak bisa klik popup & zoom).
   * Diisi seluruh ikon, ilustrasi vektor, foto stok, dan gambar non-dashboard/non-layar aplikasi.
   */
  disabledImages: [
    // Ikon 3D & ilustrasi vektor
    'images/manufacturing/',
    'images/project-costing/',
    'images/accounting-process/detail-04-period-13.svg',
    'images/accounting-process/period-acc-13.png',

    // AR & AP (foto stok, bukan layar aplikasi)
    'images/ar-ap/carousel-ar-ap-2.png',
    'images/ar-ap/carousel-ar-ap-3.png',
    'images/ar-ap/due-over-ivo.png',
    'images/ar-ap/stt-of-acc.png',

    // Cash & Bank (ilustrasi vektor)
    'images/cash-bank/cash-flow-stt.png',

    // Fixed Assets (foto & ilustrasi)
    'images/fixed-assets/carousel-fa-3.jpg',
    'images/fixed-assets/fa-revaluation.png',
    'images/fixed-assets/fa-write-off.png',

    // Forex (foto stok)
    'images/forex/carousel-forgainloss-1.png',
    'images/forex/carousel-forgainloss-3.png',
    'images/forex/forgainloss-flexibelitas.png',

    // Inventory (foto, label cetak, & ilustrasi gudang)
    'images/inventory/barcode.png',
    'images/inventory/lot-number.png',
    'images/inventory/multi-rack.png',
    'images/inventory/note-metode.png',
    'images/inventory/prod-spec.png',
    'images/inventory/sales-return.jpg',
    'images/inventory/serial-number.jpg',
    'images/inventory/sistem-persediaan-2.png',
    'images/inventory/stock-opname.png',

    // Procurement (foto & ilustrasi)
    'images/procurement/map-produk.png',
    'images/procurement/rfq.png',

    // Recurring Journal (foto stok)
    'images/recurring-journal/carousel-recjour-2.png',
    'images/recurring-journal/carousel-recjour-3.png',

    // Sales (foto peta & keyboard)
    'images/sales/delivery-planning.jpg',
    'images/sales/so.jpg',

    // Solutions (label cetak barcode)
    'images/solutions/manufacture3.png',
  ] as readonly string[],

  /** Path file atau awalan folder yang tetap aktif meski slot-nya false. */
  enabledOverrides: [] as readonly string[],
};

export function isImagePreviewEnabled(slot: ImagePreviewSlot, imagePath?: string): boolean {
  if (!IMAGE_PREVIEW_CONFIG.enabled || !imagePath) return false;
  if (IMAGE_PREVIEW_CONFIG.enabledOverrides.some((p) => imagePath.startsWith(p))) return true;
  if (IMAGE_PREVIEW_CONFIG.disabledImages.some((p) => imagePath.startsWith(p))) return false;
  return IMAGE_PREVIEW_CONFIG.slots[slot];
}
