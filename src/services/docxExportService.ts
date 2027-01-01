/**
 * EDUNLS AI - Native DOCX Export Service
 * Tạo tài liệu Microsoft Word chuẩn .docx hợp lệ 100% bằng thư viện `docx`.
 *
 * Tuân thủ nghiêm ngặt quy định:
 * - Khổ giấy: A4 dọc (210mm x 297mm).
 * - Lề trang chuẩn Công văn: Lề trái 3.0 cm, Lề phải 2.0 cm, Lề trên 2.0 cm, Lề dưới 2.0 cm.
 * - Phông chữ: Times New Roman, cỡ 14pt (size 28 half-points).
 * - Giãn dòng: 1.15 (line: 276).
 * - Không dùng bảng 2 cột GV/HS (Công văn 2345/BGDĐT-GDTH).
 * - Tiêu đề hoạt động có keepNext: true để không bị mồ côi cuối trang.
 * - Hỗ trợ hoàn hảo Unicode tiếng Việt có dấu.
 * - Mỗi ý, mỗi câu hỏi, mỗi câu trả lời là một đoạn văn (Paragraph) riêng biệt.
 */

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ImageRun,
  AlignmentType,
  convertMillimetersToTwip,
  PageBreak,
} from 'docx';
import { LessonPlan, LessonPlanActivity } from '../types';
import { isTv1RhymeLesson, purgeHsktFromPlan, purgeHsktText } from '../utils/tv1RhymeLessonHelper';
import { normalizeLessonPlanData, buildStandardLessonTitleHeader, buildShdcHeaderLines, isPracticeOnlyLesson, isShdcPlan, isHdtnShcdPlan, isGrade1ShlPlan, isHdtnShlPlan } from '../utils/lessonPlanDataNormalizer';
import { normalizeVietnameseText, splitInlineProcedureMarkers } from '../utils/vietnameseTypography';
import {
  isTv1Tap2RuleActive,
  buildTv1Tap2SessionTitle,
  detectLessonTypeTap2,
} from '../config/tv1Tap2Rules';

const FONT_NAME = 'Times New Roman';
const FONT_SIZE_NORMAL = 28; // 14pt
const FONT_SIZE_HEADER = 28; // 14pt
const FONT_SIZE_SUB = 24; // 12pt
const LINE_SPACING = 276; // 1.15

function decodeDataUrlToBinary(dataUrl: string): { type: 'png' | 'jpg' | 'gif' | 'bmp'; data: Uint8Array } | null {
  const match = /^data:image\/([a-z0-9+.-]+);base64,([\s\S]+)$/i.exec(dataUrl || '');
  if (!match) return null;
  const rawSubtype = match[1].toLowerCase();
  const type: 'png' | 'jpg' | 'gif' | 'bmp' | null =
    rawSubtype === 'png'
      ? 'png'
      : rawSubtype === 'jpeg' || rawSubtype === 'jpg'
      ? 'jpg'
      : rawSubtype === 'gif'
      ? 'gif'
      : rawSubtype === 'bmp'
      ? 'bmp'
      : null;
  if (!type) return null;

  const base64 = match[2].replace(/\s+/g, '');
  let bytes: Uint8Array;
  if (typeof globalThis.atob === 'function') {
    const bin = globalThis.atob(base64);
    bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
  } else {
    bytes = new Uint8Array(Buffer.from(base64, 'base64'));
  }
  return { type, data: bytes };
}

function buildAttachedBookImagesParagraphs(plan: LessonPlan): Paragraph[] {
  const images = Array.isArray(plan.attachedBookImages) ? plan.attachedBookImages : [];
  if (images.length === 0) return [];

  const result: Paragraph[] = [
    new Paragraph({
      children: [
        new TextRun({
          text: 'TƯ LIỆU ẢNH TRANG SÁCH ĐÍNH KÈM',
          bold: true,
          font: FONT_NAME,
          size: FONT_SIZE_HEADER,
        }),
      ],
      spacing: { before: 200, after: 80, line: LINE_SPACING },
      keepNext: true,
    }),
  ];

  images.forEach((img, idx) => {
    const decoded = decodeDataUrlToBinary(img.dataUrl);
    if (!decoded) return;

    const origW = img.width && img.width > 0 ? img.width : 800;
    const origH = img.height && img.height > 0 ? img.height : 600;
    const targetW = Math.min(500, origW);
    const scale = targetW / origW;
    const targetH = Math.max(80, Math.min(520, Math.round(origH * scale)));

    result.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new ImageRun({
            type: decoded.type,
            data: decoded.data,
            transformation: {
              width: targetW,
              height: targetH,
            },
          }),
        ],
        spacing: { before: 80, after: 40 },
        keepNext: true,
      })
    );

    const labelText = [img.title || `Trang sách ${idx + 1}`, img.caption].filter(Boolean).join(' – ');
    if (labelText) {
      result.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: labelText,
              italics: true,
              font: FONT_NAME,
              size: FONT_SIZE_SUB,
            }),
          ],
          spacing: { before: 20, after: 100, line: LINE_SPACING },
        })
      );
    }
  });

  return result;
}

/**
 * Phân tích và chuyển đổi văn bản Cách tiến hành thành danh sách Paragraph riêng biệt
 */
export function parseProcedureToDocxParagraphs(
  procText: string,
  fontSize: number = FONT_SIZE_NORMAL,
  allowHskt: boolean = false
): Paragraph[] {
  if (!procText || !procText.trim()) {
    return [
      new Paragraph({
        children: [
          new TextRun({
            text: '-(Đang cập nhật nội dung tổ chức hoạt động chi tiết)',
            italics: true,
            font: FONT_NAME,
            size: fontSize,
          }),
        ],
        spacing: { before: 40, after: 40, line: LINE_SPACING },
        indent: { left: convertMillimetersToTwip(6) },
      }),
    ];
  }

  let formattedText = allowHskt ? procText : purgeHsktText(procText);
  // Split inline markers into separate lines (- GV, + HS, - GV hỏi, etc.)
  formattedText = splitInlineProcedureMarkers(formattedText);

  const lines = formattedText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const paragraphs: Paragraph[] = [];

  for (const line of lines) {
    // 4 Bước sư phạm cốt lõi: a) Giao nhiệm vụ, b) Tổ chức thực hiện, c) Chia sẻ, trao đổi, báo cáo, d) Nhận xét và chốt kiến thức
    if (/^[a-d]\)\s*(Giao nhiệm vụ|Tổ chức thực hiện|Chia sẻ|Nhận xét)/i.test(line)) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: line,
              bold: true,
              font: FONT_NAME,
              size: fontSize,
            }),
          ],
          spacing: { before: 120, after: 40, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(4) },
          keepNext: true,
        })
      );
      continue;
    }

    // Các tiểu mục: + QUAN SÁT TRANH NHẬN BIẾT:, + NHẬN BIẾT ÂM/VẦN MỚI:, + SO SÁNH CÁC ÂM/VẦN:, + LUYỆN ĐỌC TIẾNG, TỪ NGỮ:, + LUYỆN VIẾT BẢNG CON:, + LUYỆN VIẾT VỞ:, + QUAN SÁT TRANH PHẦN ĐỌC:, + LUYỆN ĐỌC CÂU/ĐOẠN:, + NÓI VÀ NGHE:
    if (
      line.startsWith('+ QUAN SÁT') ||
      line.startsWith('+ NHẬN BIẾT') ||
      line.startsWith('+ SO SÁNH') ||
      line.startsWith('+ LUYỆN ĐỌC') ||
      line.startsWith('+ LUYỆN VIẾT') ||
      line.startsWith('+ NÓI VÀ NGHE') ||
      /^\+\s*[A-ZÀ-Ỹ\s]+:/i.test(line)
    ) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: line,
              bold: true,
              font: FONT_NAME,
              size: fontSize,
            }),
          ],
          spacing: { before: 160, after: 60, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(3) },
          keepNext: true,
        })
      );
      continue;
    }

    // Các hoạt động nhỏ / nhiệm vụ / bài tập con hoặc phần nghỉ và củng cố giữa giờ
    if (
      line.startsWith('* Thư giãn') ||
      line.startsWith('* Củng cố') ||
      /^\*\s*(?:Hoạt động nhỏ|Nhiệm vụ|Bước|Bài|Câu hỏi|Trò chơi)\b/i.test(line) ||
      /^[-+•]\s*(?:Bài(?:\s*tập)?\s*\d+|Hoạt động\s*nhỏ\s*\d+)\s*[:.(]/i.test(line)
    ) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: line,
              bold: true,
              font: FONT_NAME,
              size: fontSize,
            }),
          ],
          spacing: { before: 140, after: 40, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(3) },
          keepNext: true,
        })
      );
      continue;
    }

    // a. Mục tiêu
    if (/^a\.\s*Mục tiêu/i.test(line)) {
      const rest = line.replace(/^a\.\s*Mục tiêu:?\s*/i, '');
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: 'a. Mục tiêu: ', bold: true, font: FONT_NAME, size: fontSize }),
            new TextRun({ text: rest, font: FONT_NAME, size: fontSize }),
          ],
          spacing: { before: 60, after: 40, line: LINE_SPACING },
        })
      );
      continue;
    }

    // Dự kiến thời gian
    if (/^Dự kiến thời gian/i.test(line)) {
      const rest = line.replace(/^Dự kiến thời gian:?\s*/i, '');
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: 'Dự kiến thời gian: ', bold: true, font: FONT_NAME, size: fontSize }),
            new TextRun({ text: rest, font: FONT_NAME, size: fontSize }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        })
      );
      continue;
    }

    // * Cách tiến hành
    if (/^\*\s*Cách tiến hành/i.test(line)) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: '* Cách tiến hành:', bold: true, font: FONT_NAME, size: fontSize }),
          ],
          spacing: { before: 80, after: 40, line: LINE_SPACING },
          keepNext: true,
        })
      );
      continue;
    }

    // Câu hỏi của giáo viên: - GV hỏi: ...
    if (/^[-•*]?\s*GV hỏi:?/i.test(line)) {
      const content = line.replace(/^[-•*]?\s*GV hỏi:?\s*/i, '');
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: '- GV hỏi: ', bold: true, font: FONT_NAME, size: fontSize }),
            new TextRun({ text: content, font: FONT_NAME, size: fontSize }),
          ],
          spacing: { before: 40, after: 20, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(7) },
        })
      );
      continue;
    }

    // Câu trả lời của học sinh: - HS: ...
    if (/^[-•*+]?\s*HS(\s*dự kiến)?:/i.test(line)) {
      const content = line.replace(/^[-•*+]?\s*HS(\s*dự kiến)?:?\s*/i, '');
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: '- HS: ', bold: true, font: FONT_NAME, size: fontSize }),
            new TextRun({ text: content, font: FONT_NAME, size: fontSize }),
          ],
          spacing: { before: 20, after: 40, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(10) },
        })
      );
      continue;
    }

    // Câu chốt của giáo viên: - GV chốt: ...
    if (/^[-•*+]?\s*GV\s*chốt\s*:/i.test(line)) {
      const content = line.replace(/^[-•*+]?\s*GV\s*chốt\s*:\s*/i, '');
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: '- GV chốt: ', bold: true, font: FONT_NAME, size: fontSize }),
            new TextRun({ text: content, bold: true, font: FONT_NAME, size: fontSize }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(5) },
        })
      );
      continue;
    }

    // Gạch đầu dòng thông thường: -
    if (line.startsWith('-')) {
      paragraphs.push(
        new Paragraph({
          children: [new TextRun({ text: line, font: FONT_NAME, size: fontSize })],
          spacing: { before: 20, after: 30, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(5) },
        })
      );
      continue;
    }

    // Dấu cộng: +
    if (line.startsWith('+')) {
      paragraphs.push(
        new Paragraph({
          children: [new TextRun({ text: line, font: FONT_NAME, size: fontSize })],
          spacing: { before: 20, after: 30, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(8) },
        })
      );
      continue;
    }

    // Dòng văn bản bình thường khác
    paragraphs.push(
      new Paragraph({
        children: [new TextRun({ text: line, font: FONT_NAME, size: fontSize })],
        spacing: { before: 20, after: 30, line: LINE_SPACING },
        indent: { left: convertMillimetersToTwip(5) },
      })
    );
  }

  return paragraphs;
}

/**
 * Tạo danh sách Paragraphs cho một hoạt động hoàn chỉnh
 */
function buildActivityParagraphs(
  actNumber: number,
  actName: string,
  actObj: LessonPlanActivity | undefined,
  defaultTime: string = 'Khoảng 5 phút',
  customTitle?: string,
  fontSize: number = FONT_SIZE_NORMAL,
  allowHskt: boolean = false
): Paragraph[] {
  if (!actObj) return [];

  const paragraphs: Paragraph[] = [];
  const timeStr = actObj.time || defaultTime;
  const goalText = actObj.goal || 'Hoàn thành tốt nhiệm vụ học tập.';
  const procText = actObj.procedure || '';

  const cleanActName = actName
    .replace(/\s*\([^)]*\)\s*$/g, '')
    .replace(/^\d+\.\s*/, '')
    .replace(/^Hoạt động\s*\d*:\s*/i, 'Hoạt động ')
    .trim();

  const titleHeader = customTitle
    ? customTitle
    : actName.startsWith('*')
      ? actName.trim()
      : `${actNumber}. ${cleanActName} (${timeStr})`;

  // Tiêu đề hoạt động: In đậm, keepNext: true
  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: titleHeader,
          bold: true,
          font: FONT_NAME,
          size: fontSize,
        }),
      ],
      spacing: { before: 180, after: 60, line: LINE_SPACING },
      keepNext: true,
    })
  );

  // Kiểm tra xem procText đã có "a. Mục tiêu", "Dự kiến thời gian" chưa
  const hasEmbeddedGoalAndTime =
    procText.includes('a. Mục tiêu') || procText.includes('Dự kiến thời gian');

  if (!hasEmbeddedGoalAndTime) {
    paragraphs.push(
      new Paragraph({
        children: [
          new TextRun({ text: 'Mục tiêu: ', bold: true, font: FONT_NAME, size: fontSize }),
          new TextRun({ text: goalText, font: FONT_NAME, size: fontSize }),
        ],
        spacing: { before: 40, after: 30, line: LINE_SPACING },
      })
    );

    if (!procText.startsWith('Cách tiến hành:')) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: 'Cách tiến hành:', bold: true, font: FONT_NAME, size: fontSize }),
          ],
          spacing: { before: 40, after: 30, line: LINE_SPACING },
          keepNext: true,
        })
      );
    }
  }

  // Nội dung Cách tiến hành
  const procParagraphs = parseProcedureToDocxParagraphs(procText, fontSize, allowHskt);
  paragraphs.push(...procParagraphs);

  // Câu hỏi & Câu trả lời (nếu có riêng ngoài procedure)
  if (actObj.questionsAndAnswers && !procText.includes(actObj.questionsAndAnswers.slice(0, 20))) {
    paragraphs.push(
      new Paragraph({
        children: [
          new TextRun({ text: '- Câu hỏi gợi mở & Dự kiến trả lời:', bold: true, font: FONT_NAME, size: fontSize }),
        ],
        spacing: { before: 60, after: 20, line: LINE_SPACING },
        indent: { left: convertMillimetersToTwip(5) },
      })
    );
    const qaLines = actObj.questionsAndAnswers.split('\n').filter(Boolean);
    for (const ql of qaLines) {
      paragraphs.push(
        new Paragraph({
          children: [new TextRun({ text: ql.trim(), font: FONT_NAME, size: fontSize })],
          spacing: { before: 20, after: 20, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(8) },
        })
      );
    }
  }

  // Nhận xét, đánh giá & Chốt kiến thức (nếu có riêng ngoài procedure)
  if (actObj.assessmentAndConsolidation && !procText.includes(actObj.assessmentAndConsolidation.slice(0, 20))) {
    paragraphs.push(
      new Paragraph({
        children: [
          new TextRun({ text: '- Nhận xét, đánh giá & chốt kiến thức: ', bold: true, font: FONT_NAME, size: fontSize }),
          new TextRun({ text: actObj.assessmentAndConsolidation, font: FONT_NAME, size: fontSize }),
        ],
        spacing: { before: 40, after: 40, line: LINE_SPACING },
        indent: { left: convertMillimetersToTwip(5) },
      })
    );
  }

  return paragraphs;
}

/**
 * Xây dựng cấu trúc tài liệu DOCX hoàn chỉnh từ LessonPlan
 */
export function buildLessonPlanDocxDocument(planInput: LessonPlan, schoolNameStr?: string): Document {
  // 1. Chuẩn hóa kế hoạch bài dạy trước khi kết xuất DOCX
  const plan = normalizeLessonPlanData(planInput);
  const isTv1 = isTv1RhymeLesson(plan.grade, plan.subject, plan.title, undefined, plan.week);
  const isShdcExport = isShdcPlan(plan);
  const isHdtnShcdExport = !isShdcExport && isHdtnShcdPlan(plan);
  const isGrade1ShlExport = !isShdcExport && !isHdtnShcdExport && isHdtnShlPlan(plan);

  const children: Paragraph[] = [];

  // ==========================================
  // TIÊU ĐỀ ĐẦU TRANG
  // ==========================================
  const schoolLabel = (schoolNameStr || plan.schoolName || '').trim();

  const planAny = plan as any;
  const hasOrderedPeriodActivities =
    Array.isArray(plan.periods) &&
    plan.periods.length > 0 &&
    plan.periods.some((p) => Array.isArray(p.orderedActivities) && p.orderedActivities.length > 0);
  const isTv1AmVanExport =
    !isShdcExport &&
    hasOrderedPeriodActivities &&
    Number(plan.grade) === 1 &&
    String(plan.subject || '').toLowerCase().includes('tiếng việt');
  const isGrade2FiveSubjectsExport =
    !isShdcExport &&
    Number(plan.grade) === 2 &&
    /^(?:đạo đức|tự nhiên và xã hội|âm nhạc|mĩ thuật|mỹ thuật|giáo dục thể chất)$/i.test(
      String(plan.subject || '').trim()
    );
  const isTv2Export =
    !isShdcExport &&
    Number(plan.grade) === 2 &&
    String(plan.subject || '').toLowerCase().includes('tiếng việt');
  const isToan2Export =
    !isShdcExport &&
    Number(plan.grade) === 2 &&
    String(plan.subject || '').toLowerCase().includes('toán');
  const DOC_SIZE_HEADER = isShdcExport || isHdtnShcdExport || isTv1AmVanExport || isGrade2FiveSubjectsExport || isTv2Export || isToan2Export ? 26 : FONT_SIZE_HEADER; // 13pt chuẩn
  const DOC_SIZE_NORMAL = isShdcExport || isHdtnShcdExport || isTv1AmVanExport || isGrade2FiveSubjectsExport || isTv2Export || isToan2Export ? 26 : FONT_SIZE_NORMAL; // 13pt chuẩn
  const isTap2Rule = !isShdcExport && !isTv1AmVanExport && isTv1Tap2RuleActive(plan.grade, plan.subject, plan.textbook, planAny.volume, plan.week);

  if (isShdcExport) {
    const shdcHeader = buildShdcHeaderLines(plan);

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: shdcHeader.line1, bold: true, font: FONT_NAME, size: 26 })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: shdcHeader.line2, bold: true, font: FONT_NAME, size: 26 })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: shdcHeader.line3, bold: true, font: FONT_NAME, size: 26 })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: shdcHeader.line4, bold: true, font: FONT_NAME, size: 26 })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: shdcHeader.line5, bold: true, font: FONT_NAME, size: 26 })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.LEFT,
        children: [
          new TextRun({ text: 'Thời lượng: ', bold: true, font: FONT_NAME, size: 26 }),
          new TextRun({ text: `${plan.duration || '1 tiết (35 phút)'}.`, font: FONT_NAME, size: 26 }),
        ],
        spacing: { before: 60, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.LEFT,
        children: [
          new TextRun({ text: 'Địa điểm: ', bold: true, font: FONT_NAME, size: 26 }),
          new TextRun({ text: `${plan.location || 'Sân trường'}.`, font: FONT_NAME, size: 26 }),
        ],
        spacing: { before: 0, after: 120, line: LINE_SPACING },
        keepNext: true,
      })
    );
  } else if (isTap2Rule) {
    const lessonTypeRes = detectLessonTypeTap2({
      title: plan.title,
      readingPassage: planAny.topic || plan.title,
    });
    const headerInfo = buildTv1Tap2SessionTitle(
      planAny.topic || 'TÔI VÀ CÁC BẠN',
      plan.title,
      'Tiết 1 + 2',
      lessonTypeRes.lessonType === 'on_tap'
    );

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: headerInfo.line1, bold: true, font: FONT_NAME, size: FONT_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: headerInfo.line2, bold: true, font: FONT_NAME, size: FONT_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: headerInfo.line3, bold: true, font: FONT_NAME, size: FONT_SIZE_HEADER })],
        spacing: { before: 0, after: 200, line: LINE_SPACING },
        keepNext: true,
      })
    );
  } else if (isTv1AmVanExport) {
    let lessonTitleClean = plan.title
      .replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '')
      .replace(/^(?:môn\s*)?tiếng việt(?:\s*(?:lớp\s*)?1)?\s*[-–:]*\s*/i, '')
      .replace(/\s*\(\s*2\s*tiết\s*\)/i, '')
      .trim();
    if (!/^bài\b/i.test(lessonTitleClean)) {
      lessonTitleClean = `BÀI: ${lessonTitleClean}`;
    }

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'TIẾNG VIỆT', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: lessonTitleClean.toUpperCase(), bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 200, line: LINE_SPACING },
        keepNext: true,
      })
    );
  } else if (isTv1) {
    let lessonTitleClean = plan.title.replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '').trim();
    const isTwoPeriods =
      (Array.isArray(plan.periods) && plan.periods.length >= 2) ||
      /\(\s*2\s*tiết\s*\)/i.test(lessonTitleClean) ||
      /70\s*phút|2\s*tiết/i.test(plan.duration || '');
    lessonTitleClean = lessonTitleClean.replace(/\s*\(\s*2\s*tiết\s*\)/i, '').trim();
    const titleDisplay = isTwoPeriods
      ? `${lessonTitleClean.toUpperCase()} (2 TIẾT)`
      : lessonTitleClean.toUpperCase();

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'KẾ HOẠCH BÀI DẠY', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'MÔN HỌC: TIẾNG VIỆT – LỚP 1', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: titleDisplay, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 200, line: LINE_SPACING },
        keepNext: true,
      })
    );
  } else if (isGrade2FiveSubjectsExport) {
    const subjUpper = String(plan.subject || '').trim().toUpperCase();
    const rawLines = String(plan.title || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const cleanedLessonTitle = (rawLines[rawLines.length - 1] || plan.title || '')
      .replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '')
      .replace(/^(?:môn(?:\s+học)?\s*:\s*)?(?:đạo đức|tự nhiên và xã hội|âm nhạc|mĩ thuật|mỹ thuật|giáo dục thể chất)(?:\s*[–-]\s*lớp\s*2)?\s*[-–:]*\s*/i, '')
      .replace(/^bài\s*:\s*/i, '')
      .trim();

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'KẾ HOẠCH BÀI DẠY', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: `MÔN: ${subjUpper} – LỚP 2`, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: `BÀI: ${cleanedLessonTitle.toUpperCase()}`, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 200, line: LINE_SPACING },
        keepNext: true,
      })
    );
  } else if (isTv2Export || isToan2Export) {
    const rawLines = String(plan.title || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const cleanedLessonTitle = (rawLines[rawLines.length - 1] || plan.title || '')
      .replace(/^kế hoạch bài dạy\s*[-–:]*\s*/i, '')
      .replace(/^(?:môn(?:\s+học)?\s*:\s*)?(?:tiếng việt|toán)(?:\s*[–-]\s*lớp\s*2)?\s*[-–:]*\s*/i, '')
      .replace(/^bài\s*:\s*/i, '')
      .trim();

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'KẾ HOẠCH BÀI DẠY', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: isToan2Export ? 'MÔN: TOÁN – LỚP 2' : 'MÔN: TIẾNG VIỆT – LỚP 2', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: `BÀI: ${cleanedLessonTitle.toUpperCase()}`, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 200, line: LINE_SPACING },
        keepNext: true,
      })
    );
  } else if (isGrade1ShlExport) {
    const headerInfo = buildStandardLessonTitleHeader(plan);
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: headerInfo.subjectLine, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: headerInfo.lessonLine, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: `Tuần: ${plan.week || 1}`, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 200, line: LINE_SPACING },
        keepNext: true,
      })
    );
  } else {
    // Tiêu đề 2 dòng căn giữa, in đậm chuẩn mẫu (VD: TOÁN / BÀI 28: LUYỆN TẬP CHUNG (TIẾT 1))
    const headerInfo = buildStandardLessonTitleHeader(plan);
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: headerInfo.subjectLine, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 40, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: headerInfo.lessonLine, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 0, after: 200, line: LINE_SPACING },
        keepNext: true,
      })
    );
  }

  // ==========================================
  // I. YÊU CẦU CẦN ĐẠT
  // ==========================================
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'I. YÊU CẦU CẦN ĐẠT', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
      spacing: { before: 200, after: 80, line: LINE_SPACING },
      keepNext: true,
    }),
    new Paragraph({
      children: [new TextRun({ text: '1. Năng lực đặc thù', bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
      spacing: { before: 40, after: 40, line: LINE_SPACING },
      keepNext: true,
    })
  );

  for (const s of plan.objectives.specializedCompetence || []) {
    children.push(
      new Paragraph({
        alignment: isGrade1ShlExport ? AlignmentType.JUSTIFIED : undefined,
        children: [new TextRun({ text: `- ${s.replace(/^[-•*]\s*/, '')}`, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
        spacing: { before: 20, after: 30, line: LINE_SPACING },
        indent: { left: convertMillimetersToTwip(5) },
      })
    );
  }

  children.push(
    new Paragraph({
      children: [new TextRun({ text: '2. Năng lực chung', bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
      spacing: { before: 80, after: 40, line: LINE_SPACING },
      keepNext: true,
    })
  );

  for (const s of plan.objectives.generalCompetence || []) {
    children.push(
      new Paragraph({
        alignment: isGrade1ShlExport ? AlignmentType.JUSTIFIED : undefined,
        children: [new TextRun({ text: `- ${s.replace(/^[-•*]\s*/, '')}`, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
        spacing: { before: 20, after: 30, line: LINE_SPACING },
        indent: { left: convertMillimetersToTwip(5) },
      })
    );
  }

  children.push(
    new Paragraph({
      children: [new TextRun({ text: '3. Phẩm chất', bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
      spacing: { before: 80, after: 40, line: LINE_SPACING },
      keepNext: true,
    })
  );

  for (const s of plan.objectives.qualities || []) {
    children.push(
      new Paragraph({
        alignment: isGrade1ShlExport ? AlignmentType.JUSTIFIED : undefined,
        children: [new TextRun({ text: isShdcExport ? `• ${s.replace(/^[-•*]\s*/, '')}` : `- ${s.replace(/^[-•*]\s*/, '')}`, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
        spacing: { before: 20, after: 30, line: LINE_SPACING },
        indent: { left: convertMillimetersToTwip(5) },
      })
    );
  }

  const allowHsktInDocx = Boolean(
    plan.hasHsktRequest ||
      (Array.isArray(plan.objectives?.disabledStudents) &&
        plan.objectives.disabledStudents.some((s) => String(s || '').trim() && String(s).trim().toLowerCase() !== 'không có'))
  );

  if (allowHsktInDocx && Array.isArray(plan.objectives?.disabledStudents) && plan.objectives.disabledStudents.length > 0) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: '4. Học sinh khuyết tật', bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
        spacing: { before: 80, after: 40, line: LINE_SPACING },
        keepNext: true,
      })
    );
    for (const s of plan.objectives.disabledStudents) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: isShdcExport ? `• ${s.replace(/^[-•*]\s*/, '')}` : `- ${s.replace(/^[-•*]\s*/, '')}`, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
          spacing: { before: 20, after: 30, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(5) },
        })
      );
    }
  }

  // ==========================================
  // II. ĐỒ DÙNG DẠY HỌC
  // ==========================================
  if (isShdcExport) {
    const cleanSchoolEquip = (plan.teachingEquipment.school || [])
      .map((s) => String(s).replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);
    const cleanTeacherEquip = (plan.teachingEquipment.teacher || [])
      .map((s) => String(s).replace(/^[-•*]\s*/, '').trim())
      .filter((s) => Boolean(s) && (allowHsktInDocx || !/khuyết tật|hskt/i.test(s)));
    const cleanStudentEquip = (plan.teachingEquipment.students || [])
      .map((s) => String(s).replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);

    children.push(
      new Paragraph({
        children: [new TextRun({ text: 'II. ĐỒ DÙNG DẠY HỌC', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 200, after: 80, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        children: [new TextRun({ text: '1. Nhà trường', bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
        spacing: { before: 40, after: 30, line: LINE_SPACING },
        keepNext: true,
      })
    );
    for (const item of cleanSchoolEquip) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: `• ${item}`, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
          spacing: { before: 20, after: 30, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(5) },
        })
      );
    }

    children.push(
      new Paragraph({
        children: [new TextRun({ text: '2. Giáo viên', bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
        spacing: { before: 60, after: 30, line: LINE_SPACING },
        keepNext: true,
      })
    );
    for (const item of cleanTeacherEquip) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: `• ${item}`, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
          spacing: { before: 20, after: 30, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(5) },
        })
      );
    }

    children.push(
      new Paragraph({
        children: [new TextRun({ text: '3. Học sinh', bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
        spacing: { before: 60, after: 30, line: LINE_SPACING },
        keepNext: true,
      })
    );
    for (const item of cleanStudentEquip) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: `• ${item}`, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
          spacing: { before: 20, after: 30, line: LINE_SPACING },
          indent: { left: convertMillimetersToTwip(5) },
        })
      );
    }
  } else {
    const cleanTeacherEquip = (plan.teachingEquipment.teacher || [])
      .map((s) => String(s).replace(/[\s.;]+$/g, '').trim())
      .filter((s) => Boolean(s) && (allowHsktInDocx || !/khuyết tật|hskt/i.test(s)));
    const cleanStudentEquip = (plan.teachingEquipment.students || [])
      .map((s) => String(s).replace(/[\s.;]+$/g, '').trim())
      .filter(Boolean);

    const teacherLines =
      cleanTeacherEquip.length > 0
        ? cleanTeacherEquip.join(', ') + '.'
        : isGrade2FiveSubjectsExport
        ? 'Sách giáo khoa, sách giáo viên, đồ dùng dạy học phù hợp môn học.'
        : isTv2Export
        ? 'Sách giáo khoa Tiếng Việt 2, Sách giáo viên Tiếng Việt 2, tranh minh họa, thẻ từ/phiếu học tập phù hợp bài dạy.'
        : isToan2Export
        ? 'Sách giáo khoa Toán 2, Sách giáo viên Toán 2, bộ đồ dùng dạy toán lớp 2, tranh minh họa/bảng phụ phù hợp bài dạy.'
        : 'Sách giáo khoa, SGV, tranh minh họa, thẻ chữ.';
    const studentLines =
      cleanStudentEquip.length > 0
        ? cleanStudentEquip.join(', ') + '.'
        : isGrade2FiveSubjectsExport
        ? 'Sách giáo khoa, đồ dùng học tập phù hợp môn học.'
        : isTv2Export
        ? 'Sách giáo khoa Tiếng Việt 2, vở ô li, bảng con, phấn, bút chì.'
        : isToan2Export
        ? 'Sách giáo khoa Toán 2, vở ô li/VBT Toán 2, bộ đồ dùng học toán lớp 2, bảng con, phấn, bút chì.'
        : 'Sách giáo khoa, Vở tập viết, bảng con, phấn, bút chì.';

    const isTv1Tap2 = !isTv1AmVanExport && Number(plan.grade) === 1 && String(plan.subject || '').toLowerCase().includes('tiếng việt');
    const gvLabel = isTv1Tap2 ? '- GV: ' : '1. Giáo viên: ';
    const hsLabel = isTv1Tap2 ? '- HS: ' : '2. Học sinh: ';

    children.push(
      new Paragraph({
        children: [new TextRun({ text: 'II. ĐỒ DÙNG DẠY HỌC', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
        spacing: { before: 200, after: 80, line: LINE_SPACING },
        keepNext: true,
      }),
      new Paragraph({
        alignment: isGrade1ShlExport ? AlignmentType.JUSTIFIED : undefined,
        children: [
          new TextRun({ text: gvLabel, bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL }),
          new TextRun({ text: teacherLines, font: FONT_NAME, size: DOC_SIZE_NORMAL }),
        ],
        spacing: { before: 40, after: 40, line: LINE_SPACING },
      }),
      new Paragraph({
        alignment: isGrade1ShlExport ? AlignmentType.JUSTIFIED : undefined,
        children: [
          new TextRun({ text: hsLabel, bold: true, font: FONT_NAME, size: DOC_SIZE_NORMAL }),
          new TextRun({ text: studentLines, font: FONT_NAME, size: DOC_SIZE_NORMAL }),
        ],
        spacing: { before: 40, after: 60, line: LINE_SPACING },
      })
    );
  }

  // ==========================================
  // III. HOẠT ĐỘNG DẠY HỌC
  // ==========================================
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: isTv1AmVanExport || isGrade2FiveSubjectsExport || isTv2Export || isToan2Export ? 'III. HOẠT ĐỘNG DẠY HỌC' : 'III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU',
          bold: true,
          font: FONT_NAME,
          size: DOC_SIZE_HEADER,
        }),
      ],
      spacing: { before: 200, after: 80, line: LINE_SPACING },
      keepNext: true,
    })
  );

  if (hasOrderedPeriodActivities && plan.periods) {
    // ------------------------------------------
    // XUẤT ĐẦY ĐỦ TỪNG TIẾT THEO CẤU TRÚC CHUẨN (VD: TV1 ÂM, VẦN TIẾT 1 & TIẾT 2)
    // ------------------------------------------
    const SIZE_ORDERED = isGrade1ShlExport ? 28 : 26; // 14pt chuẩn cho SHL Lớp 1; 13pt giữ nguyên cho các luồng cũ
    plan.periods.forEach((periodItem, pIdx) => {
      if (pIdx > 0) {
        children.push(new Paragraph({ children: [new PageBreak()] }));
      }

      if (!isShdcExport && !((isHdtnShcdExport || isGrade1ShlExport) && (plan.periods?.length || 0) <= 1)) {
        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `TIẾT ${periodItem.periodIndex || pIdx + 1}`,
                bold: true,
                font: FONT_NAME,
                size: SIZE_ORDERED,
              }),
            ],
            spacing: { before: 140, after: 100, line: LINE_SPACING },
            keepNext: true,
          })
        );
      }

      const actList =
        Array.isArray(periodItem.orderedActivities) && periodItem.orderedActivities.length > 0
          ? periodItem.orderedActivities
          : [
              periodItem.activities?.warmup,
              periodItem.activities?.exploration,
              periodItem.activities?.practice,
              periodItem.activities?.application,
            ].filter(Boolean) as LessonPlanActivity[];

      const pNum = Number(periodItem.periodIndex || pIdx + 1);
      const renderedMajorGroups = new Set<string>();
      const getMajorHeadingForDecimal = (majorDigit: string): string | null => {
        if (isTv2Export || isToan2Export || isShdcExport || isHdtnShcdExport || isGrade1ShlExport) return null;
        if (pNum === 1) {
          if (majorDigit === '2') return '2. Hoạt động Hình thành kiến thức mới';
          if (majorDigit === '3') return '3. Hoạt động Luyện tập, thực hành';
          if (majorDigit === '4') return '4. Hoạt động Vận dụng, trải nghiệm';
        } else if (pNum === 2) {
          if (majorDigit === '2') return '2. Hoạt động Luyện tập, thực hành';
          if (majorDigit === '3') return '3. Hoạt động Vận dụng, trải nghiệm';
        }
        return null;
      };

      actList.forEach((act, aIdx) => {
        const rawActTitle = String(act.name || `Hoạt động ${aIdx + 1}`).trim();
        const cleanActTitle = isTv2Export
          ? rawActTitle.replace(/^(?:\d+\.\s*)?Hoạt\s*động\s*\d+\s*[:.\-–]\s*/i, (m) => {
              const numM = m.match(/^(\d+)\./);
              return numM ? `${numM[1]}. Hoạt động ` : 'Hoạt động ';
            })
          : rawActTitle;
        const headingText = /^\d+(?:\.\d+)?\./.test(cleanActTitle) ? cleanActTitle : `${aIdx + 1}. ${cleanActTitle}`;

        // Nếu là tiêu đề hoạt động lớn (số nguyên đứng một mình)
        const majorIntMatch = headingText.match(/^(\d+)\.(?!\d)/);
        if (majorIntMatch) {
          renderedMajorGroups.add(majorIntMatch[1]);
        }

        // Nếu là hoạt động thành phần (2.1., 2.2., 3.1., 3.2., 3.3.) và chưa in tên hoạt động lớn cha -> tự động in tên hoạt động lớn in đậm
        const decimalMatch = headingText.match(/^(\d+)\.(\d+)\./);
        if (decimalMatch && !renderedMajorGroups.has(decimalMatch[1])) {
          const majorTitle = getMajorHeadingForDecimal(decimalMatch[1]);
          if (majorTitle) {
            renderedMajorGroups.add(decimalMatch[1]);
            children.push(
              new Paragraph({
                children: [new TextRun({ text: majorTitle, bold: true, font: FONT_NAME, size: SIZE_ORDERED })],
                spacing: { before: 160, after: 40, line: LINE_SPACING },
                keepNext: true,
              })
            );
          }
        }

        children.push(
          new Paragraph({
            children: [new TextRun({ text: headingText, bold: true, font: FONT_NAME, size: SIZE_ORDERED })],
            spacing: { before: decimalMatch ? 100 : 140, after: 40, line: LINE_SPACING },
            keepNext: true,
          })
        );

        const procStr = (act.procedure || '').trim();
        const goalStr = (act.goal || '').replace(/^(a\.\s*)?Mục tiêu\s*:\s*/i, '').trim();
        const timeStr = (act.time || '').replace(/^Dự kiến thời gian\s*:\s*/i, '').trim();

        // Nếu mục này chỉ là tiêu đề hoạt động lớn không có nội dung chi tiết thì dừng ở tiêu đề
        if (!procStr && !goalStr && !timeStr) {
          return;
        }

        if (goalStr) {
          children.push(
            new Paragraph({
              alignment: isGrade1ShlExport ? AlignmentType.JUSTIFIED : undefined,
              children: [
                new TextRun({ text: 'a. Mục tiêu: ', bold: true, font: FONT_NAME, size: SIZE_ORDERED }),
                new TextRun({ text: goalStr, font: FONT_NAME, size: SIZE_ORDERED }),
              ],
              spacing: { before: 20, after: 40, line: LINE_SPACING },
            })
          );
        }

        if (timeStr) {
          children.push(
            new Paragraph({
              children: [
                new TextRun({ text: 'Dự kiến thời gian: ', bold: true, font: FONT_NAME, size: SIZE_ORDERED }),
                new TextRun({ text: timeStr, font: FONT_NAME, size: SIZE_ORDERED }),
              ],
              spacing: { before: 20, after: 40, line: LINE_SPACING },
            })
          );
        }

        if (procStr) {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: '* Cách tiến hành:', bold: true, italics: true, font: FONT_NAME, size: SIZE_ORDERED })],
              spacing: { before: 20, after: 40, line: LINE_SPACING },
              keepNext: true,
            })
          );
        }

        const rawProc = String(act.procedure || '');
        const procFormatted = splitInlineProcedureMarkers(allowHsktInDocx ? rawProc : purgeHsktText(rawProc));
        const procLines = procFormatted
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);

        procLines.forEach((line) => {
          const cleanLine = line.replace(/\*\*([^*\n]+)\*\*/g, '$1').trim();
          const isStepOrSectionHeading =
            /^(?:Hoạt động\s*\d+\.\d+|HOẠT ĐỘNG\s*\d+\.\d+|Bước\s*\d+\.?|BƯỚC\s*\d+\.?|4\.[1-4]\.|\*\s*Củng\s*cố\s*[–-]\s*kết\s*nối|\d+\.\s+(?:Luyện đọc|Đọc tiếng|Củng cố|Giới thiệu)|Tranh\s+\d+\s*:|Tổng hợp nội dung\b|Trò chơi\s*:|Tình huống\s+\d+\s*:|Đánh giá sau hoạt động\b|[a-d]\)\s+\S|\*\*(?:Hoạt động|Bước))/i.test(
              cleanLine
            );
          const isSubHeading =
            isStepOrSectionHeading ||
            /^(?:-|–|\+)\s*GV\s*chốt\s*:/i.test(cleanLine);
          children.push(
            new Paragraph({
              alignment: isGrade1ShlExport && !isStepOrSectionHeading ? AlignmentType.JUSTIFIED : undefined,
              children: [
                new TextRun({
                  text: cleanLine,
                  bold: isSubHeading,
                  font: FONT_NAME,
                  size: SIZE_ORDERED,
                }),
              ],
              spacing: { before: isSubHeading ? 80 : 20, after: 30, line: LINE_SPACING },
              indent: isSubHeading ? undefined : { left: 240 },
              keepNext: isGrade1ShlExport && isStepOrSectionHeading ? true : undefined,
            })
          );
        });
      });
    });

    children.push(...buildAttachedBookImagesParagraphs(plan));

    const hasOrderedIntegration = Boolean((isTv2Export || isHdtnShcdExport || isGrade1ShlExport) && plan.digitalIntegrationNotes && plan.digitalIntegrationNotes.trim());
    if (hasOrderedIntegration) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: 'IV. NỘI DUNG TÍCH HỢP GIÁO DỤC', bold: true, font: FONT_NAME, size: SIZE_ORDERED })],
          spacing: { before: 200, after: 60, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          alignment: isGrade1ShlExport ? AlignmentType.JUSTIFIED : undefined,
          children: [new TextRun({ text: plan.digitalIntegrationNotes!.trim(), font: FONT_NAME, size: SIZE_ORDERED })],
          spacing: { before: 30, after: 60, line: LINE_SPACING },
        })
      );
    }

    // IV. ĐIỀU CHỈNH SAU BÀI DẠY / TIẾT DẠY — Đặt DUY NHẤT 1 LẦN sau toàn bộ các tiết
    if (isShdcExport || isHdtnShcdExport || isGrade1ShlExport) {
      const dotsLine = isGrade1ShlExport ? '.'.repeat(105) : '.'.repeat(115);
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${hasOrderedIntegration ? 'V' : 'IV'}. ĐIỀU CHỈNH SAU TIẾT DẠY`,
              bold: true,
              font: FONT_NAME,
              size: SIZE_ORDERED,
            }),
          ],
          spacing: { before: 200, after: 80, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: dotsLine,
              font: FONT_NAME,
              size: SIZE_ORDERED,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
          keepNext: true,
          keepLines: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: dotsLine,
              font: FONT_NAME,
              size: SIZE_ORDERED,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
          keepLines: true,
        })
      );
    } else {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${hasOrderedIntegration ? 'V' : 'IV'}. ĐIỀU CHỈNH SAU BÀI DẠY`,
              bold: true,
              font: FONT_NAME,
              size: SIZE_ORDERED,
            }),
          ],
          spacing: { before: 200, after: 80, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: SIZE_ORDERED,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: SIZE_ORDERED,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: SIZE_ORDERED,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        })
      );
    }
  } else if (isTv1 && plan.periods && plan.periods.length >= 2) {
    // ------------------------------------------
    // BÀI TIẾNG VIỆT 1 ÂM VẦN (2 TIẾT)
    // ------------------------------------------
    const p1 = plan.periods?.[0];
    const p2 = plan.periods?.[1];

    const t1Act1 = p1?.activities?.warmup || plan.activities.warmup;
    const t1Act2 = p1?.activities?.exploration || plan.activities.exploration;
    const t1Act3 = p1?.activities?.practice || plan.activities.practice;

    const t2Act1 = p2?.activities?.warmup || {
      name: '1. Hoạt động mở đầu',
      time: 'Khoảng 5 phút',
      goal: 'Ôn lại bài đọc ở Tiết 1, tạo hứng thú và kết nối vào hoạt động tìm hiểu nội dung bài ở Tiết 2.',
      procedure: `- GV tổ chức cho HS đọc nối tiếp câu/đoạn của bài đọc đã học ở Tiết 1 hoặc chơi trò chơi "Tiếp sức":
  + Đại diện các tổ/bàn lần lượt đọc to câu, đoạn ngắn.
  + HS tham gia trò chơi, thi đọc nối tiếp rõ ràng.
- GV nhận xét, tuyên dương tinh thần học tập của lớp.
- GV dẫn vào hoạt động trả lời câu hỏi để tìm hiểu nội dung.`,
      expectedOutput: '100% HS ôn lại chắc bài cũ và sẵn sàng tìm hiểu nội dung bài đọc.',
    };

    const t2Act2 = p2?.activities?.exploration || {
      name: '2. Hoạt động khám phá và trả lời câu hỏi (15 phút)',
      time: '15 phút',
      goal: 'Hiểu bài; biết dựa vào văn bản, tranh để trả lời thành câu.',
      procedure: `- HS đọc thầm lại bài, quan sát tranh, trao đổi nhóm đôi các câu hỏi ở mục 3 SGK. Mỗi HS đều có lượt hỏi và trả lời.
- GV nhắc HS tìm thông tin trong bài trước khi trả lời; hỗ trợ HS còn lúng túng bằng phần đầu câu.
- GV tổ chức chia sẻ lần lượt từng câu hỏi đọc hiểu:
  + GV nêu câu hỏi trong SGK; HS chỉ tranh hoặc chi tiết văn bản để trả lời.
  + Các bạn lắng nghe, bổ sung; GV thống nhất ý.
- GV nêu tình huống liên hệ thực tế gắn với bài học; tất cả HS suy nghĩ, chia sẻ lời khuyên với bạn bên cạnh.
- GV quan sát lượt tham gia, khả năng tìm thông tin, trả lời đúng ý và lắng nghe bạn để nhận xét, hỗ trợ kịp thời.
- GV chốt nội dung cốt lõi của bài đọc và ý nghĩa giáo dục.`,
      expectedOutput: 'Học sinh hiểu bài, biết dựa vào văn bản và tranh để trả lời thành câu các câu hỏi đọc hiểu.',
    };

    const t2Act3 = p2?.activities?.practice || {
      name: '3. Hoạt động luyện tập và viết câu trả lời (14 phút)',
      time: '14 phút',
      goal: 'Viết đúng câu trả lời; chú ý viết hoa và dấu câu.',
      procedure: `- HS đọc yêu cầu mục viết câu trả lời trong SGK và phần đầu câu gợi ý.
- HS nhắc lại câu trả lời; GV ghi mẫu câu hoàn chỉnh lên bảng.
- GV cùng HS nhận xét: Viết hoa chữ cái đầu câu, cách đặt dấu phẩy, kết thúc bằng dấu chấm.
- HS đọc lại câu, xác định các tiếng/từ dễ viết sai chính tả; luyện viết bảng con khi cần.
- HS thực hành viết câu vào vở.
- GV quan sát tư thế ngồi, cách cầm bút, khoảng cách giữa các chữ; hỗ trợ HS viết chậm.
- HS tự đọc, kiểm tra đủ từ, chữ viết hoa, dấu câu; đổi vở theo cặp, chỉ vị trí bạn cần xem lại rồi tự sửa bài của mình.
- GV nhận xét một số bài, nêu điểm làm được và việc cần điều chỉnh.
- GV chốt: Câu trả lời cần đúng nội dung, đủ ý; khi viết chú ý chữ viết hoa và dấu câu.`,
      expectedOutput: 'Học sinh viết đúng câu trả lời vào vở; chú ý viết hoa và dấu câu.',
    };

    const t2Act4 = p2?.activities?.application || {
      name: '* Hoạt động vận dụng và kết thúc buổi học (3 phút)',
      time: '3 phút',
      goal: 'Vận dụng kiến thức bài học vào thực tế và kết thúc buổi học.',
      procedure: `- HS nói với bạn bên cạnh về việc vận dụng bài học vào thực tế hàng ngày.
- Một số HS chia sẻ việc sẽ thực hiện ở nhà hoặc ở trường.
- GV nhận xét, tuyên dương; nhắc nhở HS thực hiện tốt và chuẩn bị cho buổi học tiếp theo.`,
      expectedOutput: 'Học sinh biết vận dụng kiến thức bài học vào thực tế và ghi nhớ dặn dò.',
    };

    // TIẾT 1
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'TIẾT 1', bold: true, font: FONT_NAME, size: FONT_SIZE_HEADER })],
        spacing: { before: 140, after: 100, line: LINE_SPACING },
        keepNext: true,
      })
    );

    const isTv1 = Number(plan.grade) === 1 && String(plan.subject).toLowerCase().includes('tiếng việt');

    if (isTv1) {
      children.push(...buildActivityParagraphs(1, 'Hoạt động mở đầu', t1Act1, '5 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
      children.push(...buildActivityParagraphs(2, 'Hoạt động Hình thành kiến thức mới', t1Act2, 'Khoảng 27 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
      const t1CungCo = {
        name: '* Hoạt động củng cố và kết nối (3 phút)',
        time: '3 phút',
        goal: 'Đọc lại một số từ khó; chia sẻ một thông tin nhớ được sau khi đọc và kết nối nhiệm vụ tìm hiểu bài ở Tiết 2.',
        procedure: `- GV chỉ một số từ khó để HS đọc lại; HS chia sẻ một thông tin nhớ được sau khi đọc.\n- GV nhận xét việc luyện đọc, chuyển sang nhiệm vụ tìm hiểu bài ở tiết 2.`,
        expectedOutput: 'Học sinh củng cố các từ khó và sẵn sàng cho Tiết 2.',
      };
      children.push(...buildActivityParagraphs(3, '* Hoạt động củng cố và kết nối (3 phút)', t1CungCo, '3 phút', '* Hoạt động củng cố và kết nối (3 phút)', FONT_SIZE_NORMAL, allowHsktInDocx));
    } else {
      children.push(...buildActivityParagraphs(1, 'Hoạt động Mở đầu', t1Act1, 'Khoảng 5 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
      children.push(...buildActivityParagraphs(2, 'Hoạt động Hình thành kiến thức mới', t1Act2, 'Khoảng 15 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
      children.push(...buildActivityParagraphs(3, 'Hoạt động Luyện tập, thực hành', t1Act3, 'Khoảng 12 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
    }

    // TIẾT 2 (Vì tiết 1 + 2 là 1 bài dạy liên tục trong 1 buổi nên không ngắt trang, không cách dòng)
    if (isTv1) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: 'TIẾT 2', bold: true, font: FONT_NAME, size: FONT_SIZE_HEADER })],
          spacing: { before: 100, after: 60, line: LINE_SPACING },
          keepNext: true,
        })
      );
    } else {
      children.push(
        new Paragraph({
          children: [new PageBreak()],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: 'TIẾT 2', bold: true, font: FONT_NAME, size: FONT_SIZE_HEADER })],
          spacing: { before: 140, after: 100, line: LINE_SPACING },
          keepNext: true,
        })
      );
    }

    children.push(...buildActivityParagraphs(1, 'Hoạt động mở đầu', t2Act1, 'Khoảng 5 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
    children.push(...buildActivityParagraphs(2, 'Hoạt động khám phá và trả lời câu hỏi', t2Act2, '15 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
    children.push(...buildActivityParagraphs(3, 'Hoạt động luyện tập và viết câu trả lời', t2Act3, '14 phút', undefined, FONT_SIZE_NORMAL, allowHsktInDocx));
    children.push(...buildActivityParagraphs(4, '* Hoạt động vận dụng và kết thúc buổi học (3 phút)', t2Act4, '3 phút', '* Hoạt động vận dụng và kết thúc buổi học (3 phút)', FONT_SIZE_NORMAL, allowHsktInDocx));

    children.push(...buildAttachedBookImagesParagraphs(plan));

    // Điều chỉnh bài dạy (nếu có) cuối buổi học: Đúng 2 hàng dấu chấm dài hết dòng
    if (isTv1) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: 'Điều chỉnh bài dạy (nếu có):', bold: true, font: FONT_NAME, size: FONT_SIZE_NORMAL })],
          spacing: { before: 160, after: 40, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................................................',
              font: FONT_NAME,
              size: FONT_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 20, after: 20, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................................................',
              font: FONT_NAME,
              size: FONT_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 20, after: 20, line: LINE_SPACING },
        })
      );
    } else {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: 'Điều chỉnh sau tiết dạy:', bold: true, font: FONT_NAME, size: FONT_SIZE_NORMAL })],
          spacing: { before: 200, after: 60, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................................................',
              font: FONT_NAME,
              size: FONT_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 30, after: 30, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................................................',
              font: FONT_NAME,
              size: FONT_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 30, after: 30, line: LINE_SPACING },
        })
      );
    }
  } else if (plan.periods && plan.periods.length > 0) {
    // ------------------------------------------
    // BÀI NHIỀU TIẾT CHO CÁC MÔN VÀ KHỐI KHÁC
    // ------------------------------------------
    plan.periods.forEach((periodItem, pIdx) => {
      if (pIdx > 0) {
        children.push(new Paragraph({ children: [new PageBreak()] }));
      }

      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: `TIẾT ${periodItem.periodIndex || pIdx + 1}`,
              bold: true,
              font: FONT_NAME,
              size: DOC_SIZE_HEADER,
            }),
          ],
          spacing: { before: 140, after: 80, line: LINE_SPACING },
          keepNext: true,
        })
      );

      if (periodItem.activities) {
        const pPracticeOnly = isPracticeOnlyLesson(plan.subject, plan.title, periodItem.periodTitle);
        const showExp = Boolean(
          !pPracticeOnly &&
          periodItem.activities.exploration &&
          (periodItem.activities.exploration.procedure || '').trim().length > 0
        );
        let actIdx = 1;
        children.push(...buildActivityParagraphs(actIdx++, periodItem.activities.warmup.name || 'Hoạt động Mở đầu', periodItem.activities.warmup, 'Khoảng 5 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
        if (showExp && periodItem.activities.exploration) {
          children.push(...buildActivityParagraphs(actIdx++, periodItem.activities.exploration.name || 'Hoạt động Hình thành kiến thức mới', periodItem.activities.exploration, 'Khoảng 12 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
        }
        children.push(...buildActivityParagraphs(actIdx++, periodItem.activities.practice.name || 'Hoạt động Luyện tập, thực hành', periodItem.activities.practice, showExp ? 'Khoảng 13 phút' : 'Khoảng 25 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
        if (periodItem.activities.application && (periodItem.activities.application.procedure || '').trim().length > 0) {
          children.push(...buildActivityParagraphs(actIdx++, periodItem.activities.application.name || 'Hoạt động Vận dụng, trải nghiệm', periodItem.activities.application, 'Khoảng 5 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
        }
      }
    });

    children.push(...buildAttachedBookImagesParagraphs(plan));

    // Cuối kế hoạch bài dạy nhiều tiết
    if (isTv2Export || isToan2Export) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: 'IV. ĐIỀU CHỈNH SAU BÀI DẠY', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
          spacing: { before: 200, after: 80, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: DOC_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: DOC_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: DOC_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        })
      );
    } else {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: 'Điều chỉnh sau tiết dạy (nếu có):', bold: true, font: FONT_NAME, size: FONT_SIZE_NORMAL })],
          spacing: { before: 200, after: 60, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................................................',
              font: FONT_NAME,
              size: FONT_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 30, after: 30, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................................................',
              font: FONT_NAME,
              size: FONT_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 30, after: 30, line: LINE_SPACING },
        })
      );
    }
  } else {
    // ------------------------------------------
    // BÀI 1 TIẾT
    // ------------------------------------------
    const rootPracticeOnly = isPracticeOnlyLesson(plan.subject, plan.title);
    const showRootExp = Boolean(
      !rootPracticeOnly &&
      plan.activities.exploration &&
      (plan.activities.exploration.procedure || '').trim().length > 0
    );
    let rootActIdx = 1;
    children.push(...buildActivityParagraphs(rootActIdx++, plan.activities.warmup.name || 'Hoạt động Mở đầu', plan.activities.warmup, 'Khoảng 5 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
    if (showRootExp && plan.activities.exploration) {
      children.push(...buildActivityParagraphs(rootActIdx++, plan.activities.exploration.name || 'Hoạt động Hình thành kiến thức mới', plan.activities.exploration, 'Khoảng 12 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
    }
    children.push(...buildActivityParagraphs(rootActIdx++, plan.activities.practice.name || 'Hoạt động Luyện tập, thực hành', plan.activities.practice, showRootExp ? 'Khoảng 13 phút' : 'Khoảng 25 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
    if (plan.activities.application && (plan.activities.application.procedure || '').trim().length > 0) {
      children.push(...buildActivityParagraphs(rootActIdx++, plan.activities.application.name || 'Hoạt động Vận dụng, trải nghiệm', plan.activities.application, 'Khoảng 5 phút', undefined, DOC_SIZE_NORMAL, allowHsktInDocx));
    }

    if (plan.digitalIntegrationNotes) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: 'IV. NỘI DUNG TÍCH HỢP GIÁO DỤC', bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
          spacing: { before: 200, after: 60, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [new TextRun({ text: plan.digitalIntegrationNotes, font: FONT_NAME, size: DOC_SIZE_NORMAL })],
          spacing: { before: 30, after: 60, line: LINE_SPACING },
        })
      );
    }

    children.push(...buildAttachedBookImagesParagraphs(plan));

    if (isTv2Export || isToan2Export) {
      const reflectionRoman = plan.digitalIntegrationNotes ? 'V' : 'IV';
      children.push(
        new Paragraph({
          children: [new TextRun({ text: `${reflectionRoman}. ĐIỀU CHỈNH SAU BÀI DẠY`, bold: true, font: FONT_NAME, size: DOC_SIZE_HEADER })],
          spacing: { before: 200, after: 80, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: DOC_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: DOC_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '................................................................................................................................................',
              font: FONT_NAME,
              size: DOC_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 40, after: 40, line: LINE_SPACING },
        })
      );
    } else {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: `${plan.digitalIntegrationNotes ? 'V' : 'IV'}. ĐIỀU CHỈNH SAU BÀI DẠY:`, bold: true, font: FONT_NAME, size: FONT_SIZE_HEADER })],
          spacing: { before: 200, after: 60, line: LINE_SPACING },
          keepNext: true,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: plan.postLessonReflection || '................................................................................................................................................................................',
              font: FONT_NAME,
              size: FONT_SIZE_NORMAL,
            }),
          ],
          spacing: { before: 30, after: 30, line: LINE_SPACING },
        })
      );
    }
  }

  // Khởi tạo Document với quy chuẩn trang A4 đứng
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: convertMillimetersToTwip(210), // A4: 210mm
              height: convertMillimetersToTwip(297), // A4: 297mm
            },
            margin: isTap2Rule
              ? {
                  top: convertMillimetersToTwip(18), // 1.8 cm (Mẫu chuẩn KHBD_TV1_Rua_tay)
                  bottom: convertMillimetersToTwip(18), // 1.8 cm
                  left: convertMillimetersToTwip(23), // 2.3 cm
                  right: convertMillimetersToTwip(18), // 1.8 cm
                }
              : {
                  top: convertMillimetersToTwip(20), // 2.0 cm
                  bottom: convertMillimetersToTwip(20), // 2.0 cm
                  left: convertMillimetersToTwip(30), // 3.0 cm
                  right: convertMillimetersToTwip(20), // 2.0 cm
                },
          },
        },
        children,
      },
    ],
  });

  return doc;
}

/**
 * Xuất kế hoạch bài dạy ra Blob .docx (cho trình duyệt)
 */
export async function exportLessonPlanToDocxBlob(plan: LessonPlan, schoolNameStr?: string): Promise<Blob> {
  const doc = buildLessonPlanDocxDocument(plan, schoolNameStr);
  return await Packer.toBlob(doc);
}

/**
 * Xuất kế hoạch bài dạy ra Node Buffer (cho server & kiểm thử tự động)
 */
export async function exportLessonPlanToDocxBuffer(plan: LessonPlan, schoolNameStr?: string): Promise<Buffer> {
  const doc = buildLessonPlanDocxDocument(plan, schoolNameStr);
  return await Packer.toBuffer(doc);
}

/**
 * Tải trực tiếp file .docx về máy người dùng trong môi trường trình duyệt
 */
export async function downloadLessonPlanDocx(plan: LessonPlan, schoolNameStr?: string, customFilename?: string): Promise<void> {
  const blob = await exportLessonPlanToDocxBlob(plan, schoolNameStr);
  const isHdtnShl = isHdtnShlPlan(plan) || isGrade1ShlPlan(plan);
  const isHdtnExport = isShdcPlan(plan) || isHdtnShcdPlan(plan) || isHdtnShl;
  const safeTopic = (plan.title || 'Bai_day').replace(/[^a-zA-Z0-9_]/g, '_');
  const safeSubject = isHdtnExport ? 'HDTN' : (plan.subject || 'MonHoc').replace(/[^a-zA-Z0-9_]/g, '_');
  const filename =
    customFilename ||
    (isHdtnShl
      ? `Hoạt động trải nghiệm ${plan.grade || 1} – Tuần ${plan.week || 1} – Sinh hoạt lớp.docx`
      : `Ke_hoach_bai_day_${safeSubject}_Lop${plan.grade}_Tuan${plan.week || 1}_${safeTopic}.docx`);

  const safeName = filename.endsWith('.docx') ? filename : `${filename.replace(/\.doc$/, '')}.docx`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = safeName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Tải trực tiếp file .docx chuẩn 4 trang A4 theo Công văn 2345/BGDĐT-GDTH
 */
export async function downloadLessonPlan4PagesDocx(plan: LessonPlan, schoolNameStr?: string): Promise<void> {
  const isHdtnExport = isShdcPlan(plan) || isHdtnShcdPlan(plan) || isHdtnShlPlan(plan);
  const safeTopic = (plan.title || 'Bai_day').replace(/[^a-zA-Z0-9_]/g, '_');
  const safeSubject = isHdtnExport ? 'HDTN' : (plan.subject || 'MonHoc').replace(/[^a-zA-Z0-9_]/g, '_');
  const filename = `Ke_hoach_bai_day_${safeSubject}_Lop${plan.grade}_Tuan${plan.week || 1}_${safeTopic}_4Trang_A4.docx`;
  return downloadLessonPlanDocx(plan, schoolNameStr, filename);
}

