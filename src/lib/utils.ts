/**
 * Utility functions untuk project Toyomarto
 */

/**
 * Format angka menjadi format mata uang Rupiah
 * @param amount - Jumlah yang akan diformat
 * @returns String dalam format Rupiah (contoh: Rp 150.000)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format tanggal ke format Indonesia
 * @param date - Objek Date atau string tanggal
 * @returns String tanggal dalam format Indonesia (contoh: 24 Desember 2025)
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateObj);
}

/**
 * Format waktu ke format Indonesia
 * @param date - Objek Date atau string tanggal
 * @returns String waktu dalam format WIB (contoh: 14:30 WIB)
 */
export function formatTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return (
    new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(dateObj) + ' WIB'
  );
}

/**
 * Gabungkan class names dengan kondisional
 * @param classes - Array atau object class names
 * @returns String gabungan class names
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Truncate text dengan ellipsis
 * @param text - Teks yang akan dipotong
 * @param maxLength - Panjang maksimal karakter
 * @returns Teks yang sudah dipotong dengan ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Generate slug dari string
 * @param text - Teks yang akan dijadikan slug
 * @returns Slug URL-friendly
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Delay execution (untuk loading states, dll)
 * @param ms - Waktu delay dalam milidetik
 * @returns Promise yang resolve setelah delay
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Check apakah sedang di sisi client
 * @returns Boolean true jika di browser
 */
export function isClient(): boolean {
  return typeof window !== 'undefined';
}

/**
 * Scroll ke elemen dengan ID tertentu
 * @param elementId - ID elemen target (tanpa #)
 * @param offset - Offset dari atas (untuk fixed navbar)
 */
export function scrollToElement(elementId: string, offset: number = 80): void {
  if (!isClient()) return;

  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
}

/**
 * Validasi email sederhana
 * @param email - String email yang akan divalidasi
 * @returns Boolean true jika email valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validasi nomor telepon Indonesia
 * @param phone - String nomor telepon
 * @returns Boolean true jika nomor valid
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,10}$/;
  return phoneRegex.test(phone.replace(/\s|-/g, ''));
}
