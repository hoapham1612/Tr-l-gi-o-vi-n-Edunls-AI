/**
 * EDUNLS AI - Vietnamese Typography, Unicode NFC Normalizer & Quality Inspector
 * 
 * Solves:
 * 1. Spacing & floating modifier accents:
 *    - Acute: ´ (U+00B4), ˊ (U+02CA)
 *    - Grave: ` (U+0060), ˋ (U+02CB)
 *    - Circumflex: ˆ (U+02C6), ^ (U+005E)
 *    - Hook above: ̉ (U+0309), ˀ (U+02C0)
 *    - Tilde: ˜ (U+02DC), ~ (U+007E)
 *    - Dot below: ̣ (U+0323)
 * 2. Decomposed Unicode (NFD) -> Precomposed Unicode (NFC)
 * 3. Double-accented tokens:
 *    - "tiếˆn" -> "tiến", "giấ´y" -> "giấy", "tô tiế´p" -> "tô tiếp"
 *    - "mấ´y" -> "mấy", "tấ´t cả" -> "tất cả", "bằˋng nhau" -> "bằng nhau"
 * 4. Punctuation spacing (no space before , . ? ! : ;, exactly 1 space after)
 * 5. Preservation of math, fractions (1/4, 2/8 + 3/8 = 5/8, +, -, x, :, =)
 * 6. Protection of HTML tags when formatting documents
 */

export interface TypographyIssue {
  id: string;
  category: 'floating_accent' | 'double_accent' | 'punctuation_spacing' | 'nfd_encoding' | 'whitespace';
  original: string;
  suggested: string;
  context: string;
  location: string;
  resolved?: boolean;
}

export interface TypographyAuditResult {
  totalWords: number;
  totalIssues: number;
  issues: TypographyIssue[];
  cleanText: string;
}

// Complete pairwise mapping of vowel + spacing modifier diacritics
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

/**
 * Normalizes a single word or syllable, eliminating double accents and detached diacritics
 */
export function normalizeVietnameseWord(rawWord: string): string {
  if (!rawWord) return rawWord;

  let word = rawWord.normalize('NFC');

  // Strip duplicate modifier if base vowel already has tone accent
  const dupRegex = new RegExp(`([${TONE_ACCENTED_VOWELS}])[\\u00B4\\u02CA\\u02CB\`\\u02C6\\u02DC\\u02C0\\^]`, 'g');
  word = word.replace(dupRegex, '$1');

  // Map vowel + spacing modifier diacritic
  for (const [pair, composed] of Object.entries(VOWEL_DIACRITIC_MAP)) {
    if (word.includes(pair)) {
      word = word.split(pair).join(composed);
    }
  }

  // Strip remaining freestanding modifier characters
  word = word.replace(/[\u00B4\u02CA\u02CB\u02C6\u02DC\u02C0]/g, '');

  return word.normalize('NFC');
}

/**
 * Splits inline procedure markers (- Bước 1:, - GV:, - HS:, + HS:, * Bài 1:, - GV hỏi:, - GV chốt:, etc.) onto separate lines
 * while preserving mathematical subtraction/addition expressions (e.g. "10 - 2 = 8", "2 + 2 + 2 = 10") and hyphenated terms.
 */
export function splitInlineProcedureMarkers(text: string): string {
  if (!text || typeof text !== 'string') return '';
  return text
    // 1. Split inline step markers: - Bước 1:, + Bước 2:, * Bước 3., – Bước 1:
    .replace(/([^\n\s])[ \t]*(?=[-\u2013+*•]\s*Bước\s*\d+\s*[:.)])/gi, '$1\n')
    // 2. Split inline teacher/student dialogue & action markers: - GV:, – GV:, – GV hỏi:, – GV chốt:, + HS:
    .replace(
      /([^\n\s])[ \t]*(?=[-\u2013+*•]\s*(?:GV|Giáo viên)\s*(?::|hỏi|chốt|nhận xét|dẫn dắt|giới thiệu|hướng dẫn|kiểm tra|nêu|yêu cầu|tổ chức|chiếu|giao|mời|trình chiếu|đọc|viết|làm mẫu|phát|chia|kết luận|tổng kết|khen ngợi|tuyên dương)\b)/gi,
      '$1\n'
    )
    .replace(
      /([^\n\s])[ \t]*(?=[-\u2013+*•]\s*(?:HS|Học sinh|HSKT)\s*(?::|dự kiến|trả lời|thực hiện|làm|đọc|viết|thảo luận|quan sát|nhắc lại|báo cáo|trình bày|tham gia|nêu|chơi|nhận xét|lắng nghe|giơ|đổi|sử dụng|thao tác|tính|điền)\b)/gi,
      '$1\n'
    )
    .replace(/([^\n\s])[ \t]*(?=\+\s*(?:HS|Học sinh|GV|Giáo viên)\b)/gi, '$1\n')
    .replace(/([.!?;”"])[ \t]*(?=[-\u2013+*•]\s*(?:GV|Giáo viên|HS|Học sinh|HSKT)\b)/gi, '$1\n')
    // 3. Split inline exercise, sub-activity, task, game, picture, and organization headers
    .replace(
      /([^\n\s])[ \t]*(?=\*\s*(?:Bài(?:\s*tập)?\s*\d+|Hoạt động(?:\s*nhỏ)?\s*\d*|Nhiệm vụ\s*\d*|Câu(?:\s*hỏi)?\s*\d*|Trò chơi|Cách tiến hành|Thư giãn|Củng cố)\b)/gi,
      '$1\n'
    )
    .replace(
      /([^\n\s])[ \t]*(?=[-\u2013+*•]\s*(?:Hình thức(?:\s*tổ chức)?|Cách\s*(?:tổ chức|tiến hành|thực hiện)|Dự kiến\s*(?:sản phẩm|lỗi sai)|Cách\s*hỗ\s*trợ|Nhiệm vụ(?:\s*\d+)?|Hoạt động\s*nhỏ\s*\d+|Mục tiêu|Chuẩn bị|Bối cảnh|Nhân vật|Vấn đề)\s*:)/gi,
      '$1\n'
    )
    .replace(
      /([.!?;”"])[ \t]*(?=[-\u2013+*•]\s*(?:Bài(?:\s*tập)?\s*\d+|Câu(?:\s*hỏi)?\s*\d+|Trò chơi)\s*[:.(])/gi,
      '$1\n'
    )
    .replace(
      /([.!?;”"])[ \t]+(?=(?:Tranh\s+\d+\s*:|Tổng hợp nội dung\b|Tình huống\s+\d+\s*:|Đánh giá sau hoạt động\b))/gi,
      '$1\n'
    )
    // 4. Split any general inline bullet following sentence-ending punctuation (. ! ? ;) or heading colon (:)
    // when the bullet is followed by an uppercase Vietnamese letter or student/group count (e.g. ". - Mỗi HS làm bài vào vở.")
    .replace(
      /([.!?;][”"')]*)[ \t]+(?=[-\u2013+•*][ \t]+(?:[A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ]|\d+\s*(?:HS|học sinh|nhóm|cặp|bạn|em|đội)\b))/g,
      '$1\n'
    )
    .replace(
      /(:)[ \t]+(?=[-\u2013+•*][ \t]+(?:Bước\s*\d+|GV\b|Giáo viên\b|HS\b|Học sinh\b|HSKT\b|Hình thức\b|Cá nhân\b|Mỗi\b|Cả lớp\b|Thảo luận\b|Nhóm\b|Trò chơi\b))/gi,
      '$1\n'
    )
    // 5. Split 4-step pedagogical headers, HDTN task sub-items (a), b), c)...), and SHL step/evaluation markers
    .replace(/([^\n\s])[ \t]*(?=(?:Bước\s*[1-4]\.|4\.[1-4]\.|\*\s*Củng\s*cố\s*[–-]\s*kết\s*nối))/gi, '$1\n')
    .replace(/([^\n\s])[ \t]*(?=[a-d]\)\s*(?:Giao nhiệm vụ|Tổ chức thực hiện|Chia sẻ|Thực hành|Nghe|Thảo luận|Sắm vai|Trò chơi|Nhận xét|Quan sát))/gi, '$1\n')
    .replace(/([^\n\s])[ \t]*(?=(?:[1-9]\/|[1-9]\))\s*(?:Giáo viên|Học sinh|Luyện đọc|Giải nghĩa|Chia đoạn))/gi, '$1\n')
    .replace(/([^\n\s])[ \t]*(?=\+\s*(?:QUAN SÁT|NHẬN BIẾT|SO SÁNH|LUYỆN ĐỌC|LUYỆN VIẾT|NÓI VÀ NGHE))/gi, '$1\n');
}

/**
 * Helper to normalize a plain text segment without touching HTML tags
 */
function normalizePlainTextSegment(text: string): string {
  if (!text) return '';

  let s = text.normalize('NFC');

  // 1. Remove duplicate floating tone mark if character already has tone mark
  const dupRegex = new RegExp(`([${TONE_ACCENTED_VOWELS}])[\\u00B4\\u02CA\\u02CB\`\\u02C6\\u02DC\\u02C0\\^]`, 'g');
  s = s.replace(dupRegex, '$1');

  // 2. Map vowel + diacritic pairs across all uppercase and lowercase combinations
  for (const [pair, composed] of Object.entries(VOWEL_DIACRITIC_MAP)) {
    if (s.includes(pair)) {
      s = s.split(pair).join(composed);
    }
  }

  // 3. Strip any stray modifier characters
  s = s.replace(/[\u00B4\u02CA\u02CB\u02C6\u02DC\u02C0]/g, '');

  // 4. Standard NFC composition
  s = s.normalize('NFC');

  // 5. Spacing around punctuation:
  // Remove space before punctuation: comma, period, colon, semicolon, etc.
  s = s.replace(/[ \t]+([,.:;!?\)\}\]])/g, '$1');

  // Single space after comma, semicolon, question, exclamation (protect numbers/decimals)
  s = s.replace(/([,;!?])([^\s\d\)\}\]"'])/g, '$1 $2');

  // Protect colons: do not add space if between digits (10:30, 3:4) or protocol (http:)
  s = s.replace(/(:)(?!\d)(?!\/\/)([^\s\d"'])/g, '$1 $2');

  // Protect periods: do not add space if decimal number (3.14) or ellipsis (...)
  s = s.replace(/(\.)(?!\.)(?!\d)([^\s\d"'\)])/g, '$1 $2');

  // Collapse spaces (preserving newlines)
  s = s.replace(/[ \t]+/g, ' ');

  // Standardize bullet points (- and +) with a single space
  s = s.replace(/^([ \t]*)([-+])(?!\s)/gm, '$1$2 ');

  // Split inline procedure markers onto new lines
  s = splitInlineProcedureMarkers(s);

  // Replace any "HS dự kiến trả lời:" or "HS dự kiến:" label with concise "HS:"
  s = s.replace(/\bHS\s+dự\s+kiến(?:\s+trả\s+lời)?\s*:/gi, 'HS:');

  return s.normalize('NFC');
}

/**
 * Normalizes full Vietnamese text:
 * - NFC composition
 * - Elimination of detached modifier accents (ˆ, ´, ˋ, `, ˊ, etc.)
 * - Punctuation spacing (no space before punctuation, exactly 1 space after)
 * - Safe protection for mathematical formulas & fractions (1/4, 2/8 + 3/8 = 5/8)
 * - Safe protection for HTML markup if string contains tags
 */
export function normalizeVietnameseText(rawText: string): string {
  if (!rawText || typeof rawText !== 'string') return '';

  // Protect HTML tags if present (e.g. from editor or export templates)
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

/**
 * Deeply normalizes all string fields in a Lesson Plan or generic object
 */
export function deepNormalizeLessonPlan<T>(obj: T): T {
  if (!obj) return obj;

  if (typeof obj === 'string') {
    if (/^data:[a-z0-9/+.-]+;base64,/i.test(obj)) {
      return obj;
    }
    const { cleanText } = detectAndRemoveAbnormalRepetitions(obj);
    return cleanText as unknown as T;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepNormalizeLessonPlan(item)) as unknown as T;
  }

  if (typeof obj === 'object') {
    const copy: any = { ...obj };
    for (const key of Object.keys(copy)) {
      if (key === 'dataUrl' || key === 'mimeType') {
        continue;
      }
      copy[key] = deepNormalizeLessonPlan(copy[key]);
    }
    return copy;
  }

  return obj;
}

/**
 * Audits a text or lesson plan for Vietnamese spelling & typography issues
 */
export function auditVietnameseSpellingAndTypography(
  text: string,
  locationName: string = 'Toàn văn bản'
): TypographyAuditResult {
  const issues: TypographyIssue[] = [];
  if (!text) {
    return { totalWords: 0, totalIssues: 0, issues: [], cleanText: '' };
  }

  const words = text.trim().split(/\s+/).filter(Boolean);
  const totalWords = words.length;

  // 1. Scan for floating modifier accents & double-accented words
  const floatingAccentRegex = /([a-zA-Z\u00C0-\u1EF9]*[\u02C6\u00B4\u02CB\u02CA\u02DC\u02C0\u0300-\u036F\^`]+[a-zA-Z\u00C0-\u1EF9]*)/g;
  let match: RegExpExecArray | null;

  while ((match = floatingAccentRegex.exec(text)) !== null) {
    const raw = match[0];
    if (raw && raw.trim()) {
      const fixed = normalizeVietnameseWord(raw);
      if (fixed !== raw) {
        const start = Math.max(0, match.index - 20);
        const end = Math.min(text.length, match.index + raw.length + 20);
        const context = text.slice(start, end);

        issues.push({
          id: `issue-accent-${issues.length + 1}`,
          category: raw.includes('\u02C6') || raw.includes('\u00B4') || raw.includes('\u02CB') || raw.includes('`') ? 'floating_accent' : 'double_accent',
          original: raw,
          suggested: fixed,
          context: `...${context}...`,
          location: locationName,
        });
      }
    }
  }

  // 2. Scan for spaces before punctuation (e.g. "bài toán :")
  const spaceBeforePunctRegex = /(\w+)\s+([,.;:!?])/g;
  while ((match = spaceBeforePunctRegex.exec(text)) !== null) {
    const original = match[0];
    const suggested = `${match[1]}${match[2]}`;
    const start = Math.max(0, match.index - 15);
    const end = Math.min(text.length, match.index + original.length + 15);
    const context = text.slice(start, end);

    issues.push({
      id: `issue-punct-${issues.length + 1}`,
      category: 'punctuation_spacing',
      original,
      suggested,
      context: `...${context}...`,
      location: locationName,
    });
  }

  const cleanText = normalizeVietnameseText(text);

  return {
    totalWords,
    totalIssues: issues.length,
    issues,
    cleanText,
  };
}
