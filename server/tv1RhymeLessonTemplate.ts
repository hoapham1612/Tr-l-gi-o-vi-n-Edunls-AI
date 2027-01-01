/**
 * EDUNLS AI - Tiếng Việt Lớp 1 Helper (Pure Utilities)
 * Cung cấp hàm nhận diện dạng bài và loại bỏ nội dung HSKT.
 */

export function isTv1RhymeLesson(
  grade: number | string,
  subject: string,
  topic: string,
  volume?: string,
  week?: number
): boolean {
  if (Number(grade) !== 1) return false;
  if (!subject || !subject.includes('Tiếng Việt')) return false;
  if (volume === 'tap_2' || (week && week > 18)) return false;

  const t = (topic || '').toLowerCase();
  if (
    t.includes('ôn tập') ||
    t.includes('kể chuyện') ||
    t.includes('chính tả') ||
    t.includes('đánh giá') ||
    t.includes('chào em') ||
    t.includes('làm quen')
  ) {
    return false;
  }
  return true;
}

export function purgeHsktText(text: string): string {
  if (!text || typeof text !== 'string') return '';
  return text
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim();
      if (/^[\*\-\+]?\s*HSKT\b/i.test(trimmed)) return false;
      if (/^[\*\-\+]?\s*Học sinh khuyết tật\b/i.test(trimmed)) return false;
      if (/\bHSKT\b/i.test(trimmed) && trimmed.length < 60) return false;
      return true;
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}
