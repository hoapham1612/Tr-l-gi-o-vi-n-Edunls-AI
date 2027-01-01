/**
 * EDUNLS AI - Lesson Plan Data Normalizer
 * Đảm bảo thống nhất 100% dữ liệu kế hoạch bài dạy giữa AI, React State, Bản xem trước và Xuất Word / DOCX.
 * 
 * Khắc phục triệt để lỗi:
 * - Dữ liệu phẳng (flat) vs dữ liệu lồng nhau (nested activities) bị đọc sai trường.
 * - Array hoặc object trong procedure bị bỏ qua hoặc chuyển thành chuỗi rỗng.
 * - Chuyển đổi tab Tiết 1 / Tiết 2 làm mất nội dung procedure.
 * - Mất nội dung "Cách tiến hành" khi xuất Word.
 */

import { LessonPlan, LessonPlanActivity, LessonPeriodPlan } from '../types';
import { isTv1RhymeLesson, purgeHsktFromPlan, purgeHsktText, isHsktRequested } from './tv1RhymeLessonHelper';
import { deepNormalizeLessonPlan, normalizeVietnameseText } from './vietnameseTypography';
import {
  detectLessonTypeGrade2,
  ensureDetailedTv2ExplorationProcedure,
  isTv2PoemLesson,
} from '../config/tv2Rules';

/**
 * Nhận diện tiết Luyện tập / Luyện tập chung / Ôn tập (KHÔNG cần hoạt động Hình thành kiến thức mới)
 */
export function isPracticeOnlyLesson(
  subject: string,
  title: string,
  periodTitle?: string,
  lessonPhase?: string
): boolean {
  const subjLower = String(subject || '').toLowerCase();
  if (subjLower.includes('tiếng việt')) return false;

  if (lessonPhase === 'kham_pha_hoat_dong') return false;
  if (lessonPhase === 'luyen_tap' || lessonPhase === 'on_tap') return true;

  const combined = `${title || ''} ${periodTitle || ''}`.toLowerCase();
  if (combined.includes('khám phá')) return false;

  return (
    combined.includes('luyện tập chung') ||
    combined.includes('em làm được những gì') ||
    combined.includes('ôn tập cuối') ||
    combined.includes('ôn tập học kì') ||
    combined.includes('ôn tập giữa') ||
    /\btiết\s*\d+\s*[:\-]?\s*luyện tập\b/i.test(periodTitle || '') ||
    /\bluyện tập\b/i.test(title || '')
  );
}

/**
 * Nhận diện kế hoạch bài dạy Hoạt động trải nghiệm – Sinh hoạt dưới cờ (SHDC)
 */
export function isShdcPlan(plan: any): boolean {
  if (!plan || typeof plan !== 'object') return false;
  if (Array.isArray(plan.periods) && plan.periods.length >= 2) return false;
  const subj = String(plan.subject || '').toLowerCase();
  const title = String(plan.title || '').toLowerCase();
  const topic = String(plan.topic || '').toLowerCase();
  const actType = String(plan.activityType || plan.hdtnType || '').toLowerCase();
  const actName = String(plan.activityTypeName || '').toLowerCase();

  if (actType === 'all' || actType === 'hdgdtcd' || actType === 'hđgdtcđ' || actType === 'shl') {
    return false;
  }
  if (actType === 'shdc' || actName.includes('sinh hoạt dưới cờ') || actName.includes('dưới cờ')) {
    return true;
  }
  if (
    title.includes('sinh hoạt dưới cờ') ||
    topic.includes('sinh hoạt dưới cờ') ||
    title.includes('shdc') ||
    topic.includes('shdc')
  ) {
    return true;
  }
  if (subj.includes('hoạt động trải nghiệm') || subj.includes('hđtn')) {
    if (
      title.includes('dưới cờ') ||
      topic.includes('dưới cờ') ||
      actType === 'shdc' ||
      actType.includes('dưới cờ') ||
      title.includes('khai giảng') ||
      topic.includes('khai giảng')
    ) {
      return true;
    }
  }
  if (title.includes('khai giảng') || topic.includes('khai giảng')) {
    return true;
  }
  return false;
}

export function isHdtnShcdPlan(plan: any): boolean {
  if (!plan || typeof plan !== 'object') return false;
  if (isShdcPlan(plan)) return false;
  const subj = String(plan.subject || '').toLowerCase();
  if (!subj.includes('hoạt động trải nghiệm') && !subj.includes('hđtn')) return false;
  const actType = String(plan.hdtnType || plan.activityType || plan.hdtnSelectedType || '').toLowerCase().trim();
  const actName = String(plan.activityTypeName || '').toLowerCase();
  const title = String(plan.title || '').toLowerCase();
  if (actType === 'shl' || actName.includes('sinh hoạt lớp')) return false;
  if (actType === 'hdgdtcd' || actType === 'hđgdtcđ' || actType === 'all') return true;
  if (title.includes('sinh hoạt lớp') && !title.includes('chủ đề')) return false;
  return true;
}

export function isHdtnShlPlan(plan: any): boolean {
  if (!plan || typeof plan !== 'object') return false;
  if (isShdcPlan(plan)) return false;
  if (Array.isArray(plan.periods) && plan.periods.length >= 2) return false;
  const gradeNum = Number(plan.grade || 1);
  if (gradeNum < 1 || gradeNum > 5) return false;
  const subj = String(plan.subject || '').toLowerCase();
  if (!subj.includes('hoạt động trải nghiệm') && !subj.includes('hđtn')) return false;
  const actType = String(plan.hdtnType || plan.activityType || plan.hdtnSelectedType || '').toLowerCase().trim();
  const actName = String(plan.activityTypeName || '').toLowerCase();
  const title = String(plan.title || '').toLowerCase();
  if (actType === 'all' || actType === 'shdc' || actType === 'hdgdtcd' || actType === 'hđgdtcđ') return false;
  if (actType === 'shl' || actName.includes('sinh hoạt lớp')) return true;
  if (title.includes('sinh hoạt lớp') && !title.includes('sinh hoạt chủ đề')) return true;
  return false;
}

export function isGrade1ShlPlan(plan: any): boolean {
  return isHdtnShlPlan(plan);
}

export function extractCleanHdtnTopicName(rawTitle?: string, week?: number | string): string {
  let cleaned = String(rawTitle || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n+/g, ' ')
    .trim();

  let prev = '';
  while (cleaned && cleaned !== prev) {
    prev = cleaned;
    cleaned = cleaned
      .replace(/^[\s\-–:,•*]+/, '')
      .replace(/^(?:thứ\s*(?:hai|ba|tư|năm|sáu|bảy|[2-7])|chủ\s*nhật)\s*(?:,\s*)?(?:ngày[\s.\d/_…-]*tháng[\s.\d/_…-]*năm[\s.\d/_…-]*)?[,:\s\-–]*/iu, '')
      .replace(/^ngày[\s.\d/_…-]+tháng[\s.\d/_…-]+năm[\s.\d/_…-]*[,:\s\-–]*/iu, '')
      .replace(/^kế\s*hoạch\s*bài\s*dạy\s*[:\-–]*\s*/iu, '')
      .replace(/^tuần\s*\d+\s*[:\-–]*\s*/iu, '')
      .replace(/^(?:môn(?:\s+học)?\s*[:\-–]?\s*)?hoạt\s*động\s*trải\s*nghiệm(?:\s*\([^)]*\))?(?:\s*[-–]\s*lớp\s*\d+)?\s*[:\-–]*\s*/iu, '')
      .replace(/^(?:tiết\s*\d+\s*[:\-–]?\s*)?(?:sinh\s*hoạt\s*dưới\s*cờ|sinh\s*hoạt\s*lớp|sinh\s*hoạt\s*(?:theo\s*)?chủ\s*đề|hoạt\s*động\s*giáo\s*dục\s*theo\s*chủ\s*đề|hđgd\s*theo\s*chủ\s*đề|\(?\s*(?:shdc|shl|hđgdtcđ|shcd)\s*\)?)\s*[:\-–]*\s*/iu, '')
      .replace(/^bài\s*[:\-–]\s*/iu, '')
      .replace(/\(\s*\d*\s*tiết\s*\)\s*$/iu, '')
      .replace(/\(\s*tiết\s*[\d\s,+/–-]+\)\s*$/iu, '')
      .trim();
  }

  if (!cleaned || /^(?:sinh\s*hoạt\s*dưới\s*cờ|sinh\s*hoạt\s*lớp|sinh\s*hoạt\s*chủ\s*đề|hđgd\s*theo\s*chủ\s*đề|chủ\s*đề\s*:\s*hoạt\s*động\s*trải\s*nghiệm.*)$/iu.test(cleaned)) {
    const wNum = Number(week) || 1;
    return wNum === 1 ? 'LỄ KHAI GIẢNG' : `CHỦ ĐỀ TUẦN ${wNum}`;
  }
  return cleaned;
}

export function buildShdcHeaderLines(
  plan: Pick<LessonPlan, 'title' | 'week'> & Record<string, any>
): {
  line1: string;
  line2: string;
  line3: string;
  line4: string;
  line5: string;
  cleanTopicName: string;
  displayTitle: string;
} {
  const weekNum = Number(plan.week) || 1;
  const cleanTopicName = extractCleanHdtnTopicName(plan.title || plan.topic || '', weekNum).toUpperCase();
  return {
    line1: 'KẾ HOẠCH BÀI DẠY',
    line2: 'MÔN: HOẠT ĐỘNG TRẢI NGHIỆM',
    line3: `TUẦN ${weekNum}`,
    line4: 'HOẠT ĐỘNG TRẢI NGHIỆM (SHDC):',
    line5: cleanTopicName,
    cleanTopicName,
    displayTitle: `HOẠT ĐỘNG TRẢI NGHIỆM (SHDC): ${cleanTopicName}`,
  };
}

/**
 * Chuẩn hóa tiêu đề đầu trang 2 dòng căn giữa giống ảnh mẫu:
 * Dòng 1: MÔN HỌC (VD: TOÁN hoặc HOẠT ĐỘNG TRẢI NGHIỆM)
 * Dòng 2: TÊN BÀI (TIẾT X) (với Sinh hoạt chủ đề 1 tiết: SINH HOẠT CHỦ ĐỀ: [TÊN BÀI], không thêm TIẾT 1)
 */
export function buildStandardLessonTitleHeader(
  plan: Pick<LessonPlan, 'subject' | 'title' | 'periods' | 'currentPeriodIndex'> & Record<string, any>
): {
  subjectLine: string;
  lessonLine: string;
} {
  if (isGrade1ShlPlan(plan)) {
    const cleanShlTitle = (plan.title || 'Sinh hoạt lớp')
      .replace(/\r\n/g, '\n')
      .replace(/^kế hoạch bài dạy\s*[:\-–]*\s*/iu, '')
      .replace(/^(?:môn(?:\s+học)?\s*[:\-–]?\s*)?hoạt động trải nghiệm(?:\s*[-–]\s*lớp\s*\d+)?\s*(?:\n+|[:\-–]\s*)?/iu, '')
      .replace(/^(?:sinh hoạt lớp|shl)\s*[:\-–]?\s*/iu, '')
      .replace(/^tuần\s*\d+\s*[:\-–]?\s*/iu, '')
      .replace(/\n+/g, ' ')
      .replace(/\(\s*\d*\s*tiết\s*\)\s*$/iu, '')
      .replace(/\(\s*tiết\s*[\d\s,+/–-]+\)\s*$/iu, '')
      .trim();

    const displayName =
      cleanShlTitle && !/^sinh hoạt lớp$/i.test(cleanShlTitle)
        ? cleanShlTitle.toUpperCase()
        : `SINH HOẠT THEO CHỦ ĐỀ TUẦN ${plan.week || 1}`;
    return {
      subjectLine: 'HOẠT ĐỘNG TRẢI NGHIỆM',
      lessonLine: `SINH HOẠT LỚP: ${displayName}`,
    };
  }

  if (isHdtnShcdPlan(plan)) {
    const cleanShcdTitle = (plan.title || 'Sinh hoạt chủ đề')
      .replace(/\r\n/g, '\n')
      .replace(/^kế hoạch bài dạy\s*[:\-–]*\s*/iu, '')
      .replace(/^(?:môn(?:\s+học)?\s*[:\-–]?\s*)?hoạt động trải nghiệm(?:\s*[-–]\s*lớp\s*\d+)?\s*(?:\n+|[:\-–]\s*)?/iu, '')
      .replace(/^(?:sinh hoạt chủ đề|hoạt động giáo dục theo chủ đề|hđgd theo chủ đề|hđgdtcđ)\s*[:\-–]?\s*/iu, '')
      .replace(/\n+/g, ' ')
      .replace(/\(\s*\d*\s*tiết\s*\)\s*$/iu, '')
      .replace(/\(\s*tiết\s*[\d\s,+/–-]+\)\s*$/iu, '')
      .trim();

    if (Array.isArray(plan.periods) && plan.periods.length > 1) {
      const nums = plan.periods.map((p, i) => p.periodIndex || i + 1).join(', ');
      return {
        subjectLine: 'HOẠT ĐỘNG TRẢI NGHIỆM',
        lessonLine: `${(cleanShcdTitle || 'SINH HOẠT CHỦ ĐỀ').toUpperCase()} (TIẾT ${nums})`.trim(),
      };
    }

    const displayName =
      cleanShcdTitle && !/^hđgd theo chủ đề$/i.test(cleanShcdTitle)
        ? cleanShcdTitle.toUpperCase()
        : 'HOẠT ĐỘNG GIÁO DỤC THEO CHỦ ĐỀ';
    return {
      subjectLine: 'HOẠT ĐỘNG TRẢI NGHIỆM',
      lessonLine: `SINH HOẠT CHỦ ĐỀ: ${displayName}`,
    };
  }

  const subjectLine = (plan.subject || 'TOÁN').trim().toUpperCase();
  const escapedSubj = subjectLine.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let cleanTitle = (plan.title || 'Kế hoạch bài dạy')
    .replace(/\r\n/g, '\n')
    .replace(new RegExp(`^(?:môn(?:\\s+học)?\\s*[:\\-–]?\\s*)?${escapedSubj}(?:\\s*[-–]\\s*lớp\\s*\\d+)?\\s*(?:\\n+|[:\\-–]\\s+)`, 'iu'), '')
    .replace(/^kế hoạch bài dạy(\s+(môn\s+)?(toán|tiếng việt|khoa học|lịch sử|địa lí|đạo đức|tự nhiên và xã hội|công nghệ|tin học|hoạt động trải nghiệm|[\p{L}\s]{2,25}?)(\s+lớp\s*\d+)?)?\s*[:\-–]*\s*/iu, '')
    .replace(/\n+/g, ' ')
    .replace(/\(\s*\d*\s*tiết\s*\)\s*$/iu, '')
    .replace(/\(\s*tiết\s*[\d\s,+/–-]+\)\s*$/iu, '')
    .trim();

  if (!cleanTitle) {
    cleanTitle = (plan.title || 'BÀI HỌC').replace(/\n+/g, ' ').trim();
  }

  let periodTag = '';
  if (Array.isArray(plan.periods) && plan.periods.length === 1) {
    periodTag = `(TIẾT ${plan.periods[0].periodIndex || plan.currentPeriodIndex || 1})`;
  } else if (Array.isArray(plan.periods) && plan.periods.length > 1) {
    const nums = plan.periods.map((p, i) => p.periodIndex || i + 1).join(', ');
    periodTag = `(TIẾT ${nums})`;
  } else {
    periodTag = `(TIẾT ${plan.currentPeriodIndex || 1})`;
  }

  return {
    subjectLine,
    lessonLine: `${cleanTitle.toUpperCase()} ${periodTag}`.trim(),
  };
}

const TV_LEAK_REGEX = /âm\/vần|tiếng khóa|luyện đọc toàn bài|luyện đọc tiếng|từ ngữ ứng dụng|vở tập viết|đọc trơn/i;

function sanitizeSubjectGoal(
  subject: string,
  title: string,
  actKey: 'warmup' | 'exploration' | 'practice' | 'application',
  rawGoal: string,
  fallbackGoal: string
): string {
  const isTv = String(subject || '').toLowerCase().includes('tiếng việt');
  if (isTv) return rawGoal;
  if (!rawGoal || TV_LEAK_REGEX.test(rawGoal)) {
    return fallbackGoal;
  }
  return rawGoal;
}

function sanitizeSubjectActName(
  subject: string,
  actKey: 'warmup' | 'exploration' | 'practice' | 'application',
  rawName: string,
  fallbackName: string
): string {
  const cleanRaw = String(rawName || '').trim();
  const isTv = String(subject || '').toLowerCase().includes('tiếng việt');
  const isHdtn = String(subject || '').toLowerCase().includes('trải nghiệm') || String(subject || '').toLowerCase().includes('hđtn');
  if (!cleanRaw) return fallbackName;
  if (isHdtn) return cleanRaw;

  // Không bao giờ lấy tên trò chơi nhỏ hoặc tên một bài tập cụ thể (VD: "Trò chơi Bắn tên (Bài tập 4)")
  // làm tên của cả Hoạt động lớn (Khám phá / Luyện tập / Vận dụng)
  if (actKey === 'practice') {
    const hasMajorPracticeKw = /luyện tập|thực hành|củng cố/i.test(cleanRaw);
    const looksLikeSubItem = /trò chơi|bài\s*\d+|bài tập/i.test(cleanRaw);
    if (!hasMajorPracticeKw && looksLikeSubItem) {
      return fallbackName;
    }
  }
  if (actKey === 'exploration') {
    const hasMajorExpKw = /khám phá|hình thành|kiến thức|tìm hiểu|đọc|viết/i.test(cleanRaw);
    const looksLikeSubItem = /trò chơi|bài\s*\d+|bài tập/i.test(cleanRaw);
    if (!hasMajorExpKw && looksLikeSubItem) {
      return fallbackName;
    }
  }
  if (actKey === 'application') {
    const hasMajorAppKw = /vận dụng|trải nghiệm|củng cố|kết thúc/i.test(cleanRaw);
    const looksLikeSubItem = /bài\s*\d+|bài tập/i.test(cleanRaw);
    if (!hasMajorAppKw && looksLikeSubItem) {
      return fallbackName;
    }
  }

  if (isTv) return cleanRaw;
  if (TV_LEAK_REGEX.test(cleanRaw)) {
    return fallbackName;
  }
  return cleanRaw;
}

/**
 * Trích xuất an toàn nội dung của một hoạt động từ nhiều cấu trúc dữ liệu khác nhau
 */
export function extractActivityData(
  container: any,
  actKey: 'warmup' | 'exploration' | 'practice' | 'application',
  defaultName: string,
  defaultTime: string = 'Khoảng 5 phút',
  defaultGoal: string = 'Hoàn thành nhiệm vụ học tập.'
): LessonPlanActivity {
  if (!container || typeof container !== 'object') {
    return {
      name: defaultName,
      time: defaultTime,
      goal: defaultGoal,
      procedure: '',
      expectedOutput: '',
    };
  }

  // 1. Kiểm tra lồng nhau: container.activities?.[actKey]
  const nested = container.activities && typeof container.activities === 'object' ? container.activities[actKey] : null;
  // 2. Kiểm tra trực tiếp: container[actKey]
  const direct = container[actKey] && typeof container[actKey] === 'object' ? container[actKey] : null;
  const obj = nested || direct;

  // Lấy tên hoạt động
  const name =
    obj?.name ||
    container[`${actKey}Name`] ||
    container[`${actKey}_name`] ||
    defaultName;

  // Lấy thời gian
  const time =
    obj?.time ||
    container[`${actKey}Time`] ||
    container[`${actKey}_time`] ||
    defaultTime;

  // Lấy mục tiêu
  const goal =
    obj?.goal ||
    container[`${actKey}Goal`] ||
    container[`${actKey}_goal`] ||
    defaultGoal;

  // Trích xuất Cách tiến hành (procedure) - Hỗ trợ chuỗi, mảng và đối tượng
  let rawProc: any = undefined;
  if (obj && obj.procedure !== undefined && obj.procedure !== null) {
    rawProc = obj.procedure;
  } else if (container[`${actKey}Procedure`] !== undefined && container[`${actKey}Procedure`] !== null) {
    rawProc = container[`${actKey}Procedure`];
  } else if (container[`${actKey}_procedure`] !== undefined && container[`${actKey}_procedure`] !== null) {
    rawProc = container[`${actKey}_procedure`];
  } else if (container[`cachTienHanh_${actKey}`] !== undefined) {
    rawProc = container[`cachTienHanh_${actKey}`];
  } else if (obj && obj.content !== undefined) {
    rawProc = obj.content;
  }

  let procedure = '';
  if (Array.isArray(rawProc)) {
    procedure = rawProc
      .map((item) => (typeof item === 'string' ? item : JSON.stringify(item)))
      .filter(Boolean)
      .join('\n');
  } else if (typeof rawProc === 'object' && rawProc !== null) {
    // Nếu là object chia các bước { stepA: '...', stepB: '...' } hoặc teacherActions/studentActions
    const parts: string[] = [];
    for (const [k, v] of Object.entries(rawProc)) {
      if (typeof v === 'string' && v.trim()) {
        parts.push(v.trim());
      } else if (Array.isArray(v)) {
        parts.push(v.filter(Boolean).join('\n'));
      }
    }
    procedure = parts.join('\n');
  } else if (rawProc !== undefined && rawProc !== null) {
    procedure = String(rawProc).trim();
  }

  // Dự kiến sản phẩm
  const expectedOutput =
    obj?.expectedOutput ||
    container[`${actKey}ExpectedOutput`] ||
    container[`${actKey}_expected_output`] ||
    'Học sinh tích cực tham gia và hoàn thành nhiệm vụ.';

  // Hoạt động của giáo viên & học sinh riêng biệt (nếu có)
  const teacherActions =
    obj?.teacherActions ||
    container[`${actKey}TeacherActions`] ||
    container[`${actKey}_teacher_actions`];

  const studentActions =
    obj?.studentActions ||
    container[`${actKey}StudentActions`] ||
    container[`${actKey}_student_actions`];

  // Câu hỏi & câu trả lời
  const questionsAndAnswers =
    obj?.questionsAndAnswers ||
    container[`${actKey}QA`] ||
    container[`${actKey}QuestionsAndAnswers`] ||
    container[`${actKey}_qa`];

  // Nhận xét, đánh giá & chốt
  const assessmentAndConsolidation =
    obj?.assessmentAndConsolidation ||
    container[`${actKey}Assessment`] ||
    container[`${actKey}AssessmentAndConsolidation`] ||
    container[`${actKey}_assessment`];

  // Phân hóa
  const differentiatedQuestions =
    obj?.differentiatedQuestions ||
    container[`${actKey}DifferentiatedQA`];

  const differentiatedSupport =
    obj?.differentiatedSupport ||
    container[`${actKey}Support`];

  // TUYỆT ĐỐI KHÔNG tự ý chèn thêm "+ Hoạt động của học sinh" hay "- Hoạt động của giáo viên" vào cuối procedure gây lặp lại nội dung
  procedure = procedure
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim();
      if (/^[\*\-\+]?\s*(Hoạt động của giáo viên|Hoạt động của học sinh)[:\s]*/i.test(trimmed)) {
        return false;
      }
      return true;
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');

  return {
    name: normalizeVietnameseText(name),
    time: normalizeVietnameseText(time),
    goal: normalizeVietnameseText(goal),
    procedure: normalizeVietnameseText(procedure),
    expectedOutput: normalizeVietnameseText(expectedOutput),
    teacherActions: teacherActions ? normalizeVietnameseText(teacherActions) : undefined,
    studentActions: studentActions ? normalizeVietnameseText(studentActions) : undefined,
    questionsAndAnswers: questionsAndAnswers ? normalizeVietnameseText(questionsAndAnswers) : undefined,
    assessmentAndConsolidation: assessmentAndConsolidation ? normalizeVietnameseText(assessmentAndConsolidation) : undefined,
    differentiatedQuestions,
    differentiatedSupport: differentiatedSupport ? normalizeVietnameseText(differentiatedSupport) : undefined,
  };
}

/**
 * Chuẩn hóa toàn bộ đối tượng LessonPlan từ mọi nguồn (API, Cache, State, Form)
 * Đảm bảo 100% không bị mất trường, không bị rỗng procedure.
 */
export function normalizeLessonPlanData(raw: any): LessonPlan {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Dữ liệu kế hoạch bài dạy không hợp lệ');
  }

  const isShdc = isShdcPlan(raw);
  const hasHsktRequest = Boolean(
    raw.hasHsktRequest ||
    raw.includeHskt ||
    isHsktRequested([
      raw.notes,
      raw.customNotes,
      raw.customPromptRules,
      raw.chatbotInstructions,
      raw.chatbotOperations,
      raw.userMessage,
      raw.prompt,
    ])
  );
  const rawClean: any = hasHsktRequest ? raw : purgeHsktFromPlan(raw);

  const subject = (isShdc ? 'Hoạt động trải nghiệm' : (rawClean.subject || 'Tiếng Việt')) as any;
  const escapedSubj = String(subject || '').trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rawWeekNum = Number(rawClean.week) || 1;
  const weekFromMetaText = `${rawClean.title || ''} ${rawClean.topic || ''} ${rawClean.notes || ''} ${rawClean.customNotes || ''} ${rawClean.customPromptRules || ''}`.match(/tuần\s*(\d{1,2})/i);
  const week =
    rawWeekNum > 1
      ? Math.min(35, rawWeekNum)
      : weekFromMetaText
      ? Math.min(35, Math.max(1, Number(weekFromMetaText[1])))
      : 1;
  const rawTitleClean = isShdc
    ? `HOẠT ĐỘNG TRẢI NGHIỆM (SHDC): ${extractCleanHdtnTopicName(rawClean.title || rawClean.topic || '', week).toUpperCase()}`
    : String(rawClean.title || 'Kế hoạch bài dạy')
        .replace(/\r\n/g, '\n')
        .replace(new RegExp(`^(?:môn(?:\\s+học)?\\s*[:\\-–]?\\s*)?${escapedSubj}(?:\\s*[-–]\\s*lớp\\s*\\d+)?\\s*(?:\\n+|[:\\-–]\\s+)`, 'iu'), '')
        .replace(/\n+/g, ' ')
        .trim();
  const title = normalizeVietnameseText(
    rawTitleClean || (isShdc ? (week === 1 ? 'HOẠT ĐỘNG TRẢI NGHIỆM (SHDC): LỄ KHAI GIẢNG' : `HOẠT ĐỘNG TRẢI NGHIỆM (SHDC): CHỦ ĐỀ TUẦN ${week}`) : 'Kế hoạch bài dạy')
  );
  const grade = Number(rawClean.grade) || 1;
  const textbook = (rawClean.textbook || 'Kết nối tri thức với cuộc sống') as any;
  const duration = normalizeVietnameseText(rawClean.duration || (isShdc ? '1 tiết (35 phút)' : '2 tiết (70 phút)'));
  const location = rawClean.location || (isShdc ? 'Sân trường' : undefined);
  const schoolYear = rawClean.schoolYear || '2026-2027';
  const schoolName = rawClean.schoolName || '';
  const periodNumber = rawClean.periodNumber !== undefined ? rawClean.periodNumber : 1;
  const totalPeriods = isShdc ? 1 : (Number(rawClean.totalPeriods) || (rawClean.periods?.length ? rawClean.periods.length : 1));
  const currentPeriodIndex = Number(rawClean.currentPeriodIndex) || 1;
  const periodPPCT = rawClean.periodPPCT || periodNumber;
  const scopeMode = isShdc ? 'single_period' : (rawClean.scopeMode || (totalPeriods > 1 ? 'all_periods' : 'single_period'));
  const selectedPeriodIndices = rawClean.selectedPeriodIndices || (
    scopeMode === 'all_periods'
      ? Array.from({ length: totalPeriods }, (_, i) => i + 1)
      : [currentPeriodIndex]
  );

  // Clean helper for string arrays
  const cleanList = (arr: any): string[] => {
    if (!arr) return [];
    const list = Array.isArray(arr) ? arr : [arr];
    return list
      .map((item) => (typeof item === 'string' ? normalizeVietnameseText(item.trim()) : ''))
      .filter((item) => item && item !== '.' && item !== '..' && item !== '...' && item.toLowerCase() !== 'không có');
  };

  const specList = cleanList(rawClean.objectives?.specializedCompetence || rawClean.specializedCompetence);
  const genList = cleanList(rawClean.objectives?.generalCompetence || rawClean.generalCompetence);
  const qualList = cleanList(rawClean.objectives?.qualities || rawClean.qualities);
  const disList = cleanList(rawClean.objectives?.disabledStudents || rawClean.disabledStudents);

  const schEquipList = cleanList(rawClean.teachingEquipment?.school || rawClean.equipmentSchool || rawClean.schoolEquipment);
  const tEquipList = cleanList(rawClean.teachingEquipment?.teacher || rawClean.equipmentTeacher || rawClean.teacherEquipment);
  const sEquipList = cleanList(rawClean.teachingEquipment?.students || rawClean.equipmentStudents || rawClean.studentEquipment);

  const isTv = !isShdc && String(subject).toLowerCase().includes('tiếng việt');
  const isTv1 = isTv && Number(grade) === 1;
  const isTv2 = isTv && Number(grade) === 2;
  const isHdtnShcd = !isShdc && isHdtnShcdPlan({ ...rawClean, subject });
  const isGrade1Shl = !isShdc && isGrade1ShlPlan({ ...rawClean, subject });

  const isKhaiGiang = isShdc && (week === 1 || /khai\s*giảng/i.test(title));

  const defaultSpec = isShdc
    ? (isKhaiGiang
        ? (grade === 1
            ? [
                'Nhận biết được ý nghĩa của ngày khai giảng, ngày bắt đầu năm học mới.',
                'Mạnh dạn, tự tin tham gia các hoạt động chào đón học sinh lớp 1 và lễ khai giảng.',
                'Thực hiện được các yêu cầu về nề nếp, trật tự khi tham gia hoạt động tập thể.',
                'Biết chia sẻ cảm xúc khi trở thành học sinh lớp 1.',
              ]
            : [
                `Nhận biết được ý nghĩa của lễ khai giảng và vai trò gương mẫu của học sinh lớp ${grade} trong ngày đầu năm học mới.`,
                'Tích cực, tự tin tham gia các hoạt động chào đón học sinh lớp 1, văn nghệ và trò chơi tập thể.',
                'Thực hiện đúng nghi thức, nề nếp và giữ gìn vệ sinh chung trong hoạt động tập thể quy mô toàn trường.',
                `Biết chia sẻ cảm xúc hào hứng, quyết tâm rèn luyện khi bước vào năm học mới ở lớp ${grade}.`,
              ])
        : [
            `Tích cực tham gia các hoạt động sinh hoạt dưới cờ lớp ${grade} theo chủ đề.`,
            'Rèn luyện kĩ năng hợp tác, tự tin, giao tiếp và tuân thủ nề nếp hoạt động tập thể ngoài trời.',
            'Biết chia sẻ cảm xúc, bài học thu nhận được sau buổi sinh hoạt.',
          ])
    : isTv
    ? [
        `Đọc đúng, rõ ràng bài ${title}; đọc đúng các từ ngữ khó, dễ phát âm sai; biết ngắt nghỉ phù hợp.`,
        `Hiểu nghĩa các từ ngữ trọng tâm của bài đọc; trả lời được các câu hỏi đọc hiểu theo nội dung bài.`,
        `Viết đúng câu trả lời cho câu hỏi đọc hiểu; chú ý viết hoa đầu câu, dấu phẩy và dấu chấm.`,
        `Trao đổi, lắng nghe, trình bày được ý kiến về nội dung bài học và liên hệ thực tế.`,
      ]
    : [
        `Hình thành và phát triển năng lực đặc thù môn ${subject} Lớp ${grade} qua bài học "${title}".`,
        `Hiểu và vận dụng thành thạo kiến thức, kĩ năng trọng tâm của bài học vào thực hành giải quyết bài tập SGK.`,
        `Đạt Yêu cầu cần đạt quy định trong Chương trình GDPT 2018 môn ${subject} (${textbook}).`,
      ];

  const defaultGen = isShdc
    ? [
        'Tự chủ và tự học: Tự giác thực hiện các nhiệm vụ được giao, chuẩn bị trang phục và đồ dùng theo yêu cầu.',
        'Giao tiếp và hợp tác: Biết lắng nghe, phối hợp với thầy cô và các bạn khi tham gia hoạt động tập thể.',
      ]
    : isTv
    ? [
        'Tự chủ và tự học: Chủ động luyện đọc, viết câu trả lời; tự sửa lỗi theo hướng dẫn.',
        'Giao tiếp và hợp tác: Luyện đọc theo cặp; trao đổi, trả lời câu hỏi và lắng nghe bạn.',
        'Giải quyết vấn đề và sáng tạo: Nhận biết và vận dụng kiến thức bài học vào thực tế.',
      ]
    : [
        'Tự chủ và tự học: Chủ động thực hiện các nhiệm vụ học tập, thao tác với đồ dùng và tự kiểm tra kết quả.',
        'Giao tiếp và hợp tác: Trao đổi theo cặp/nhóm, lắng nghe và chia sẻ cách làm bài cùng bạn.',
        'Giải quyết vấn đề và sáng tạo: Nhận biết và vận dụng kiến thức bài học vào thực tế.',
      ];

  const defaultQual = isShdc
    ? [
        'Yêu nước: Thể hiện sự trang nghiêm, kính trọng Quốc kì khi thực hiện nghi lễ chào cờ.',
        'Nhân ái: Thân thiện, hòa đồng với thầy cô và bạn bè.',
        'Chăm chỉ: Tích cực tham gia các hoạt động.',
        'Trách nhiệm: Có ý thức giữ gìn trật tự, thực hiện đúng nội quy của nhà trường.',
      ]
    : [
        'Trách nhiệm: Có ý thức bảo vệ sức khỏe bản thân và giữ gìn đồ dùng học tập.',
        'Chăm chỉ: Tích cực thực hiện nhiệm vụ học tập.',
        'Nhân ái: Biết nhắc nhở, giúp đỡ bạn bè bằng lời nói thân thiện.',
        'Trung thực: Nhận ra và sửa lỗi; nhận xét bài của bạn đúng thực tế.',
      ];

  const defaultDisList = isShdc
    ? [
        'Nhận biết được Quốc kì Việt Nam.',
        'Tham gia xếp hàng, chào cờ, vỗ tay cùng các bạn với sự hỗ trợ của GV.',
        'Cảm nhận được không khí vui tươi của ngày khai giảng.',
      ]
    : [];

  const defaultSchoolEquip = isKhaiGiang
    ? [
        'Kịch bản tổ chức lễ khai giảng.',
        'Hệ thống âm thanh, micro, nhạc, trống nghi thức.',
        'Quốc kì, hoa, cờ trang trí và các vật dụng phục vụ buổi lễ.',
        'Các tiết mục văn nghệ, trò chơi tập thể phù hợp.',
      ]
    : [
        'Kịch bản chương trình sinh hoạt dưới cờ toàn trường.',
        'Hệ thống âm thanh, loa, micro, nhạc, trống nghi thức.',
        'Sân trường sạch sẽ, phông màn và đạo cụ phù hợp chủ đề.',
      ];

  const defaultTeacherEquip = isShdc
    ? (isKhaiGiang
        ? [
            'Nắm rõ chương trình lễ khai giảng và vị trí tập trung của lớp.',
            'Chuẩn bị nội dung hướng dẫn HS tham gia buổi lễ.',
            'Phối hợp với Tổng phụ trách Đội và GV các lớp trong quá trình tổ chức hoạt động.',
          ]
        : [
            'Nắm rõ nội dung sinh hoạt và vị trí tập trung của lớp tại sân trường.',
            'Chuẩn bị câu hỏi, phần thưởng hoặc hướng dẫn hoạt động cho học sinh lớp mình.',
          ])
    : isGrade1Shl
    ? [`SGK, SGV Hoạt động trải nghiệm ${grade} – Kết nối tri thức với cuộc sống (Tuần ${week}), bảng theo dõi thi đua tuần.`]
    : [`SGK, SGV, PowerPoint bài dạy.`];

  const defaultStudentEquip = isShdc
    ? (isKhaiGiang
        ? [
            'Trang phục gọn gàng, đúng quy định của nhà trường.',
            'Cờ, hoa cầm tay theo yêu cầu.',
            'Tâm thế vui tươi, sẵn sàng tham gia các hoạt động.',
          ]
        : [
            'Trang phục chỉnh tề (đồng phục, khăn quàng đỏ nếu có).',
            'Đồ dùng học tập hoặc đạo cụ theo phân công của chủ đề tuần.',
          ])
    : isGrade1Shl
    ? [`SGK Hoạt động trải nghiệm ${grade}, trang phục gọn gàng theo quy định.`]
    : [`SGK ${subject} ${grade}, Vở bài tập, bảng con, bút chì.`];

  // I. Yêu cầu cần đạt
  const hasGenericWrapper = specList.some((s) => s.startsWith('Phát triển kĩ năng đọc:') || s.startsWith('Phát triển kĩ năng viết:'));
  const finalSpec = (specList.length === 0 || (!isShdc && hasGenericWrapper)) ? defaultSpec : specList;
  const finalGen = (genList.length === 0) ? defaultGen : genList;
  const finalQual = (qualList.length === 0) ? defaultQual : qualList;
  const finalDis = (hasHsktRequest && disList.length > 0)
    ? disList
    : (hasHsktRequest && isShdc ? defaultDisList : []);

  const objectives = {
    specializedCompetence: finalSpec,
    generalCompetence: finalGen,
    qualities: finalQual,
    disabledStudents: finalDis.length > 0 ? finalDis : undefined,
  };

  // II. Đồ dùng dạy học
  const finalSchoolEquip = schEquipList.length > 0 ? schEquipList : (isShdc ? defaultSchoolEquip : []);
  const teacherEquipBase = tEquipList.length > 0 ? tEquipList : defaultTeacherEquip;
  const finalTeacherEquip = hasHsktRequest
    ? teacherEquipBase
    : teacherEquipBase.filter((it) => !/khuyết tật|hskt/i.test(it));

  const teachingEquipment = {
    school: finalSchoolEquip.length > 0 ? finalSchoolEquip : undefined,
    teacher: finalTeacherEquip,
    students: sEquipList.length > 0 ? sEquipList : defaultStudentEquip,
  };

  // III. Chuẩn hóa danh sách các tiết (Periods)
  let periods: LessonPeriodPlan[] | undefined = undefined;
  if (Array.isArray(rawClean.periods) && rawClean.periods.length > 0) {
    periods = rawClean.periods.map((p: any, idx: number) => {
      const pIdx = Number(p.periodIndex) || idx + 1;
      const pTitle = normalizeVietnameseText(p.periodTitle || `Tiết ${pIdx}`);
      const pDur = normalizeVietnameseText(p.duration || '35 phút');
      const pPPCT = p.periodPPCT || (typeof periodPPCT === 'string' && periodPPCT.includes('-') ? periodPPCT.split('-')[idx]?.trim() : (Number(periodNumber) + idx));
      const pIsPracticeOnly = isPracticeOnlyLesson(subject, title, pTitle, p.lessonPhase);

      const defaultWarmupGoal = pIsPracticeOnly
        ? 'Tạo không khí vui tươi, ôn lại kiến thức đã học để kết nối vào tiết luyện tập.'
        : (pIdx === 2 ? 'Tạo không khí vui tươi, ôn lại kiến thức trọng tâm tiết 1, kết nối vào tiết 2.' : 'Tạo hứng thú, kết nối vào bài học.');

      const warmup = extractActivityData(
        p,
        'warmup',
        pIdx === 2 && isTv1 ? 'Hoạt động Khởi động/kết nối' : 'Hoạt động Mở đầu',
        'Khoảng 5 phút',
        defaultWarmupGoal
      );
      warmup.goal = sanitizeSubjectGoal(subject, title, 'warmup', warmup.goal, defaultWarmupGoal);
      warmup.name = sanitizeSubjectActName(subject, 'warmup', warmup.name, 'Hoạt động Mở đầu');

      const defaultExpName = isTv1
        ? (pIdx === 2 ? '2. Hoạt động khám phá và trả lời câu hỏi (15 phút)' : '2. Hoạt động Hình thành kiến thức mới')
        : 'Hoạt động Hình thành kiến thức mới';
      const defaultExpTime = isTv1
        ? (pIdx === 2 ? '15 phút' : 'Khoảng 27 phút')
        : (isTv2
            ? (pIdx === 2 ? 'Khoảng 15 phút' : 'Khoảng 20 phút')
            : 'Khoảng 12 - 15 phút');
      const defaultExpGoal = isTv1
        ? (pIdx === 2 ? 'Hiểu bài; biết dựa vào văn bản, tranh để trả lời thành câu.' : 'Đọc đúng câu, đoạn, toàn bài; hiểu một số từ ngữ.')
        : (isTv
            ? 'Đọc, tìm hiểu và nắm vững kiến thức trọng tâm của bài học.'
            : `Quan sát tranh tình huống, thao tác trực quan để hình thành kiến thức trọng tâm bài "${title}".`);

      const hasAnyExpContent = Boolean(
        String(p?.activities?.exploration?.procedure || '').trim() ||
        String(p?.explorationProcedure || '').trim() ||
        (!Array.isArray(rawClean.periods) || rawClean.periods.length <= 1 ? String(rawClean.explorationProcedure || '').trim() : '')
      );
      const shouldOmitExploration = !isTv1 && (pIsPracticeOnly || (!hasAnyExpContent && p?.explorationProcedure !== undefined && String(p?.explorationProcedure).trim() === ''));

      let exploration: LessonPlanActivity | undefined = undefined;
      if (!shouldOmitExploration) {
        exploration = extractActivityData(
          p,
          'exploration',
          defaultExpName,
          defaultExpTime,
          defaultExpGoal
        );
        exploration.goal = sanitizeSubjectGoal(subject, title, 'exploration', exploration.goal, defaultExpGoal);
        exploration.name = sanitizeSubjectActName(subject, 'exploration', exploration.name, defaultExpName);
      }
      if (exploration && isTv1 && pIdx === 2 && (!exploration.procedure || exploration.procedure.includes('Khởi động') || exploration.procedure.length < 150)) {
        exploration.name = '2. Hoạt động khám phá và trả lời câu hỏi (15 phút)';
        exploration.time = '15 phút';
        exploration.goal = 'Hiểu bài; biết dựa vào văn bản, tranh để trả lời thành câu.';
        exploration.procedure = `- HS đọc thầm lại bài, quan sát tranh, trao đổi nhóm đôi các câu hỏi ở mục 3 SGK của bài đọc "${title}". Mỗi HS đều có lượt hỏi và trả lời.
- GV nhắc HS tìm thông tin trong bài trước khi trả lời; hỗ trợ HS còn lúng túng bằng phần đầu câu.
- GV tổ chức chia sẻ lần lượt từng câu hỏi đọc hiểu:
  + GV nêu câu hỏi thứ nhất trong SGK; HS chỉ tranh hoặc chi tiết văn bản để trả lời.
  + Các bạn lắng nghe, bổ sung; GV thống nhất ý.
  + GV tiếp tục trao đổi các câu hỏi tiếp theo; khuyến khích HS trả lời đủ ý, rõ lời; chấp nhận cách diễn đạt khác đúng nội dung.
- GV nêu tình huống liên hệ thực tế gắn với bài học "${title}"; tất cả HS suy nghĩ, chia sẻ lời khuyên với bạn bên cạnh; một số HS chia sẻ trước lớp.
- GV quan sát lượt tham gia, khả năng tìm thông tin, trả lời đúng ý và lắng nghe bạn để nhận xét, hỗ trợ kịp thời.
- GV chốt nội dung cốt lõi của bài đọc và ý nghĩa giáo dục.`;
        exploration.teacherActions = '- Hướng dẫn học sinh đọc thầm, tổ chức chia sẻ câu hỏi đọc hiểu mục 3, nêu tình huống và chốt bài học.';
        exploration.studentActions = '+ Đọc thầm bài đọc, làm việc nhóm đôi, chỉ tranh trả lời câu hỏi và tham gia giải quyết tình huống.';
        exploration.expectedOutput = 'Học sinh hiểu bài, biết dựa vào văn bản và tranh để trả lời thành câu các câu hỏi đọc hiểu.';
        exploration.questionsAndAnswers = undefined;
        exploration.differentiatedQuestions = undefined;
        exploration.assessmentAndConsolidation = 'Giáo viên quan sát, nhận xét và chốt nội dung cốt lõi của bài đọc.';
      }

      const defaultPracName = isTv1
        ? (pIdx === 2 ? '3. Hoạt động luyện tập và viết câu trả lời (14 phút)' : '3. Hoạt động củng cố và kết nối')
        : 'Hoạt động Luyện tập, thực hành';
      const defaultPracTime = isTv1
        ? (pIdx === 2 ? '14 phút' : '3 phút')
        : (isTv2
            ? (pIdx === 2 ? 'Khoảng 12 - 13 phút' : 'Khoảng 10 phút')
            : (pIsPracticeOnly ? 'Khoảng 25 phút' : 'Khoảng 13 phút'));
      const defaultPracGoal = isTv1
        ? (pIdx === 2
            ? 'Viết đúng câu trả lời; chú ý viết hoa và dấu câu.'
            : 'Đọc lại một số từ khó; chia sẻ một thông tin nhớ được sau khi đọc và kết nối nhiệm vụ tìm hiểu bài ở Tiết 2.')
        : (isTv
            ? 'Rèn luyện kĩ năng đọc, viết và hoàn thành bài tập trong SGK.'
            : `Thực hành giải quyết đầy đủ các bài tập trong SGK của ${pTitle}.`);

      const practice = extractActivityData(
        p,
        'practice',
        defaultPracName,
        defaultPracTime,
        defaultPracGoal
      );
      practice.goal = sanitizeSubjectGoal(subject, title, 'practice', practice.goal, defaultPracGoal);
      practice.name = sanitizeSubjectActName(subject, 'practice', practice.name, defaultPracName);
      if (!isTv1) {
        const minsMatch = String(practice.time || '').match(/(\d+)/);
        const mins = minsMatch ? Number(minsMatch[1]) : 0;
        if (mins > 0 && mins < 10) {
          practice.time = defaultPracTime;
        }
      }

      if (isTv1 && pIdx === 1 && (!practice.procedure || practice.procedure.includes('thi đọc bài') || practice.procedure.includes('bảng con'))) {
        practice.procedure = `- GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc.\n- GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.`;
        practice.teacherActions = '- Chỉ một số từ khó để HS đọc lại; nhận xét việc luyện đọc và kết nối sang Tiết 2.';
        practice.studentActions = '+ Đọc lại từ khó theo chỉ định; chia sẻ một thông tin nhớ được sau khi đọc.';
        practice.questionsAndAnswers = undefined;
        practice.differentiatedQuestions = undefined;
        practice.assessmentAndConsolidation = 'Giáo viên nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.';
      }

      if (isTv1 && pIdx === 2 && (!practice.procedure || practice.procedure.includes('Vở tập viết') || practice.procedure.includes('nghe - viết'))) {
        practice.name = '3. Hoạt động luyện tập và viết câu trả lời (14 phút)';
        practice.time = '14 phút';
        practice.goal = 'Viết đúng câu trả lời; chú ý viết hoa và dấu câu.';
        practice.procedure = `- HS đọc yêu cầu mục 4 và phần đầu câu trong SGK của bài đọc "${title}".
- HS nhắc lại câu trả lời; GV ghi mẫu câu hoàn chỉnh lên bảng.
- GV cùng HS nhận xét: Viết hoa chữ cái đầu câu, đặt các dấu câu phù hợp (dấu phẩy, dấu chấm).
- HS đọc lại câu, xác định tiếng/từ dễ viết sai chính tả; viết bảng con khi cần.
- HS viết câu vào vở.
- GV quan sát tư thế ngồi, cách cầm bút, khoảng cách giữa các chữ; hỗ trợ HS viết chậm.
- HS tự đọc, kiểm tra đủ từ, chữ viết hoa, dấu câu; đổi vở theo cặp, chỉ vị trí bạn cần xem lại rồi tự sửa bài của mình.
- GV nhận xét một số bài, nêu điểm làm được và việc cần điều chỉnh.
- GV chốt: Câu trả lời cần đúng nội dung, đủ ý; khi viết chú ý chữ viết hoa và dấu câu.`;
        practice.teacherActions = '- Ghi mẫu câu, hướng dẫn học sinh nhận xét quy tắc viết hoa và dấu câu, quan sát hỗ trợ HS viết chậm.';
        practice.studentActions = '+ Đọc yêu cầu, nhắc lại câu trả lời, nhận diện chữ dễ sai, thực hành viết vào vở và đổi vở soát lỗi theo cặp.';
        practice.assessmentAndConsolidation = 'Giáo viên nhận xét một số bài, nêu điểm làm được và việc cần điều chỉnh; chốt quy tắc viết câu.';
      }

      // Tiết 1 của Tiếng Việt 1 Tập 2 KHÔNG CÓ hoạt động vận dụng (kết thúc ở Hoạt động củng cố và kết nối 3 phút).
      // Hoạt động vận dụng chỉ có ở Tiết 2.
      const emptyTv1Period1App: LessonPlanActivity = {
        name: '',
        time: '',
        goal: '',
        procedure: '',
        expectedOutput: '',
      };
      const defaultAppName = isTv1
        ? '* Hoạt động vận dụng và kết thúc buổi học (3 phút)'
        : 'Hoạt động Vận dụng, trải nghiệm';
      const defaultAppTime = isTv1 ? '3 phút' : 'Khoảng 5 phút';
      const defaultAppGoal = isTv1
        ? 'Vận dụng kiến thức bài học vào thực tế và kết thúc buổi học.'
        : (isTv
            ? 'Nói, nghe và vận dụng kiến thức bài đọc vào thực tế; củng cố cuối tiết.'
            : `Vận dụng kiến thức, kĩ năng bài "${title}" vào tình huống thực tế gần gũi.`);

      const hasPeriodAppContent = Boolean(
        String(p?.activities?.application?.procedure || '').trim() ||
        String(p?.applicationProcedure || '').trim() ||
        ((!Array.isArray(rawClean.periods) || rawClean.periods.length <= 1) ? String(rawClean.applicationProcedure || '').trim() : '')
      );
      const omitTv2Period1App = isTv2 && pIdx === 1 && !hasPeriodAppContent;

      const application = ((isTv1 && pIdx === 1) || omitTv2Period1App)
        ? emptyTv1Period1App
        : extractActivityData(
            p,
            'application',
            defaultAppName,
            defaultAppTime,
            defaultAppGoal
          );
      if (!((isTv1 && pIdx === 1) || omitTv2Period1App)) {
        application.goal = sanitizeSubjectGoal(subject, title, 'application', application.goal, defaultAppGoal);
        application.name = sanitizeSubjectActName(subject, 'application', application.name, defaultAppName);
      }

      const isPeriodShdc =
        String(subject).toLowerCase().includes('trải nghiệm') &&
        (isShdc ||
          (pIdx === 1 &&
            (String(pTitle).toLowerCase().includes('dưới cờ') ||
              String(pTitle).toLowerCase().includes('shdc') ||
              String(pTitle).toLowerCase().includes('khai giảng'))));

      const hasExistingValidShdcContent =
        Boolean(String(practice.procedure || '').trim()) &&
        !/căn cứ chủ đề sgk,\s*sgv để tổ chức linh hoạt|viết chi tiết lời dẫn/i.test(String(practice.procedure || ''));

      if (isPeriodShdc && !hasExistingValidShdcContent) {
        warmup.name = '1. Hoạt động 1: Nghi lễ chào cờ (5 phút)';
        warmup.time = '5 phút';
        warmup.goal = 'Thực hiện trang nghiêm nghi lễ chào cờ đầu tuần và ổn định tổ chức.';
        warmup.procedure = `- GV: Hướng dẫn HS tập trung, ổn định đội hình, giữ trật tự.\n+ HS: Xếp hàng ngay ngắn theo vị trí lớp.\n- Người phụ trách: Điều hành nghi lễ chào cờ theo quy định của nhà trường.\n+ HS: Thực hiện nghiêm túc nghi lễ chào cờ, hát Quốc ca và các nội dung phù hợp.`;

        if (exploration) {
          exploration.name = '2. Hoạt động 2: Nhận xét tuần qua và triển khai nhiệm vụ tuần mới (10 phút)';
          exploration.time = '10 phút';
          exploration.goal = 'Nắm bắt kết quả thi đua tuần qua và tiếp thu nhiệm vụ trọng tâm trong tuần mới.';
          exploration.procedure = `- Tổng phụ trách Đội hoặc Ban giám hiệu: Nhận xét nề nếp, học tập, vệ sinh, phong trào; tuyên dương và triển khai nhiệm vụ tuần mới.\n- GV: Nhắc nhở HS lắng nghe, thực hiện.\n+ HS: Lắng nghe, tiếp nhận nhiệm vụ.`;
        }

        practice.name = '3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút)';
        practice.time = '17 phút';
        practice.goal = `Khám phá và tham gia các hoạt động theo chủ đề "${title}" trong SGK/SGV.`;
        practice.procedure = `- Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu nội dung sinh hoạt theo chủ đề "${title}".\n- GV: Tổ chức hoạt động giao lưu, hỏi – đáp nhanh và trò chơi tập thể phù hợp lứa tuổi tại sân trường.\n+ HS: Chú ý lắng nghe, hào hứng giơ tay trả lời và tham gia hoạt động cùng các bạn.\n- GV chốt: Các con hãy ghi nhớ thông điệp của chủ đề "${title}" và thực hiện tốt mỗi ngày.`;

        application.name = '4. Hoạt động 4: Tổng kết và tiếp nối (3 phút)';
        application.time = '3 phút';
        application.goal = 'Đánh giá rút kinh nghiệm buổi sinh hoạt và chuẩn bị nhiệm vụ tiếp nối.';
        application.procedure = `- GV: Nhận xét, tuyên dương, giao nhiệm vụ vận dụng sau buổi sinh hoạt.\n+ HS: Lắng nghe, thực hiện nhiệm vụ, di chuyển về lớp an toàn.`;
      }

      let rawOrdered = Array.isArray(p.orderedActivities)
        ? p.orderedActivities
            .filter((a: any) => a && (a.name || a.procedure))
            .map((a: any) => ({
              name: normalizeVietnameseText(String(a.name || '').trim()),
              time: normalizeVietnameseText(String(a.time || '').trim()),
              goal: normalizeVietnameseText(String(a.goal || '').trim()),
              procedure: normalizeVietnameseText(String(a.procedure || '').trim()),
            }))
        : undefined;

      if (isTv2) {
        const cleanTv2Title = (nm: string, index0: number): string => {
          const trimmed = String(nm || '').trim();
          const subM = trimmed.match(/^(\d+)\.(\d+)\.\s*(.+)$/);
          if (subM) return `${subM[1]}.${subM[2]}. ${subM[3].trim()}`;
          const stripped = trimmed
            .replace(/^(?:\d+\.\s*)?Hoạt\s*động\s*\d+\s*[:.\-–]\s*/i, '')
            .replace(/^\d+\.\s*/, '')
            .trim();
          if (/mở đầu|khởi động/i.test(stripped)) return `${index0 + 1}. Hoạt động Mở đầu`;
          if (/hình thành kiến thức|khám phá|tìm hiểu/i.test(stripped)) return `${index0 + 1}. Hoạt động Hình thành kiến thức mới`;
          if (/luyện tập|thực hành/i.test(stripped)) return `${index0 + 1}. Hoạt động Luyện tập, thực hành`;
          if (/vận dụng|trải nghiệm|củng cố/i.test(stripped)) return `${index0 + 1}. Hoạt động Vận dụng, trải nghiệm`;
          return `${index0 + 1}. ${stripped || `Hoạt động ${index0 + 1}`}`;
        };

        const cleanTv2Proc = (proc: string): string => {
          return String(proc || '')
            .replace(/HS\s*dự\s*kiến\s*:/gi, 'HS:')
            .replace(/^\+\s*HS\s*:/gm, '- HS:')
            .replace(/(?:^|\n)\s*[-•*]?\s*Dự kiến sản phẩm\s*:[^\n]*/gi, '')
            .split('\n')
            .filter((line) => {
              const t = line.trim();
              if (!t) return false;
              if (/^(?:KẾ HOẠCH BÀI DẠY|MÔN\s*:\s*TIẾNG VIỆT|I\.\s*YÊU CẦU CẦN ĐẠT|II\.\s*ĐỒ DÙNG DẠY HỌC|III\.\s*HOẠT ĐỘNG DẠY HỌC|IV\.\s*ĐIỀU CHỈNH SAU BÀI DẠY)/i.test(t)) {
                return false;
              }
              if (/^\.{20,}$/.test(t)) return false;
              return true;
            })
            .join('\n')
            .trim();
        };

        if (!rawOrdered || rawOrdered.length === 0) {
          const synth: Array<{ name: string; time: string; goal: string; procedure: string }> = [];
          if (warmup?.procedure?.trim()) {
            synth.push({ name: warmup.name, time: warmup.time || '4 phút', goal: warmup.goal, procedure: warmup.procedure });
          }
          if (exploration?.procedure?.trim()) {
            synth.push({ name: exploration.name, time: exploration.time || (pIdx === 1 ? '21 phút' : '16 phút'), goal: exploration.goal, procedure: exploration.procedure });
          }
          if (practice?.procedure?.trim()) {
            synth.push({ name: practice.name, time: practice.time || (pIdx === 1 ? '10 phút' : '11 phút'), goal: practice.goal, procedure: practice.procedure });
          }
          if (application?.procedure?.trim()) {
            synth.push({ name: application.name, time: application.time || '4 phút', goal: application.goal, procedure: application.procedure });
          }
          if (synth.length > 0) {
            rawOrdered = synth;
          }
        }

        if (rawOrdered && rawOrdered.length > 0) {
          type Tv2OrdItem = { name: string; time: string; goal: string; procedure: string };
          let majorCounter = 0;
          rawOrdered = (rawOrdered as Tv2OrdItem[])
            .map((a: Tv2OrdItem) => ({
              ...a,
              procedure: cleanTv2Proc(a.procedure),
            }))
            .filter((a: Tv2OrdItem) => Boolean(a.procedure || a.goal))
            .map((a: Tv2OrdItem) => {
              const isSub = /^\d+\.\d+\./.test(a.name);
              const nextName = isSub ? a.name : cleanTv2Title(a.name, majorCounter++);
              let nextProc = a.procedure;
              let nextGoal = a.goal || `Thực hiện nhiệm vụ ${nextName.replace(/^\d+\.\s*/, '')}.`;
              if (/hình thành kiến thức|khám phá/i.test(nextName)) {
                const broadType = detectLessonTypeGrade2({ title, readingPassage: nextProc }).lessonType;
                const enriched = ensureDetailedTv2ExplorationProcedure({
                  procedure: nextProc,
                  goal: nextGoal,
                  lessonTitle: title,
                  lessonType: broadType,
                  periodIndex: pIdx,
                  isPoem: isTv2PoemLesson(title, nextProc),
                });
                if (enriched.enriched) {
                  nextProc = enriched.procedure;
                  nextGoal = enriched.goal;
                }
              }
              return {
                ...a,
                name: nextName,
                goal: nextGoal,
                procedure: nextProc,
              };
            });

          // Cân bằng thời gian trong tiết Tiếng Việt 2 đúng tổng 35 phút, không thẻ lẻ nào >= 30 phút
          if (rawOrdered.length >= 2) {
            const parseM = (s: string) => {
              const rm = String(s || '').match(/(\d+)\s*[-–]\s*(\d+)/);
              if (rm) return Math.round((Number(rm[1]) + Number(rm[2])) / 2);
              const sm = String(s || '').match(/(\d+)/);
              return sm ? Number(sm[1]) : 0;
            };
            const curMins = (rawOrdered as Tv2OrdItem[]).map((a: Tv2OrdItem) => parseM(a.time));
            const sumM = curMins.reduce((acc: number, m: number) => acc + m, 0);
            const hasLeak35 = curMins.some((m: number) => m >= 30 || m <= 1);
            if (hasLeak35 || sumM !== 35) {
              const weights = (rawOrdered as Tv2OrdItem[]).map((a: Tv2OrdItem, i: number) => {
                const nm = a.name.toLowerCase();
                if (/mở đầu|khởi động/i.test(nm)) return 4;
                if (/hình thành|khám phá|tìm hiểu/i.test(nm)) return pIdx === 1 ? 21 : 16;
                if (/luyện tập|thực hành/i.test(nm)) return pIdx === 1 && rawOrdered!.length === 3 ? 10 : 11;
                if (/vận dụng|trải nghiệm/i.test(nm)) return 4;
                return i === 0 ? 4 : i === 1 ? 18 : 9;
              });
              const baseW: number[] = !hasLeak35 && sumM >= 15 ? curMins : weights;
              const wTotal = baseW.reduce((s: number, w: number) => s + w, 0) || 1;
              const alloc = baseW.map((w: number) => Math.max(3, Math.round((w / wTotal) * 35)));
              let diff = 35 - alloc.reduce((s: number, m: number) => s + m, 0);
              const targetAdjustIdx = alloc.length >= 2 ? 1 : 0;
              alloc[targetAdjustIdx] = Math.max(3, alloc[targetAdjustIdx] + diff);
              rawOrdered = (rawOrdered as Tv2OrdItem[]).map((a: Tv2OrdItem, i: number) => ({
                ...a,
                time: `${alloc[i]} phút`,
              }));
            } else {
              rawOrdered = (rawOrdered as Tv2OrdItem[]).map((a: Tv2OrdItem, i: number) => ({
                ...a,
                time: `${curMins[i]} phút`,
              }));
            }
          }

          // Đồng bộ lại các slot activities từ rawOrdered đã chuẩn hóa của TV2
          const ordList = rawOrdered as Tv2OrdItem[];
          const wAct = ordList.find((a: Tv2OrdItem) => /mở đầu|khởi động/i.test(a.name)) || ordList[0];
          const eAct = ordList.find((a: Tv2OrdItem) => /hình thành|khám phá|tìm hiểu/i.test(a.name));
          const pAct = ordList.find((a: Tv2OrdItem) => /luyện tập|thực hành/i.test(a.name));
          const aAct = ordList.find((a: Tv2OrdItem) => /vận dụng|trải nghiệm|củng cố/i.test(a.name));
          if (wAct) {
            warmup.name = wAct.name;
            warmup.time = wAct.time;
            warmup.goal = wAct.goal;
            warmup.procedure = wAct.procedure;
          }
          if (eAct && exploration) {
            exploration.name = eAct.name;
            exploration.time = eAct.time;
            exploration.goal = eAct.goal;
            exploration.procedure = eAct.procedure;
          }
          if (pAct) {
            practice.name = pAct.name;
            practice.time = pAct.time;
            practice.goal = pAct.goal;
            practice.procedure = pAct.procedure;
          }
          if (aAct && application) {
            application.name = aAct.name;
            application.time = aAct.time;
            application.goal = aAct.goal;
            application.procedure = aAct.procedure;
          }
        }
      }

      if (
        (!rawOrdered || rawOrdered.length === 0) &&
        application &&
        isTv1 &&
        pIdx === 2 &&
        (!application.procedure || application.procedure.includes('chuẩn bị ăn cơm'))
      ) {
        application.name = '* Hoạt động vận dụng và kết thúc buổi học (3 phút)';
        application.time = '3 phút';
        application.goal = 'Vận dụng kiến thức bài học vào thực tế và kết thúc buổi học.';
        application.procedure = `- HS nói với bạn bên cạnh câu liên hệ thực tế phù hợp với chủ đề bài học "${title}".\n- Một số HS chia sẻ việc sẽ thực hiện ở nhà hoặc việc làm cụ thể gắn với bài học.\n- GV nhận xét; nhắc nhở HS vận dụng bài học vào đời sống hàng ngày và chuẩn bị cho buổi học tiếp theo.`;
        application.teacherActions = '- Gợi ý học sinh chia sẻ cùng bạn bên cạnh, nhận xét và dặn dò vận dụng thực tế.';
        application.studentActions = '+ Chia sẻ với bạn cùng bàn về việc làm thực tế, lắng nghe bạn và ghi nhớ dặn dò.';
        application.assessmentAndConsolidation = 'Giáo viên nhận xét tinh thần học tập của cả lớp, nhắc nhở giữ thói quen tốt và chuẩn bị bài sau.';
      }

      return {
        periodIndex: pIdx,
        periodPPCT: pPPCT,
        periodTitle: pTitle,
        duration: pDur,
        focusContent: p.focusContent ? normalizeVietnameseText(p.focusContent) : undefined,
        activities: {
          warmup,
          exploration,
          practice,
          application,
        },
        orderedActivities: rawOrdered && rawOrdered.length > 0 ? rawOrdered : undefined,
        realLifeConnection: (isHdtnShcd || isGrade1Shl) ? undefined : p.realLifeConnection,
        postLessonReflection: (isShdc || isHdtnShcd)
          ? '...................................................................................................................\n...................................................................................................................'
          : isGrade1Shl
          ? `${'.'.repeat(105)}\n${'.'.repeat(105)}`
          : isTv1
          ? '................................................................................................................................................\n................................................................................................................................................'
          : (p.reflection || p.postLessonReflection || '........................................................................................................'),
      };
    });
  }

  // Root Activities
  // Nếu có periods và currentPeriodIndex hợp lệ, ưu tiên tìm đúng period theo periodIndex
  const activePeriodSource =
    (periods && periods.find((p) => Number(p.periodIndex) === Number(currentPeriodIndex))) ||
    (periods && periods[currentPeriodIndex - 1]) ||
    (periods && periods[0]) ||
    rawClean;

  const activePeriodTitle = (activePeriodSource as any)?.periodTitle || '';
  const rootIsPracticeOnly = isPracticeOnlyLesson(subject, title, activePeriodTitle, (activePeriodSource as any)?.lessonPhase);

  const defaultRootWarmupGoal = rootIsPracticeOnly
    ? 'Tạo không khí vui tươi, ôn lại kiến thức đã học để kết nối vào tiết luyện tập.'
    : (isTv1 ? 'Huy động trải nghiệm về bài đọc, tạo hứng thú với bài đọc.' : 'Tạo tâm thế tích cực, kết nối vào bài học.');

  let rootWarmup = extractActivityData(
    activePeriodSource,
    'warmup',
    isTv1 ? '1. Hoạt động mở đầu (5 phút)' : 'Hoạt động Mở đầu',
    'Khoảng 5 phút',
    defaultRootWarmupGoal
  );
  rootWarmup.goal = sanitizeSubjectGoal(subject, title, 'warmup', rootWarmup.goal, defaultRootWarmupGoal);
  rootWarmup.name = sanitizeSubjectActName(subject, 'warmup', rootWarmup.name, isTv1 ? '1. Hoạt động mở đầu (5 phút)' : 'Hoạt động Mở đầu');

  const isPeriod2Root = periods && currentPeriodIndex === 2;
  const activeNormalizedPeriod = periods && periods.length > 0
    ? (periods.find((p) => Number(p.periodIndex) === Number(currentPeriodIndex)) || periods[0])
    : undefined;
  const hasRootExpContent = Boolean(
    String((activePeriodSource as any)?.activities?.exploration?.procedure || '').trim() ||
    String((activePeriodSource as any)?.explorationProcedure || '').trim() ||
    String(rawClean.explorationProcedure || '').trim()
  );
  const omitRootExploration = !isTv1 && (
    rootIsPracticeOnly ||
    (activeNormalizedPeriod ? !activeNormalizedPeriod.activities?.exploration : (!hasRootExpContent && rawClean.explorationProcedure !== undefined && String(rawClean.explorationProcedure).trim() === ''))
  );

  const defaultRootExpGoal = isTv1
    ? (isPeriod2Root ? 'Hiểu bài; biết dựa vào văn bản, tranh để trả lời thành câu.' : 'Đọc đúng câu, đoạn, toàn bài; hiểu một số từ ngữ.')
    : `Quan sát tranh tình huống, thao tác trực quan để hình thành kiến thức trọng tâm bài "${title}".`;

  let rootExploration: LessonPlanActivity | undefined = undefined;
  if (!omitRootExploration) {
    rootExploration = extractActivityData(
      activePeriodSource,
      'exploration',
      isTv1
        ? (isPeriod2Root ? '2. Hoạt động khám phá và trả lời câu hỏi (15 phút)' : '2. Hoạt động Hình thành kiến thức mới')
        : 'Hoạt động Hình thành kiến thức mới',
      isTv1 ? (isPeriod2Root ? '15 phút' : 'Khoảng 27 phút') : 'Khoảng 12 - 15 phút',
      defaultRootExpGoal
    );
    rootExploration.goal = sanitizeSubjectGoal(subject, title, 'exploration', rootExploration.goal, defaultRootExpGoal);
    rootExploration.name = sanitizeSubjectActName(subject, 'exploration', rootExploration.name, isTv1 ? '2. Hoạt động Hình thành kiến thức mới' : 'Hoạt động Hình thành kiến thức mới');
  }

  const isPeriod1Root = !periods || currentPeriodIndex === 1;
  const defaultRootPracGoal = (isTv1 && isPeriod1Root)
    ? 'Đọc lại một số từ khó; chia sẻ một thông tin nhớ được sau khi đọc và kết nối nhiệm vụ tìm hiểu bài ở Tiết 2.'
    : `Thực hành giải quyết đầy đủ các bài tập trong SGK của bài "${title}".`;

  let rootPractice = extractActivityData(
    activePeriodSource,
    'practice',
    (isTv1 && isPeriod1Root) ? '3. Hoạt động củng cố và kết nối' : 'Hoạt động Luyện tập, thực hành',
    (isTv1 && isPeriod1Root) ? '3 phút' : (rootIsPracticeOnly ? 'Khoảng 25 phút' : 'Khoảng 13 phút'),
    defaultRootPracGoal
  );
  rootPractice.goal = sanitizeSubjectGoal(subject, title, 'practice', rootPractice.goal, defaultRootPracGoal);
  rootPractice.name = sanitizeSubjectActName(subject, 'practice', rootPractice.name, (isTv1 && isPeriod1Root) ? '3. Hoạt động củng cố và kết nối' : 'Hoạt động Luyện tập, thực hành');

  if (isTv1 && isPeriod1Root && (!rootPractice.procedure || rootPractice.procedure.includes('thi đọc bài') || rootPractice.procedure.includes('bảng con'))) {
    rootPractice.procedure = `- GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc.\n- GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.`;
    rootPractice.teacherActions = '- Chỉ một số từ khó để HS đọc lại; nhận xét việc luyện đọc và kết nối sang Tiết 2.';
    rootPractice.studentActions = '+ Đọc lại từ khó theo chỉ định; chia sẻ một thông tin nhớ được sau khi đọc.';
    rootPractice.questionsAndAnswers = undefined;
    rootPractice.differentiatedQuestions = undefined;
    rootPractice.assessmentAndConsolidation = 'Giáo viên nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.';
  }

  const hasRootAppContent = Boolean(
    String((activePeriodSource as any)?.activities?.application?.procedure || '').trim() ||
    String((activePeriodSource as any)?.applicationProcedure || '').trim() ||
    String(rawClean.applicationProcedure || '').trim()
  );
  const omitTv2RootApp = isTv2 && isPeriod1Root && (
    activeNormalizedPeriod
      ? !(activeNormalizedPeriod.activities?.application?.procedure || '').trim()
      : !hasRootAppContent
  );

  const defaultRootAppGoal = `Vận dụng kiến thức, kĩ năng bài "${title}" vào tình huống thực tế gần gũi.`;
  let rootApplication: LessonPlanActivity = ((isTv1 && isPeriod1Root) || omitTv2RootApp)
    ? { name: '', time: '', goal: '', procedure: '', expectedOutput: '' }
    : extractActivityData(
        activePeriodSource,
        'application',
        'Hoạt động Vận dụng, trải nghiệm',
        'Khoảng 5 phút',
        defaultRootAppGoal
      );
  if (!((isTv1 && isPeriod1Root) || omitTv2RootApp)) {
    rootApplication.goal = sanitizeSubjectGoal(subject, title, 'application', rootApplication.goal, defaultRootAppGoal);
    rootApplication.name = sanitizeSubjectActName(subject, 'application', rootApplication.name, 'Hoạt động Vận dụng, trải nghiệm');
  }

  // Đồng bộ hai chiều: Nếu root có procedure mà period tương ứng chưa có, hoặc ngược lại, hợp nhất nội dung
  if (periods && periods.length > 0) {
    const pActive = periods.find((p) => Number(p.periodIndex) === Number(currentPeriodIndex)) || periods[0];
    if (!pActive.activities.warmup.procedure && rootWarmup.procedure) pActive.activities.warmup.procedure = rootWarmup.procedure;
    if (pActive.activities.exploration && rootExploration && !pActive.activities.exploration.procedure && rootExploration.procedure) {
      pActive.activities.exploration.procedure = rootExploration.procedure;
    }
    if (!pActive.activities.practice.procedure && rootPractice.procedure) pActive.activities.practice.procedure = rootPractice.procedure;
    if (pActive.activities.application && rootApplication && !pActive.activities.application.procedure && rootApplication.procedure) {
      pActive.activities.application.procedure = rootApplication.procedure;
    }

    if (!rootWarmup.procedure && pActive.activities.warmup.procedure) rootWarmup.procedure = pActive.activities.warmup.procedure;
    if (rootExploration && pActive.activities.exploration && !rootExploration.procedure && pActive.activities.exploration.procedure) {
      rootExploration.procedure = pActive.activities.exploration.procedure;
    }
    if (!rootPractice.procedure && pActive.activities.practice.procedure) rootPractice.procedure = pActive.activities.practice.procedure;
    if (pActive.activities.application && rootApplication && !rootApplication.procedure && pActive.activities.application.procedure) {
      rootApplication.procedure = pActive.activities.application.procedure;
    }
  }

  let rootOrderedActivities: LessonPlanActivity[] | undefined = undefined;

  if (isShdc) {
    const isKg = week === 1 || /khai\s*giảng/i.test(title);
    const filterShdcProc = (lines: string[]) => {
      if (hasHsktRequest) return lines.join('\n');
      return lines.filter((l) => !/^[-–•*+]?\s*(?:HSKT\b|Học sinh khuyết tật\b)/i.test(l.trim())).join('\n');
    };
    const filterShdcProcStr = (procStr: string) => filterShdcProc(String(procStr || '').split('\n'));

    const existingOrdered =
      (Array.isArray(rawClean.orderedActivities) && rawClean.orderedActivities.length >= 4
        ? rawClean.orderedActivities
        : Array.isArray(periods?.[0]?.orderedActivities) && periods[0].orderedActivities.length >= 4
        ? periods[0].orderedActivities
        : null);

    const existingAct3Proc = String(existingOrdered?.[2]?.procedure || rootPractice?.procedure || '');
    const hasRichServerShdc =
      Boolean(existingOrdered && existingOrdered.length >= 4) &&
      existingAct3Proc.trim().length > 40 &&
      !/căn cứ chủ đề sgk,\s*sgv để tổ chức linh hoạt|viết chi tiết lời dẫn/i.test(existingAct3Proc);

    if (hasRichServerShdc && existingOrdered) {
      const cleanedOrdered: LessonPlanActivity[] = existingOrdered.map((a: any, i: number) => ({
        name: normalizeVietnameseText(String(a.name || `Hoạt động ${i + 1}`)),
        time: normalizeVietnameseText(String(a.time || '')),
        goal: normalizeVietnameseText(String(a.goal || '')),
        expectedOutput: normalizeVietnameseText(String(a.expectedOutput || '')),
        procedure: filterShdcProcStr(normalizeVietnameseText(String(a.procedure || ''))),
      }));
      rootWarmup = cleanedOrdered[0];
      rootExploration = cleanedOrdered[1];
      rootPractice = cleanedOrdered[2];
      rootApplication = cleanedOrdered[3];
      rootOrderedActivities = cleanedOrdered;
    } else if (isKg && grade === 1) {
      const act1: LessonPlanActivity = {
        name: '1. Hoạt động 1: Lễ đón học sinh lớp 1 (7 phút)',
        time: '7 phút',
        goal: 'HS cảm nhận được sự quan tâm, yêu thương của thầy cô và các anh chị; Mạnh dạn, tự tin khi tham gia hoạt động tập thể.',
        expectedOutput: 'Học sinh lớp 1 tự tin, vui tươi bước vào sân trường trong tiếng vỗ tay chào đón của toàn trường.',
        procedure: filterShdcProc([
          '– GV: Hướng dẫn HS tập trung tại vị trí quy định, kiểm tra trang phục, sắp xếp đội hình và nhắc nhở HS giữ trật tự.',
          '+ HS: Tập trung, xếp hàng ngay ngắn theo hướng dẫn của GV.',
          '– GV: Động viên HS giữ tâm thế vui vẻ, tự tin khi tham gia lễ đón học sinh lớp 1.',
          '– GV: Phối hợp với người dẫn chương trình và các anh chị lớp trên hướng dẫn HS di chuyển vào sân trường trong tiếng nhạc chào mừng.',
          '+ HS: Cầm cờ, hoa, di chuyển theo hàng, vẫy tay chào thầy cô và các anh chị.',
          '– HS toàn trường: Vỗ tay chào đón các bạn học sinh lớp 1.',
          '– GV: Hướng dẫn HS về vị trí của lớp, ổn định đội hình.',
          '+ HS: Di chuyển về vị trí, ngồi ngay ngắn và chuẩn bị tham gia buổi lễ.',
          '– GV hỏi: Các con cảm thấy thế nào khi được thầy cô và các anh chị chào đón?',
          '+ HS: Con cảm thấy rất vui; con thích đến trường; con rất háo hức khi vào lớp 1.',
          '– GV chốt: Hôm nay, các con được chào đón trở thành học sinh lớp 1 trong tình yêu thương của thầy cô và các anh chị.',
          '– HSKT: Cầm cờ, vẫy tay chào và di chuyển cùng các bạn theo hướng dẫn của GV.',
        ]),
      };

      const act2: LessonPlanActivity = {
        name: '2. Hoạt động 2: Phần lễ (15 phút)',
        time: '15 phút',
        goal: 'HS nhận biết được ý nghĩa của lễ khai giảng; Tham gia nghi lễ chào cờ nghiêm túc, có ý thức giữ gìn trật tự và lắng nghe.',
        expectedOutput: 'Học sinh thực hiện nghi lễ chào cờ trang nghiêm và chú ý lắng nghe các nội dung phần lễ.',
        procedure: filterShdcProc([
          'Thực hiện nghi lễ chào cờ',
          '– Tổng phụ trách Đội: Điều hành nghi lễ chào cờ theo chương trình của nhà trường.',
          '– GV: Hướng dẫn HS đứng nghiêm, hướng về Quốc kì, giữ trật tự trong khi thực hiện nghi lễ.',
          '+ HS: Đứng nghiêm, hướng về Quốc kì, hát Quốc ca và tham gia các nội dung nghi thức phù hợp.',
          '– GV: Quan sát, nhắc nhở và hỗ trợ HS lớp 1 thực hiện đúng yêu cầu.',
          'Tham dự lễ khai giảng',
          '– Người dẫn chương trình: Tuyên bố lí do, giới thiệu đại biểu tham dự lễ khai giảng.',
          '+ HS: Lắng nghe, vỗ tay chào mừng đại biểu.',
          '– Đại diện được phân công: Đọc thư chúc mừng năm học mới theo chương trình của nhà trường.',
          '+ HS: Chú ý lắng nghe.',
          '– Hiệu trưởng: Phát biểu khai giảng và đánh trống khai trường.',
          '+ HS: Lắng nghe, vỗ tay hưởng ứng khi tiếng trống khai trường vang lên.',
          '– Đại diện GV và HS: Phát biểu hưởng ứng thi đua năm học mới theo chương trình đã chuẩn bị.',
          '+ HS: Lắng nghe, hưởng ứng và thể hiện quyết tâm học tập, rèn luyện.',
          '– GV: Khuyến khích HS thực hiện những việc làm tốt trong năm học mới như đi học đúng giờ, chăm chỉ học tập, lễ phép với thầy cô và đoàn kết với bạn bè.',
          '– GV chốt: Lễ khai giảng đánh dấu sự bắt đầu của năm học mới, các con hãy chăm ngoan, chăm chỉ học tập và yêu thương bạn bè.',
          '– HSKT: Nhận biết Quốc kì, đứng chào cờ và vỗ tay cùng các bạn.',
        ]),
      };

      const act3: LessonPlanActivity = {
        name: '3. Hoạt động 3: Phần hội (10 phút)',
        time: '10 phút',
        goal: 'Tạo không khí vui tươi, phấn khởi trong ngày đầu năm học; HS mạnh dạn tham gia văn nghệ, trò chơi và các hoạt động tập thể.',
        expectedOutput: 'Học sinh hào hứng theo dõi văn nghệ và tích cực tham gia trò chơi tập thể.',
        procedure: filterShdcProc([
          'Tham gia văn nghệ chào mừng',
          '– Người dẫn chương trình: Giới thiệu các tiết mục văn nghệ chào mừng năm học mới.',
          '+ HS: Quan sát, thưởng thức các tiết mục văn nghệ và vỗ tay cổ vũ.',
          '– GV: Khuyến khích HS hát hoặc vận động theo nhạc phù hợp với chương trình.',
          '+ HS: Hào hứng tham gia, thể hiện niềm vui trong ngày khai giảng.',
          'Trò chơi tập thể: Làm theo hiệu lệnh',
          '– GV hoặc Tổng phụ trách Đội: Giới thiệu trò chơi, hướng dẫn HS thực hiện các động tác đơn giản tại vị trí của mình.',
          '– GV: Nêu cách chơi: Khi nghe hiệu lệnh, HS thực hiện động tác tương ứng như vỗ tay, giơ hai tay, vẫy tay hoặc mỉm cười.',
          '+ HS: Lắng nghe và thực hiện theo hiệu lệnh.',
          '– GV: Tổ chức cho HS chơi thử, sau đó tăng dần nhịp độ phù hợp.',
          '+ HS: Tích cực tham gia trò chơi cùng các bạn.',
          '– GV: Nhận xét, tuyên dương tinh thần tham gia của HS.',
          '– GV chốt: Cùng nhau vui chơi, ca hát giúp các con thêm yêu trường, yêu lớp và gần gũi với bạn bè.',
          '– HSKT: Vỗ tay, giơ tay hoặc vẫy tay theo hiệu lệnh đơn giản của GV.',
        ]),
      };

      const act4: LessonPlanActivity = {
        name: '4. Hoạt động 4: Bế mạc lễ khai giảng (3 phút)',
        time: '3 phút',
        goal: 'HS biết thực hiện các yêu cầu khi kết thúc hoạt động tập thể; Có ý thức giữ gìn vệ sinh, trật tự và an toàn khi di chuyển.',
        expectedOutput: 'Học sinh thu dọn đồ dùng, xếp hàng ngay ngắn di chuyển về lớp an toàn.',
        procedure: filterShdcProc([
          '– Đại diện Ban giám hiệu: Phát biểu cảm ơn và tuyên bố bế mạc lễ khai giảng.',
          '+ HS: Lắng nghe, vỗ tay.',
          '– GV: Nhận xét tinh thần, thái độ và ý thức tham gia lễ khai giảng của HS; tuyên dương những HS thực hiện tốt.',
          '– GV: Nhắc nhở HS giữ gìn vệ sinh khu vực tập trung, thu dọn đồ dùng cá nhân.',
          '+ HS: Thu dọn đồ dùng, giữ vệ sinh chung.',
          '– GV: Hướng dẫn HS xếp hàng, di chuyển về lớp hoặc nghỉ theo kế hoạch của nhà trường.',
          '+ HS: Xếp hàng ngay ngắn, di chuyển an toàn, không chen lấn, xô đẩy.',
          '– GV chốt: Các con hãy giữ niềm vui của ngày khai giảng và cố gắng thực hiện thật tốt nhiệm vụ học tập trong năm học mới.',
          '– HSKT: Xếp hàng và di chuyển cùng các bạn với sự hỗ trợ của GV.',
        ]),
      };

      rootWarmup = act1;
      rootExploration = act2;
      rootPractice = act3;
      rootApplication = act4;
      rootOrderedActivities = [act1, act2, act3, act4];
    } else if (isKg && grade >= 2) {
      const act1: LessonPlanActivity = {
        name: '1. Hoạt động 1: Chào đón học sinh lớp 1 và ổn định đội hình khai giảng (7 phút)',
        time: '7 phút',
        goal: `HS lớp ${grade} thể hiện tinh thần thân thiện, gương mẫu chào đón các em học sinh lớp 1; giữ nề nếp, trật tự khi tham gia lễ khai giảng toàn trường.`,
        expectedOutput: `Học sinh lớp ${grade} xếp hàng ngay ngắn, vẫy cờ hoa và vỗ tay chào đón học sinh lớp 1.`,
        procedure: filterShdcProc([
          `– GV: Hướng dẫn HS lớp ${grade} tập trung đúng vị trí quy định của lớp trên sân trường, kiểm tra đồng phục, sắp xếp hàng ngũ ngay ngắn.`,
          '+ HS: Xếp hàng ngay ngắn, giữ trật tự và chuẩn bị cờ, hoa chào mừng theo hướng dẫn của GV.',
          `– GV: Nhắc nhở các em thể hiện vai trò anh chị lớp ${grade} thân thiện, vui tươi chào đón các em học sinh lớp 1.`,
          '– Người dẫn chương trình: Tổ chức lễ đón học sinh lớp 1 bước vào năm học mới.',
          '+ HS: Cầm cờ, hoa vẫy chào và vỗ tay nồng nhiệt chào đón các em học sinh lớp 1.',
          `– GV hỏi: Khi chào đón các em học sinh lớp 1 và bắt đầu năm học mới ở lớp ${grade}, các em cảm thấy thế nào?`,
          `+ HS: Em rất vui và tự hào vì được làm anh/chị lớp ${grade}; em hào hứng bước vào năm học mới cùng thầy cô và bạn bè ạ.`,
          `– GV chốt: Hôm nay, thầy cô và các em lớp ${grade} cùng hân hoan chào đón các em học sinh lớp 1, chính thức mở đầu năm học mới đầy niềm vui và quyết tâm.`,
          '– HSKT: Cầm cờ, vẫy tay chào và tham gia cùng các bạn dưới sự hướng dẫn của GV.',
        ]),
      };

      const act2: LessonPlanActivity = {
        name: '2. Hoạt động 2: Phần lễ (15 phút)',
        time: '15 phút',
        goal: `HS lớp ${grade} nhận biết ý nghĩa lễ khai giảng; thực hiện nghi lễ chào cờ trang nghiêm và lắng nghe các nội dung phần lễ.`,
        expectedOutput: 'Học sinh thực hiện nghi lễ chào cờ nghiêm túc và chú ý lắng nghe phần lễ.',
        procedure: filterShdcProc([
          'Thực hiện nghi lễ chào cờ',
          '– Tổng phụ trách Đội: Điều hành nghi lễ chào cờ theo quy định của nhà trường.',
          `– GV: Hướng dẫn HS lớp ${grade} đứng nghiêm, hướng về Quốc kì, hát Quốc ca${grade >= 4 ? ' và Đội ca' : ''} rõ ràng, trang nghiêm.`,
          '+ HS: Đứng nghiêm, hướng về Quốc kì và thực hiện nghi lễ chào cờ.',
          'Tham dự lễ khai giảng',
          '– Người dẫn chương trình: Tuyên bố lí do, giới thiệu đại biểu, đọc thư chúc mừng năm học mới.',
          '+ HS: Lắng nghe, vỗ tay chào mừng.',
          '– Hiệu trưởng: Đọc diễn văn khai giảng và đánh trống khai trường.',
          '+ HS: Lắng nghe, vỗ tay hưởng ứng khi tiếng trống khai trường vang lên.',
          `– GV chốt: Lễ khai giảng mở đầu năm học mới ở lớp ${grade}, các em hãy phát huy tinh thần tự giác, chăm học và gương mẫu với các em lớp dưới.`,
          '– HSKT: Nhận biết Quốc kì, đứng chào cờ và vỗ tay cùng các bạn.',
        ]),
      };

      const act3: LessonPlanActivity = {
        name: '3. Hoạt động 3: Phần hội (10 phút)',
        time: '10 phút',
        goal: `Tạo không khí vui tươi, phấn khởi; HS lớp ${grade} tích cực hưởng ứng văn nghệ và trò chơi tập thể.`,
        expectedOutput: 'Học sinh hào hứng cổ vũ văn nghệ và tham gia trò chơi tập thể.',
        procedure: filterShdcProc([
          'Tham gia văn nghệ chào mừng',
          '– Người dẫn chương trình: Giới thiệu các tiết mục văn nghệ chào mừng năm học mới.',
          '+ HS: Thưởng thức và vỗ tay cổ vũ.',
          'Trò chơi tập thể: Làm theo hiệu lệnh / Truyền tin đầu năm',
          `– Tổng phụ trách Đội hoặc GV: Tổ chức trò chơi tập thể tại chỗ phù hợp HS lớp ${grade}.`,
          '+ HS: Lắng nghe luật chơi và phối hợp thực hiện nhịp nhàng cùng cả lớp.',
          '– GV chốt: Cùng nhau vui chơi, ca hát giúp các em thêm yêu trường, yêu lớp và gắn bó với bạn bè.',
          '– HSKT: Vỗ tay hoặc thực hiện động tác đơn giản theo hướng dẫn của GV.',
        ]),
      };

      const act4: LessonPlanActivity = {
        name: '4. Hoạt động 4: Bế mạc lễ khai giảng (3 phút)',
        time: '3 phút',
        goal: `HS lớp ${grade} thực hiện nề nếp, giữ gìn vệ sinh và di chuyển về lớp an toàn.`,
        expectedOutput: 'Học sinh thu dọn đồ dùng, xếp hàng ngay ngắn di chuyển về lớp an toàn.',
        procedure: filterShdcProc([
          '– Đại diện Ban giám hiệu: Phát biểu cảm ơn và tuyên bố bế mạc lễ khai giảng.',
          '+ HS: Lắng nghe, vỗ tay.',
          `– GV: Nhận xét thái độ tham gia của HS lớp ${grade}; nhắc HS thu dọn ghế, cờ hoa và giữ vệ sinh chung.`,
          '+ HS: Thu dọn đồ dùng, xếp hàng ngay ngắn di chuyển về lớp an toàn.',
          `– GV chốt: Các em hãy giữ niềm vui ngày khai giảng để bước vào tuần học đầu tiên của lớp ${grade} thật tự tin và hiệu quả.`,
          '– HSKT: Xếp hàng và di chuyển cùng các bạn với sự hỗ trợ của GV.',
        ]),
      };

      rootWarmup = act1;
      rootExploration = act2;
      rootPractice = act3;
      rootApplication = act4;
      rootOrderedActivities = [act1, act2, act3, act4];
    } else if (isKg && grade >= 2) {
      const act1: LessonPlanActivity = {
        name: '1. Hoạt động 1: Chào đón học sinh lớp 1 và ổn định đội hình khai giảng (7 phút)',
        time: '7 phút',
        goal: `HS lớp ${grade} thể hiện tinh thần thân thiện, gương mẫu chào đón các em học sinh lớp 1; giữ nề nếp, trật tự khi tham gia lễ khai giảng toàn trường.`,
        expectedOutput: `Học sinh lớp ${grade} xếp hàng ngay ngắn, vẫy cờ hoa và vỗ tay chào đón học sinh lớp 1.`,
        procedure: filterShdcProc([
          `– GV: Hướng dẫn HS lớp ${grade} tập trung đúng vị trí quy định của lớp trên sân trường, kiểm tra đồng phục, sắp xếp hàng ngũ ngay ngắn.`,
          '+ HS: Xếp hàng ngay ngắn, giữ trật tự và chuẩn bị cờ, hoa chào mừng theo hướng dẫn của GV.',
          `– GV: Nhắc nhở các em thể hiện vai trò anh chị lớp ${grade} thân thiện, vui tươi chào đón các em học sinh lớp 1.`,
          '– Người dẫn chương trình: Tổ chức lễ đón học sinh lớp 1 bước vào năm học mới.',
          '+ HS: Cầm cờ, hoa vẫy chào và vỗ tay nồng nhiệt chào đón các em học sinh lớp 1.',
          `– GV hỏi: Khi chào đón các em học sinh lớp 1 và bắt đầu năm học mới ở lớp ${grade}, các em cảm thấy thế nào?`,
          `+ HS: Em rất vui và tự hào vì được làm anh/chị lớp ${grade}; em hào hứng bước vào năm học mới cùng thầy cô và bạn bè ạ.`,
          `– GV chốt: Hôm nay, thầy cô và các em lớp ${grade} cùng hân hoan chào đón các em học sinh lớp 1, chính thức mở đầu năm học mới đầy niềm vui và quyết tâm.`,
          '– HSKT: Cầm cờ, vẫy tay chào và tham gia cùng các bạn dưới sự hướng dẫn của GV.',
        ]),
      };

      const act2: LessonPlanActivity = {
        name: '2. Hoạt động 2: Phần lễ (15 phút)',
        time: '15 phút',
        goal: `HS lớp ${grade} nhận biết ý nghĩa lễ khai giảng; thực hiện nghi lễ chào cờ trang nghiêm và lắng nghe các nội dung phần lễ.`,
        expectedOutput: 'Học sinh thực hiện nghi lễ chào cờ nghiêm túc và chú ý lắng nghe phần lễ.',
        procedure: filterShdcProc([
          'Thực hiện nghi lễ chào cờ',
          '– Tổng phụ trách Đội: Điều hành nghi lễ chào cờ theo quy định của nhà trường.',
          `– GV: Hướng dẫn HS lớp ${grade} đứng nghiêm, hướng về Quốc kì, hát Quốc ca${grade >= 4 ? ' và Đội ca' : ''} rõ ràng, trang nghiêm.`,
          '+ HS: Đứng nghiêm, hướng về Quốc kì và thực hiện nghi lễ chào cờ.',
          'Tham dự lễ khai giảng',
          '– Người dẫn chương trình: Tuyên bố lí do, giới thiệu đại biểu, đọc thư chúc mừng năm học mới.',
          '+ HS: Lắng nghe, vỗ tay chào mừng.',
          '– Hiệu trưởng: Đọc diễn văn khai giảng và đánh trống khai trường.',
          '+ HS: Lắng nghe, vỗ tay hưởng ứng khi tiếng trống khai trường vang lên.',
          `– GV chốt: Lễ khai giảng mở đầu năm học mới ở lớp ${grade}, các em hãy phát huy tinh thần tự giác, chăm học và gương mẫu với các em lớp dưới.`,
          '– HSKT: Nhận biết Quốc kì, đứng chào cờ và vỗ tay cùng các bạn.',
        ]),
      };

      const act3: LessonPlanActivity = {
        name: '3. Hoạt động 3: Phần hội (10 phút)',
        time: '10 phút',
        goal: `Tạo không khí vui tươi, phấn khởi; HS lớp ${grade} tích cực hưởng ứng văn nghệ và trò chơi tập thể.`,
        expectedOutput: 'Học sinh hào hứng cổ vũ văn nghệ và tham gia trò chơi tập thể.',
        procedure: filterShdcProc([
          'Tham gia văn nghệ chào mừng',
          '– Người dẫn chương trình: Giới thiệu các tiết mục văn nghệ chào mừng năm học mới.',
          '+ HS: Thưởng thức và vỗ tay cổ vũ.',
          'Trò chơi tập thể: Làm theo hiệu lệnh / Truyền tin đầu năm',
          `– Tổng phụ trách Đội hoặc GV: Tổ chức trò chơi tập thể tại chỗ phù hợp HS lớp ${grade}.`,
          '+ HS: Lắng nghe luật chơi và phối hợp thực hiện nhịp nhàng cùng cả lớp.',
          '– GV chốt: Cùng nhau vui chơi, ca hát giúp các em thêm yêu trường, yêu lớp và gắn bó với bạn bè.',
          '– HSKT: Vỗ tay hoặc thực hiện động tác đơn giản theo hướng dẫn của GV.',
        ]),
      };

      const act4: LessonPlanActivity = {
        name: '4. Hoạt động 4: Bế mạc lễ khai giảng (3 phút)',
        time: '3 phút',
        goal: `HS lớp ${grade} thực hiện nề nếp, giữ gìn vệ sinh và di chuyển về lớp an toàn.`,
        expectedOutput: 'Học sinh thu dọn đồ dùng, xếp hàng ngay ngắn di chuyển về lớp an toàn.',
        procedure: filterShdcProc([
          '– Đại diện Ban giám hiệu: Phát biểu cảm ơn và tuyên bố bế mạc lễ khai giảng.',
          '+ HS: Lắng nghe, vỗ tay.',
          `– GV: Nhận xét thái độ tham gia của HS lớp ${grade}; nhắc HS thu dọn ghế, cờ hoa và giữ vệ sinh chung.`,
          '+ HS: Thu dọn đồ dùng, xếp hàng ngay ngắn di chuyển về lớp an toàn.',
          `– GV chốt: Các em hãy giữ niềm vui ngày khai giảng để bước vào tuần học đầu tiên của lớp ${grade} thật tự tin và hiệu quả.`,
          '– HSKT: Xếp hàng và di chuyển cùng các bạn với sự hỗ trợ của GV.',
        ]),
      };

      rootWarmup = act1;
      rootExploration = act2;
      rootPractice = act3;
      rootApplication = act4;
      rootOrderedActivities = [act1, act2, act3, act4];
    } else {
      const cleanTopicName = title
        .replace(/^sinh hoạt dưới cờ\s*[:–-]?\s*/i, '')
        .replace(/^tuần\s*\d+\s*[:–-]?\s*/i, '')
        .trim() || `Chủ đề tuần ${week}`;

      const act1: LessonPlanActivity = {
        name: '1. Hoạt động 1: Nghi lễ chào cờ (5 phút)',
        time: '5 phút',
        goal: 'Thực hiện trang nghiêm nghi lễ chào cờ đầu tuần và ổn định nề nếp tập trung toàn trường.',
        expectedOutput: 'Học sinh xếp hàng ngay ngắn, hướng về Quốc kì và hát Quốc ca trang nghiêm.',
        procedure: filterShdcProc([
          '– GV: Hướng dẫn HS tập trung, ổn định đội hình, giữ trật tự.',
          '+ HS: Xếp hàng ngay ngắn theo vị trí lớp.',
          '– Người phụ trách: Điều hành nghi lễ chào cờ theo quy định của nhà trường.',
          '+ HS: Thực hiện nghiêm túc nghi lễ chào cờ, hát Quốc ca và các nội dung phù hợp.',
          '– HSKT: Đứng nghiêm trang, hướng về Quốc kì theo sự hướng dẫn của GV.',
        ]),
      };

      const act2: LessonPlanActivity = {
        name: '2. Hoạt động 2: Nhận xét tuần qua và triển khai nhiệm vụ tuần mới (10 phút)',
        time: '10 phút',
        goal: 'HS nắm bắt kết quả thi đua tuần qua và tiếp nhận nhiệm vụ trọng tâm trong tuần mới.',
        expectedOutput: 'Học sinh chú ý lắng nghe nhận xét thi đua và ghi nhớ nhiệm vụ tuần mới.',
        procedure: filterShdcProc([
          '– Tổng phụ trách Đội hoặc Ban giám hiệu: Nhận xét nề nếp, học tập, vệ sinh, phong trào; tuyên dương và triển khai nhiệm vụ tuần mới.',
          '– GV: Nhắc nhở HS lắng nghe, thực hiện.',
          '+ HS: Lắng nghe, tiếp nhận nhiệm vụ.',
        ]),
      };

      const act3: LessonPlanActivity = {
        name: '3. Hoạt động 3: Sinh hoạt theo chủ đề (17 phút)',
        time: '17 phút',
        goal: `Rèn luyện kĩ năng và tham gia các hoạt động trải nghiệm theo chủ đề "${cleanTopicName}".`,
        expectedOutput: `Học sinh tự tin, hào hứng tham gia các hoạt động trải nghiệm theo chủ đề "${cleanTopicName}".`,
        procedure: filterShdcProc([
          `– Tổng phụ trách Đội hoặc GV phụ trách: Giới thiệu nội dung sinh hoạt theo chủ đề "${cleanTopicName}".`,
          `– Người dẫn chương trình: Tổ chức giao lưu, hỏi – đáp nhanh và trò chơi tập thể phù hợp không gian sân trường gắn với chủ đề "${cleanTopicName}".`,
          '+ HS: Chú ý lắng nghe, hào hứng giơ tay trả lời câu hỏi và tham gia hoạt động cùng các bạn.',
          `– GV chốt: Các con hãy ghi nhớ thông điệp ý nghĩa của chủ đề "${cleanTopicName}" và thực hiện tốt mỗi ngày.`,
          '– HSKT: Tham gia theo dõi, vỗ tay hoặc thực hiện động tác đơn giản theo hướng dẫn của GV.',
        ]),
      };

      const act4: LessonPlanActivity = {
        name: '4. Hoạt động 4: Tổng kết và tiếp nối (3 phút)',
        time: '3 phút',
        goal: 'Đánh giá thái độ tham gia buổi sinh hoạt của học sinh và di chuyển về lớp an toàn.',
        expectedOutput: 'Học sinh thu dọn đồ dùng cá nhân, vệ sinh khu vực ngồi và xếp hàng về lớp an toàn.',
        procedure: filterShdcProc([
          '– GV: Nhận xét tinh thần, thái độ tham gia của học sinh lớp mình; tuyên dương những em có ý thức tốt.',
          '– GV: Nhắc nhở HS thu dọn ghế, giữ gìn vệ sinh khu vực ngồi.',
          '+ HS: Thu dọn đồ dùng, giữ vệ sinh chung.',
          '– GV: Hướng dẫn HS xếp hàng di chuyển về lớp trật tự, an toàn.',
          '+ HS: Xếp hàng ngay ngắn, di chuyển an toàn, không chen lấn xô đẩy.',
          '– GV chốt: Các con hãy ghi nhớ thông điệp của buổi sinh hoạt hôm nay và tích cực rèn luyện trong tuần mới nhé!',
          '– HSKT: Xếp hàng và di chuyển cùng các bạn với sự hỗ trợ của GV.',
        ]),
      };

      rootWarmup = act1;
      rootExploration = act2;
      rootPractice = act3;
      rootApplication = act4;
      rootOrderedActivities = [act1, act2, act3, act4];
    }

    periods = [
      {
        periodIndex: 1,
        periodTitle: title,
        duration: '35 phút',
        orderedActivities: rootOrderedActivities,
        activities: {
          warmup: rootWarmup,
          exploration: rootExploration,
          practice: rootPractice,
          application: rootApplication,
        },
      },
    ];
  }

  const normalizedPlan: LessonPlan = {
    id: rawClean.id || `plan-${Date.now()}`,
    title,
    subject,
    grade: (Number(rawClean.grade) || 1) as any,
    textbook,
    duration,
    location,
    schoolYear,
    schoolName,
    week,
    periodNumber,
    totalPeriods,
    currentPeriodIndex,
    periodPPCT,
    scopeMode,
    selectedPeriodIndices,
    detailLevel: rawClean.detailLevel || 'deep',
    planStatus: rawClean.planStatus || 'approved',
    hasHsktRequest: hasHsktRequest || undefined,
    isLocked: Boolean(rawClean.isLocked),
    curriculumScope: rawClean.curriculumScope,
    objectives,
    teachingEquipment,
    activities: {
      warmup: rootWarmup,
      exploration: rootExploration,
      practice: rootPractice,
      application: rootApplication,
    },
    orderedActivities: isShdc
      ? rootOrderedActivities
      : (rawClean.orderedActivities || (activePeriodSource as any)?.orderedActivities || undefined),
    periods,
    realLifeConnection: (isHdtnShcd || isGrade1Shl) ? undefined : rawClean.realLifeConnection,
    digitalIntegrationNotes: (isTv1 || isShdc) ? undefined : (rawClean.digitalIntegrationNotes || rawClean.digitalIntegration),
    attachedBookImages: Array.isArray(rawClean.attachedBookImages)
      ? rawClean.attachedBookImages
          .filter((img: any) => img && typeof img.dataUrl === 'string' && img.dataUrl.startsWith('data:image/'))
          .map((img: any, idx: number) => ({
            id: String(img.id || `book-img-${Date.now()}-${idx}`),
            title: normalizeVietnameseText(String(img.title || `Trang sách ${idx + 1}`).trim()),
            dataUrl: img.dataUrl,
            mimeType: img.mimeType,
            caption: img.caption ? normalizeVietnameseText(String(img.caption).trim()) : undefined,
            width: typeof img.width === 'number' ? img.width : undefined,
            height: typeof img.height === 'number' ? img.height : undefined,
          }))
      : undefined,
    postLessonReflection: (isShdc || isHdtnShcd)
      ? '...................................................................................................................\n...................................................................................................................'
      : isGrade1Shl
      ? `${'.'.repeat(105)}\n${'.'.repeat(105)}`
      : isTv1
      ? '................................................................................................................................................\n................................................................................................................................................'
      : (rawClean.postLessonReflection || '........................................................................................................'),
  };

  if (rawClean.hdtnType) {
    (normalizedPlan as any).hdtnType = rawClean.hdtnType;
  }
  if (rawClean.activityTypeName) {
    (normalizedPlan as any).activityTypeName = rawClean.activityTypeName;
  }

  return deepNormalizeLessonPlan(normalizedPlan);
}
