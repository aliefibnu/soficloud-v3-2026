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

  /** Path file atau awalan folder yang dikecualikan (tidak bisa diklik popup). */
  disabledImages: [] as readonly string[],

  /** Path file atau awalan folder yang tetap aktif meski slot-nya false. */
  enabledOverrides: [] as readonly string[],
};

export function isImagePreviewEnabled(slot: ImagePreviewSlot, imagePath?: string): boolean {
  if (!IMAGE_PREVIEW_CONFIG.enabled || !imagePath) return false;
  if (IMAGE_PREVIEW_CONFIG.enabledOverrides.some((p) => imagePath.startsWith(p))) return true;
  if (IMAGE_PREVIEW_CONFIG.disabledImages.some((p) => imagePath.startsWith(p))) return false;
  return IMAGE_PREVIEW_CONFIG.slots[slot];
}
