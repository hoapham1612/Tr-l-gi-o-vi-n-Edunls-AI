/**
 * EDUNLS AI - Server-side Vietnamese Typography & Unicode NFC Normalizer
 */

export interface TypographyIssue {
  id: string;
  category: 'floating_accent' | 'double_accent' | 'punctuation_spacing' | 'nfd_encoding' | 'whitespace';
  original: string;
  suggested: string;
  context: string;
  location: string;
}

export const VOWEL_DIACRITIC_MAP: Record<string, string> = {
  // A
  'a´': 'á', 'aˊ': 'á', 'a`': 'à', 'aˋ': 'à', 'ả': 'ả', 'ã': 'ã', 'ạ': 'ạ', 'aˆ': 'â', 'a^': 'â',
  'A´': 'Á', 'Aˊ': 'Á', 'A`': 'À', 'Aˋ': 'À', 'Ả': 'Ả', 'Ã': 'Ã', 'Ạ': 'Ạ', 'Aˆ': 'Â', 'A^': 'Â',
  // Ă
  'ă´': 'ắ', 'ăˊ': 'ắ', 'ă`': 'ằ', 'ăˋ': 'ằ', 'ẳ': 'ẳ', 'ẵ': 'ẵ', 'ặ': 'ặ',
  'Ă´': 'Ắ', 'Ăˊ': 'Ắ', 'Ă`': 'Ằ', 'Ăˋ': 'Ằ', 'Ẳ': 'Ẳ', 'Ẵ': 'Ẵ', 'Ặ': 'Ặ',
  // Â
  'â´': 'ấ', 'âˊ': 'ấ', 'â`': 'ầ', 'âˋ': 'ầ', 'ẩ': 'ẩ', 'ẫ': 'ẫ', 'ậ': 'ậ',
  'Â´': 'Ấ', 'Âˊ': 'Ấ', 'Â`': 'Ầ', 'Âˋ': 'Ầ', 'Ẩ': 'Ẩ', 'Ẫ': 'Ẫ', 'Ậ': 'Ậ',
  // E
  'e´': 'é', 'eˊ': 'é', 'e`': 'è', 'eˋ': 'è', 'ẻ': 'ẻ', 'ẽ': 'ẽ', 'ẹ': 'ẹ', 'eˆ': 'ê', 'e^': 'ê',
  'E´': 'É', 'Eˊ': 'É', 'E`': 'È', 'Eˋ': 'È', 'Ẻ': 'Ẻ', 'Ẽ': 'Ẽ', 'Ẹ': 'Ẹ', 'Eˆ': 'Ê', 'E^': 'Ê',
  // Ê
  'ê´': 'ế', 'êˊ': 'ế', 'ê`': 'ề', 'êˋ': 'ề', 'ể': 'ể', 'ễ': 'ễ', 'ệ': 'ệ',
  'Ê´': 'Ế', 'Êˊ': 'Ế', 'Ê`': 'Ề', 'Êˋ': 'Ề', 'Ể': 'Ể', 'Ễ': 'Ễ', 'Ệ': 'Ệ',
  // I
  'i´': 'í', 'iˊ': 'í', 'i`': 'ì', 'iˋ': 'ì', 'ỉ': 'ỉ', 'ĩ': 'ĩ', 'ị': 'ị',
  'I´': 'Í', 'Iˊ': 'Í', 'I`': 'Ì', 'Iˋ': 'Ì', 'Ỉ': 'Ỉ', 'Ĩ': 'Ĩ', 'Ị': 'Ị',
  // O
  'o´': 'ó', 'oˊ': 'ó', 'o`': 'ò', 'oˋ': 'ò', 'ỏ': 'ỏ', 'õ': 'õ', 'ọ': 'ọ', 'oˆ': 'ô', 'o^': 'ô',
  'O´': 'Ó', 'Oˊ': 'Ó', 'O`': 'Ò', 'Oˋ': 'Ò', 'Ỏ': 'Ỏ', 'Õ': 'Õ', 'Ọ': 'Ọ', 'Oˆ': 'Ô', 'O^': 'Ô',
  // Ô
  'ô´': 'ố', 'ôˊ': 'ố', 'ô`': 'ồ', 'ôˋ': 'ồ', 'ổ': 'ổ', 'ỗ': 'ỗ', 'ộ': 'ộ',
  'Ô´': 'Ố', 'Ôˊ': 'Ố', 'Ô`': 'Ồ', 'Ôˋ': 'Ồ', 'Ổ': 'Ổ', 'Ỗ': 'Ỗ', 'Ộ': 'Ộ',
  // Ơ
  'ơ´': 'ớ', 'ơˊ': 'ớ', 'ơ`': 'ờ', 'ơˋ': 'ờ', 'ở': 'ở', 'ỡ': 'ỡ', 'ợ': 'ợ',
  'Ơ´': 'Ớ', 'Ơˊ': 'Ớ', 'Ơ`': 'Ờ', 'Ơˋ': 'Ờ', 'Ở': 'Ở', 'Ỡ': 'Ỡ', 'Ợ': 'Ợ',
  // U
  'u´': 'ú', 'uˊ': 'ú', 'u`': 'ù', 'uˋ': 'ù', 'ủ': 'ủ', 'ũ': 'ũ', 'ụ': 'ụ',
  'U´': 'Ú', 'Uˊ': 'Ú', 'U`': 'Ù', 'Uˋ': 'Ù', 'Ủ': 'Ủ', 'Ũ': 'Ũ', 'Ụ': 'Ụ',
  // Ư
  'ư´': 'ứ', 'ưˊ': 'ứ', 'ư`': 'ừ', 'ưˋ': 'ừ', 'ử': 'ử', 'ữ': 'ữ', 'ự': 'ự',
  'Ư´': 'Ứ', 'Ưˊ': 'Ứ', 'Ư`': 'Ừ', 'Ưˋ': 'Ừ', 'Ử': 'Ử', 'Ữ': 'Ữ', 'Ự': 'Ự',
  // Y
  'y´': 'ý', 'yˊ': 'ý', 'y`': 'ỳ', 'yˋ': 'ỳ', 'ỷ': 'ỷ', 'ỹ': 'ỹ', 'ỵ': 'ỵ',
  'Y´': 'Ý', 'Yˊ': 'Ý', 'Y`': 'Ỳ', 'Yˋ': 'Ỳ', 'Ỷ': 'Ỷ', 'Ỹ': 'Ỹ', 'Ỵ': 'Ỵ'
};

export const TONE_ACCENTED_VOWELS = 'áàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵÁÀẢÃẠẮẰẲẴẶẤẦẨẪẬÉÈẺẼẸẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌỐỒỔỖỘỚỜỞỠỢÚÙỦŨỤỨỪỬỮỰÝỲỶỸỴ';

export function normalizeVietnameseWord(rawWord: string): string {
  if (!rawWord) return rawWord;

  let word = rawWord.normalize('NFC');

  const dupRegex = new RegExp(`([${TONE_ACCENTED_VOWELS}])[\\u00B4\\u02CA\\u02CB\`\\u02C6\\u02DC\\u02C0\\^]`, 'g');
  word = word.replace(dupRegex, '$1');

  for (const [pair, composed] of Object.entries(VOWEL_DIACRITIC_MAP)) {
    if (word.includes(pair)) {
      word = word.split(pair).join(composed);
    }
  }

  word = word.replace(/[\u00B4\u02CA\u02CB\u02C6\u02DC\u02C0]/g, '');
  return word.normalize('NFC');
}

/**
 * Splits inline procedure markers (- GV, + HS, - GV hỏi, + HS dự kiến, - GV chốt, - Dự kiến sản phẩm, etc.) onto separate lines
 */
export function splitInlineProcedureMarkers(text: string): string {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/([^\n\s])[ \t]*(?=[-\u2013+*•]\s*(?:GV|Giáo viên)\s*(?::|hỏi|chốt|nhận xét|dẫn dắt))/gi, '$1\n')
    .replace(/([^\n\s])[ \t]*(?=[-\u2013+*•]\s*(?:HS|Học sinh|HSKT)\s*(?::|dự kiến|trả lời))/gi, '$1\n')
    .replace(/([^\n\s])[ \t]*(?=(?:Bước\s*[1-4]\.|4\.[1-4]\.|\*\s*Củng\s*cố\s*[–-]\s*kết\s*nối))/gi, '$1\n')
    .replace(/([^\n])\s*(?=-\s*Dự kiến sản phẩm:?)/gi, '$1\n')
    .replace(/([^\n])\s*(?=-\s*Nhiệm vụ:?)/gi, '$1\n')
    .replace(/([^\n])\s*(?=\*\s*Cách tiến hành:?)/gi, '$1\n')
    .replace(/([^\n])\s*(?=\*\s*Thư giãn)/gi, '$1\n')
    .replace(/([^\n])\s*(?=\*\s*Củng cố)/gi, '$1\n')
    .replace(/([^\n])\s*(?=[a-d]\)\s*(?:Giao nhiệm vụ|Tổ chức thực hiện|Chia sẻ|Nhận xét))/gi, '$1\n')
    .replace(/([^\n])\s*(?=(?:[1-9]\/|[1-9]\))\s*(?:Giáo viên|Học sinh|Luyện đọc|Giải nghĩa|Chia đoạn))/gi, '$1\n')
    .replace(/([^\n])\s*(?=\+\s*(?:QUAN SÁT|NHẬN BIẾT|SO SÁNH|LUYỆN ĐỌC|LUYỆN VIẾT|NÓI VÀ NGHE))/gi, '$1\n');
}

function normalizePlainTextSegment(text: string): string {
  if (!text) return '';

  let s = text.normalize('NFC');

  const dupRegex = new RegExp(`([${TONE_ACCENTED_VOWELS}])[\\u00B4\\u02CA\\u02CB\`\\u02C6\\u02DC\\u02C0\\^]`, 'g');
  s = s.replace(dupRegex, '$1');

  for (const [pair, composed] of Object.entries(VOWEL_DIACRITIC_MAP)) {
    if (s.includes(pair)) {
      s = s.split(pair).join(composed);
    }
  }

  s = s.replace(/[\u00B4\u02CA\u02CB\u02C6\u02DC\u02C0]/g, '');
  s = s.normalize('NFC');

  s = s.replace(/[ \t]+([,.:;!?\)\}\]])/g, '$1');
  s = s.replace(/([,;!?])([^\s\d\)\}\]"'])/g, '$1 $2');
  s = s.replace(/(:)(?!\d)(?!\/\/)([^\s\d"'])/g, '$1 $2');
  s = s.replace(/(\.)(?!\.)(?!\d)([^\s\d"'\)])/g, '$1 $2');
  s = s.replace(/[ \t]+/g, ' ');
  s = s.replace(/^([ \t]*)([-+])(?!\s)/gm, '$1$2 ');

  // Split inline procedure markers onto new lines
  s = splitInlineProcedureMarkers(s);

  // Replace any "HS dự kiến trả lời:" or "HS dự kiến:" label with concise "HS:"
  s = s.replace(/\bHS\s+dự\s+kiến(?:\s+trả\s+lời)?\s*:/gi, 'HS:');

  return s.normalize('NFC');
}

export function normalizeVietnameseText(rawText: string): string {
  if (!rawText || typeof rawText !== 'string') return '';

  if (/<[a-z][\s\S]*>/i.test(rawText)) {
    return rawText.replace(/(>|^)([^<]+)(<|$)/g, (_match, prefix, textSegment, suffix) => {
      return prefix + normalizePlainTextSegment(textSegment) + suffix;
    });
  }

  return normalizePlainTextSegment(rawText).trim();
}

export interface RepetitionAuditResult {
  cleanText: string;
  hasAbnormalRepetitions: boolean;
  repeatedPhrase?: string;
  removedFillerCount: number;
}

/**
 * Detects and purges abnormal text repetitions, duplicate contiguous sentences,
 * and meaningless spoken filler phrases ("Tuyệt vời luôn", "Xuất sắc luôn", "Cô giáo ơi", "Các con ơi", etc.)
 */
export function detectAndRemoveAbnormalRepetitions(text: string): RepetitionAuditResult {
  if (!text || typeof text !== 'string') {
    return { cleanText: '', hasAbnormalRepetitions: false, removedFillerCount: 0 };
  }

  let cleanText = text;
  let removedFillerCount = 0;
  let hasAbnormalRepetitions = false;
  let repeatedPhrase = '';

  // 1. Purge meaningless spoken filler phrases
  const meaninglessFillers = [
    /Tuyệt vời luôn/gi,
    /Xuất sắc luôn/gi,
    /Chuẩn mực luôn/gi,
    /Cô giáo ơi/gi,
    /Các con ơi/gi,
    /Quá xuất sắc luôn/gi,
    /Hoàn hảo luôn/gi,
  ];

  for (const fillerRegex of meaninglessFillers) {
    const matches = cleanText.match(fillerRegex);
    if (matches && matches.length > 0) {
      removedFillerCount += matches.length;
      hasAbnormalRepetitions = true;
      repeatedPhrase = matches[0];
      cleanText = cleanText.replace(fillerRegex, '');
    }
  }

  // 2. Remove contiguous duplicate lines/sentences
  const lines = cleanText.split('\n');
  const deduplicatedLines: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const currentLine = lines[i].trim();
    const prevLine = deduplicatedLines[deduplicatedLines.length - 1]?.trim();
    const isSeparatorOrDotLine = /^[.\s…_–—-]+$/.test(currentLine);
    if (currentLine && prevLine && !isSeparatorOrDotLine && currentLine === prevLine && currentLine.length > 15) {
      hasAbnormalRepetitions = true;
      repeatedPhrase = currentLine;
      // Skip contiguous duplicate
      continue;
    }
    deduplicatedLines.push(lines[i]);
  }
  cleanText = deduplicatedLines.join('\n');

  // 3. Scan for 4+ word phrases repeating abnormally (>3 times non-contiguously)
  const phrases = cleanText.match(/([a-zA-Zà-ỹÀ-Ỹ0-9]+\s+){3,}[a-zA-Zà-ỹÀ-Ỹ0-9]+/g) || [];
  const phraseCounts: Record<string, number> = {};
  for (const p of phrases) {
    const normP = p.trim().toLowerCase();
    // Exclude common standard pedagogical markers
    if (
      normP.includes('giao nhiệm vụ') ||
      normP.includes('tổ chức thực hiện') ||
      normP.includes('chia sẻ trao đổi') ||
      normP.includes('nhận xét và chốt') ||
      normP.includes('dự kiến sản phẩm') ||
      normP.includes('kế hoạch bài dạy')
    ) {
      continue;
    }
    phraseCounts[normP] = (phraseCounts[normP] || 0) + 1;
    if (phraseCounts[normP] >= 4) {
      hasAbnormalRepetitions = true;
      repeatedPhrase = p.trim();
    }
  }

  return {
    cleanText: normalizeVietnameseText(cleanText),
    hasAbnormalRepetitions,
    repeatedPhrase,
    removedFillerCount,
  };
}

export function deepNormalizeLessonPlan<T>(obj: T): T {
  if (!obj) return obj;

  if (typeof obj === 'string') {
    const { cleanText } = detectAndRemoveAbnormalRepetitions(obj);
    return cleanText as unknown as T;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepNormalizeLessonPlan(item)) as unknown as T;
  }

  if (typeof obj === 'object') {
    const copy: any = { ...obj };
    for (const key of Object.keys(copy)) {
      copy[key] = deepNormalizeLessonPlan(copy[key]);
    }
    return copy;
  }

  return obj;
}
