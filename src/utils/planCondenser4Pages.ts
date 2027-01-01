/**
 * EDUNLS AI - Tiện ích Rút gọn Kế hoạch bài dạy chuẩn 4 trang A4 (Công văn 2345/BGDĐT-GDTH)
 * 
 * Tuân thủ tuyệt đối quy định:
 * - Không viết lại kế hoạch theo cấu trúc mới.
 * - Không thay đổi tên bài, số tiết, thứ tự hoạt động.
 * - Không chia bảng 2 cột GV - HS.
 * - Đảm bảo đủ 4 bước sư phạm mỗi hoạt động:
 *   a) Giao nhiệm vụ
 *   b) Tổ chức thực hiện
 *   c) Chia sẻ, trao đổi, báo cáo
 *   d) Nhận xét và chốt kiến thức
 * - Giữ lại câu hỏi trọng tâm của GV và dự kiến câu trả lời của HS.
 * - Định dạng Word: A4 Portrait, TNR 14pt, line 1.15, lề 2-2-3-2cm.
 * - Dung lượng chuẩn: 1.400 - 1.650 từ (~4 trang A4 in Word).
 */

import { LessonPlan, LessonPlanActivity } from '../types';
import { normalizeLessonPlanData } from './lessonPlanDataNormalizer';
import { purgeHsktFromPlan, purgeHsktText } from './tv1RhymeLessonHelper';
import { normalizeVietnameseText } from './vietnameseTypography';

export interface PageEstimateResult {
  wordCount: number;
  charCount: number;
  paragraphCount: number;
  estimatedPages: number;
  status: 'optimal_4_pages' | 'slightly_long' | 'slightly_short' | 'too_long' | 'too_short';
  statusText: string;
  badgeColor: string;
}

/**
 * Ước tính số trang A4 khi xuất Word với thông số chuẩn:
 * Times New Roman 14pt, giãn dòng 1.15, giãn đoạn Spacing 2-3pt, lề Trái 3cm, Trên 2cm, Dưới 2cm, Phải 2cm.
 * Mỗi trang A4 chứa khoảng 360 - 410 từ dạng đề mục phân đoạn.
 */
export function estimateA4Pages(plan: LessonPlan): PageEstimateResult {
  const norm = normalizeLessonPlanData(plan);
  let totalText = '';

  // Title & Headers
  totalText += (norm.title || '') + ' ';
  totalText += (norm.schoolYear || '') + ' ';
  totalText += (norm.duration || '') + ' ';

  // I. Yêu cầu cần đạt
  totalText += (norm.objectives.specializedCompetence || []).join(' ') + ' ';
  totalText += (norm.objectives.generalCompetence || []).join(' ') + ' ';
  totalText += (norm.objectives.qualities || []).join(' ') + ' ';

  // II. Đồ dùng
  totalText += (norm.teachingEquipment.teacher || []).join(' ') + ' ';
  totalText += (norm.teachingEquipment.students || []).join(' ') + ' ';

  // III. Các hoạt động
  if (norm.periods && norm.periods.length > 0) {
    norm.periods.forEach((p) => {
      totalText += (p.periodTitle || '') + ' ';
      totalText += (p.focusContent || '') + ' ';
      if (p.activities) {
        Object.values(p.activities).forEach((act: any) => {
          if (!act) return;
          totalText += (act.name || '') + ' ';
          totalText += (act.goal || '') + ' ';
          totalText += (act.time || '') + ' ';
          totalText += (act.procedure || '') + ' ';
          totalText += (act.questionsAndAnswers || '') + ' ';
          totalText += (act.assessmentAndConsolidation || '') + ' ';
        });
      }
    });
  } else {
    Object.values(norm.activities || {}).forEach((act: any) => {
      if (!act) return;
      totalText += (act.name || '') + ' ';
      totalText += (act.goal || '') + ' ';
      totalText += (act.time || '') + ' ';
      totalText += (act.procedure || '') + ' ';
      totalText += (act.questionsAndAnswers || '') + ' ';
      totalText += (act.assessmentAndConsolidation || '') + ' ';
    });
  }

  // Real life & reflections
  if (norm.realLifeConnection) {
    totalText += (norm.realLifeConnection.introTeacher || '') + ' ';
    totalText += (norm.realLifeConnection.connectionQuestion || '') + ' ';
    totalText += (norm.realLifeConnection.expectedAnswer || '') + ' ';
  }

  const cleanedText = totalText.replace(/\s+/g, ' ').trim();
  const words = cleanedText ? cleanedText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const charCount = cleanedText.length;
  const paragraphCount = totalText.split('\n').filter((l) => l.trim().length > 0).length;

  // Tính số trang A4:
  // Với TNR 14pt, line 1.15, lề 3-2-2-2cm và cấu trúc đề mục gạch đầu dòng:
  // 1 trang A4 trung bình chứa khoảng 300 - 330 từ văn bản sư phạm.
  const estimatedPages = Math.max(1.0, Math.round((wordCount / 315) * 10) / 10);

  let status: PageEstimateResult['status'] = 'optimal_4_pages';
  let statusText = 'Chuẩn trọn vẹn 4 trang A4 (Tối ưu xuất Word)';
  let badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';

  if (wordCount < 850) {
    status = 'too_short';
    statusText = `Hơi ngắn (~${estimatedPages} trang) - Cần thêm chi tiết câu hỏi gợi mở`;
    badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
  } else if (wordCount < 1050) {
    status = 'slightly_short';
    statusText = `Gần chuẩn (~${estimatedPages} trang) - Phù hợp bài ngắn`;
    badgeColor = 'bg-blue-100 text-blue-800 border-blue-300';
  } else if (wordCount <= 1450) {
    status = 'optimal_4_pages';
    statusText = `Chuẩn xác 4 trang A4 (${wordCount} từ - Đạt độ dài lý tưởng)`;
    badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-400 font-bold';
  } else if (wordCount <= 1750) {
    status = 'slightly_long';
    statusText = `Hơi dài (~${estimatedPages} trang) - Nên rút bớt câu dẫn thừa`;
    badgeColor = 'bg-yellow-100 text-yellow-800 border-yellow-300';
  } else {
    status = 'too_long';
    statusText = `Dài (${estimatedPages} trang - Vượt quá 4 trang A4)`;
    badgeColor = 'bg-rose-100 text-rose-800 border-rose-300';
  }

  return {
    wordCount,
    charCount,
    paragraphCount,
    estimatedPages,
    status,
    statusText,
    badgeColor,
  };
}

/**
 * Mẫu văn bản Prompt chính thức để giáo viên có thể đọc, sao chép hoặc chuyển vào AI
 */
export const OFFICIAL_4_PAGE_CONDENSE_PROMPT = `# PROMPT RÚT GỌN KẾ HOẠCH DẠY HỌC CÒN 4 TRANG A4

Bạn là chuyên gia xây dựng kế hoạch dạy học tiểu học theo Chương trình GDPT 2018 và Công văn 2345/BGDĐT-GDTH.

NHIỆM VỤ: Rút gọn kế hoạch dạy học hiện có xuống đúng 4 trang A4, nhưng tuyệt đối giữ nguyên cấu trúc, cách trình bày, trình tự và quy trình tổ chức dạy học của bản gốc.

1. NGUYÊN TẮC BẮT BUỘC:
- Không viết lại kế hoạch theo cấu trúc mới.
- Không thay đổi tên bài, số tiết, thứ tự hoạt động.
- Không chia văn bản thành hai cột Giáo viên – Học sinh.
- Không xóa hoạt động quan trọng hoặc các bước trong quy trình dạy học.
- Không thay đổi nội dung kiến thức, ngữ liệu và yêu cầu cần đạt.
- Không tự ý bổ sung nội dung tích hợp ngoài yêu cầu.
- Giữ nguyên cách trình bày bằng các gạch đầu dòng.
- Giữ lại câu hỏi trọng tâm của giáo viên và dự kiến câu trả lời của học sinh (nằm trên hai dòng riêng biệt).

2. GIẢM DUNG LƯỢNG BẰNG CÁCH NÀO?
- Rút gọn câu dẫn, lời mở đầu, câu chuyển tiếp dài dòng.
- Không lặp lại các cụm từ hướng dẫn chung nhiều lần.
- Rút gọn các câu mô tả hành động phụ không cần thiết.
- Giữ lại câu hỏi quan trọng của giáo viên và câu trả lời của học sinh ở mỗi hoạt động/bước tìm hiểu bài trên 2 dòng riêng biệt: "- GV hỏi: ..." và "- HS: ...".
- Giữ nguyên các phần chữ in hoa, in đậm (+ KHÁM PHÁ, + LUYỆN ĐỌC...) theo đúng bản gốc.
- Trong các tiểu hoạt động, dùng duy nhất một dòng: "- Tổ chức thực hiện:" và trình bày công việc GV, HS nối tiếp mạch lạc (không lặp lại a-b-c-d ở từng tiểu mục).
- Tuyệt đối KHÔNG để lại các mục tóm tắt trùng lặp như "+ Hoạt động của học sinh", "+ Hoạt động của giáo viên" ở cuối hoạt động.

3. ĐỊNH DẠNG XUẤT WORD (ĐẢM BẢO CHUẨN 4 TRANG A4):
- Khổ giấy: A4 dọc (Portrait).
- Phông chữ: Times New Roman, cỡ chữ: 14pt (hoặc 13-14).
- Giãn dòng: 1.15 lines. Giãn đoạn: Spacing Before 0-2pt, After 2-3pt.
- Căn lề chuẩn văn bản: Lề trên: 2.0 cm, Lề dưới: 2.0 cm, Lề trái: 3.0 cm, Lề phải: 2.0 cm.
- Tiêu đề "TIẾT 1", "TIẾT 2": Chữ in hoa, đậm, căn giữa.
- Màu chữ: Tự động/Đen (Black #000000).
- Độ dài văn bản điều chỉnh tối ưu sao cho khi xuất Word đúng trọn vẹn ~4 trang A4 (ước tính khoảng 1.400 – 1.650 từ ngữ).`;

/**
 * Thuật toán rút gọn cục bộ chuẩn xác sư phạm:
 * Cắt tỉa các câu dẫn dư thừa, gộp câu lặp lại nhưng bảo toàn 100% ngữ liệu SGK,
 * cấu trúc - Tổ chức thực hiện: và câu hỏi - trả lời của GV - HS trên hai dòng riêng biệt.
 */
export function condenseProcedureTo4Pages(procText: string, allowHskt: boolean = false): string {
  if (!procText || !procText.trim()) return procText;

  const normalizedText = (allowHskt ? procText : purgeHsktText(procText)).replace(/(-\s*GV hỏi:[^\n]+?)\s*(?:-\s*)?(HS:\s*)/g, '$1\n- $2');

  const lines = normalizedText
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => {
      if (!l) return false;
      // Bỏ hoàn toàn các dòng tóm tắt thừa "+ Hoạt động của học sinh" và "- Hoạt động của giáo viên"
      if (/^[\*\-\+]?\s*(Hoạt động của giáo viên|Hoạt động của học sinh)[:\s]*/i.test(l)) {
        return false;
      }
      // Bỏ hoàn toàn các câu sáo rỗng
      if (/(hào hứng tham gia|khích lệ tinh thần|sẵn sàng thực hiện|lấy lại năng lượng)/i.test(l)) {
        return false;
      }
      return true;
    });

  const condensedLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Bỏ qua các câu dẫn đệm dư thừa
    if (
      /^-(Giáo viên|GV)\s+(hãy|vui lòng|tiến hành|bắt đầu|chuẩn bị|tập trung nhắc nhở học sinh giữ trật tự)/i.test(line) &&
      !line.includes(':') &&
      line.length < 60
    ) {
      continue;
    }

    // Rút gọn các cụm từ lặp lại
    line = line
      .replace(/Giáo viên hướng dẫn học sinh/g, 'GV hướng dẫn HS')
      .replace(/Giáo viên tổ chức cho học sinh/g, 'GV tổ chức HS')
      .replace(/Học sinh thực hiện dưới sự hướng dẫn của giáo viên/g, 'HS thực hiện theo hướng dẫn của GV')
      .replace(/tuyệt đối không được phép/gi, 'không')
      .replace(/trong khoảng thời gian dự kiến/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    condensedLines.push(line);
  }

  return condensedLines.join('\n');
}

/**
 * Rút gọn toàn bộ Kế hoạch bài dạy chuẩn 4 trang A4
 */
export function condenseLessonPlanTo4PagesLocally(plan: LessonPlan): LessonPlan {
  const allowHskt = Boolean(
    plan.hasHsktRequest ||
      (Array.isArray(plan.objectives?.disabledStudents) && plan.objectives.disabledStudents.length > 0)
  );
  const baseNormalized = normalizeLessonPlanData(plan);
  const norm = allowHskt ? baseNormalized : purgeHsktFromPlan(baseNormalized);

  // Rút gọn các hoạt động của Tiết
  const condenseActivity = (act: LessonPlanActivity | undefined): LessonPlanActivity | undefined => {
    if (!act) return undefined;
    return {
      ...act,
      goal: normalizeVietnameseText(act.goal || '').replace(/\s+/g, ' ').trim(),
      procedure: condenseProcedureTo4Pages(act.procedure || '', allowHskt),
      teacherActions: act.teacherActions ? normalizeVietnameseText(act.teacherActions) : undefined,
      studentActions: act.studentActions ? normalizeVietnameseText(act.studentActions) : undefined,
      questionsAndAnswers: act.questionsAndAnswers ? normalizeVietnameseText(act.questionsAndAnswers) : undefined,
      assessmentAndConsolidation: act.assessmentAndConsolidation
        ? normalizeVietnameseText(act.assessmentAndConsolidation)
        : undefined,
    };
  };

  const condensedActivities = {
    warmup: condenseActivity(norm.activities.warmup)!,
    exploration: condenseActivity(norm.activities.exploration),
    practice: condenseActivity(norm.activities.practice)!,
    application: condenseActivity(norm.activities.application)!,
  };

  const condensedPeriods = (norm.periods || []).map((p) => {
    if (!p.activities) return p;
    return {
      ...p,
      activities: {
        warmup: condenseActivity(p.activities.warmup),
        exploration: condenseActivity(p.activities.exploration),
        practice: condenseActivity(p.activities.practice),
        application: condenseActivity(p.activities.application),
      },
    };
  }) as any;

  return {
    ...norm,
    detailLevel: 'basic', // Chuyển sang định mức cô đọng
    activities: condensedActivities,
    periods: condensedPeriods.length > 0 ? condensedPeriods : norm.periods,
  };
}
