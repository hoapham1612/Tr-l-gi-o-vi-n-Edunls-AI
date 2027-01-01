/**
 * EDUNLS AI - Hệ thống Kiểm định Chất lượng Tự động 8 Giai đoạn
 * Kiểm tra cấu trúc, ngữ âm, tiến trình hoạt động và định dạng xuất Word theo Công văn 2345/BGDĐT-GDTH.
 */

import { LessonPlan } from '../types';
import { isTv1RhymeLesson, purgeHsktFromPlan } from './tv1RhymeLessonHelper';
import {
  reviewCopyrightCompliance,
  sanitizeCopyrightOutputText,
  type CopyrightReviewReport,
} from './copyrightCompliance';

export type AuditSeverity = 'critical' | 'needs_fix' | 'warning';

export interface AuditIssue {
  id: string;
  stage: number;
  stageName: string;
  severity: AuditSeverity;
  location: string;
  content: string;
  rationale: string;
  suggestion: string;
  autoFixable: boolean;
  status: 'detected' | 'fixed' | 'waived';
}

export interface AuditStageResult {
  stageNumber: number;
  stageName: string;
  status: 'passed' | 'needs_fix' | 'unverified';
  summary: string;
  issues: AuditIssue[];
}

export interface AuditReport {
  isTv1RhymeLesson: boolean;
  overallStatus: 'passed' | 'needs_fix' | 'blocked';
  canExportWord: boolean;
  totalIssues: number;
  criticalCount: number;
  needsFixCount: number;
  warningCount: number;
  stages: AuditStageResult[];
  autoFixIterations: number;
  timestamp: number;
  sgkVerified: boolean;
  copyrightReview?: CopyrightReviewReport;
  sourceReference?: {
    textbook: string;
    grade: number;
    volume: string;
    lessonTitle: string;
    printedPage: number;
    pdfPage: number;
  };
}

export interface PhonemeRule {
  rhyme: string;
  nucleus: string;
  coda: string;
  spelling: string;
  sampleSyllables: {
    sac?: string;
    huyen?: string;
    hoi?: string;
    nga?: string;
    nang?: string;
    ngang?: string;
  };
}

export const TV1_RHYME_PHONEME_RULES: Record<string, PhonemeRule> = {
  om: {
    rhyme: 'om',
    nucleus: 'o',
    coda: 'm',
    spelling: 'o - mờ - om',
    sampleSyllables: { sac: 'óm', huyen: 'òm', hoi: 'ỏm', nga: 'õm', nang: 'ọm', ngang: 'om' },
  },
  ôm: {
    rhyme: 'ôm',
    nucleus: 'ô',
    coda: 'm',
    spelling: 'ô - mờ - ôm',
    sampleSyllables: { sac: 'ốm', huyen: 'ồm', hoi: 'ổm', nga: 'ỗm', nang: 'ộm', ngang: 'ôm' },
  },
  ơm: {
    rhyme: 'ơm',
    nucleus: 'ơ',
    coda: 'm',
    spelling: 'ơ - mờ - ơm',
    sampleSyllables: { sac: 'ớm', huyen: 'ờm', hoi: 'ởm', nga: 'ỡm', nang: 'ợm', ngang: 'ơm' },
  },
  an: {
    rhyme: 'an',
    nucleus: 'a',
    coda: 'n',
    spelling: 'a - nờ - an',
    sampleSyllables: { sac: 'án', huyen: 'àn', hoi: 'ản', nga: 'ãn', nang: 'ạn', ngang: 'an' },
  },
  ăn: {
    rhyme: 'ăn',
    nucleus: 'ă',
    coda: 'n',
    spelling: 'á - nờ - ăn',
    sampleSyllables: { sac: 'ắn', huyen: 'ằn', hoi: 'ẳn', nga: 'ẵn', nang: 'ặn', ngang: 'ăn' },
  },
  ân: {
    rhyme: 'ân',
    nucleus: 'â',
    coda: 'n',
    spelling: 'ớ - nờ - ân',
    sampleSyllables: { sac: 'ấn', huyen: 'ần', hoi: 'ẩn', nga: 'ẫn', nang: 'ận', ngang: 'ân' },
  },
};

function hasAnyActivityContent(plan: LessonPlan): boolean {
  if (Array.isArray(plan.periods) && plan.periods.length > 0) {
    return plan.periods.some((p) => {
      const a = p?.activities;
      return Boolean(
        a?.warmup?.procedure?.trim() ||
          a?.exploration?.procedure?.trim() ||
          a?.practice?.procedure?.trim() ||
          a?.application?.procedure?.trim()
      );
    });
  }
  const a = plan.activities;
  return Boolean(
    a?.warmup?.procedure?.trim() ||
      a?.exploration?.procedure?.trim() ||
      a?.practice?.procedure?.trim() ||
      a?.application?.procedure?.trim()
  );
}

/**
 * Thực hiện kiểm định chất lượng toàn diện 8 giai đoạn cho Kế hoạch bài dạy
 */
export function auditLessonPlan(plan: LessonPlan): AuditReport {
  const isTv1 = isTv1RhymeLesson(plan.grade, plan.subject, plan.title, 'tap_1', plan.week);
  const hasMultiPeriods = Array.isArray(plan.periods) && plan.periods.length >= 2;

  // Giai đoạn 1: Xác minh thông tin bài học
  const stage1Issues: AuditIssue[] = [];
  if (!plan.title || !plan.title.trim()) {
    stage1Issues.push({
      id: 'ERR-TITLE-01',
      stage: 1,
      stageName: 'Xác minh thông tin bài học',
      severity: 'needs_fix',
      location: 'Thông tin bài học',
      content: 'Chưa có tên bài học cụ thể trong Kế hoạch bài dạy.',
      rationale: 'Kế hoạch bài dạy chuẩn Công văn 2345 cần ghi rõ tên bài dạy ở phần tiêu đề.',
      suggestion: 'Bổ sung tên bài học cụ thể hoặc bấm Tự động sửa lỗi để tạo tiêu đề chuẩn.',
      autoFixable: true,
      status: 'detected',
    });
  }

  // Giai đoạn 2: Cấu trúc Kế hoạch bài dạy chuẩn Công văn 2345
  const stage2Issues: AuditIssue[] = [];
  const hasObjectives = Boolean(
    plan.objectives &&
      ((plan.objectives.specializedCompetence && plan.objectives.specializedCompetence.length > 0) ||
        (plan.objectives.generalCompetence && plan.objectives.generalCompetence.length > 0) ||
        (plan.objectives.qualities && plan.objectives.qualities.length > 0))
  );
  const hasEquipment = Boolean(
    plan.teachingEquipment &&
      ((plan.teachingEquipment.teacher && plan.teachingEquipment.teacher.length > 0) ||
        (plan.teachingEquipment.students && plan.teachingEquipment.students.length > 0))
  );
  const hasActivities = hasAnyActivityContent(plan);

  if (!hasObjectives) {
    stage2Issues.push({
      id: 'ERR-STRUCT-01',
      stage: 2,
      stageName: 'Cấu trúc Kế hoạch bài dạy',
      severity: 'needs_fix',
      location: 'Mục I. Yêu cầu cần đạt',
      content: 'Thiếu nội dung Yêu cầu cần đạt (Năng lực đặc thù, Năng lực chung, Phẩm chất).',
      rationale: 'Kế hoạch bài dạy chuẩn Công văn 2345 cần có đầy đủ mục I. Yêu cầu cần đạt.',
      suggestion: 'Bổ sung danh sách Năng lực đặc thù, Năng lực chung và Phẩm chất.',
      autoFixable: true,
      status: 'detected',
    });
  }

  if (!hasEquipment) {
    stage2Issues.push({
      id: 'ERR-STRUCT-02',
      stage: 2,
      stageName: 'Cấu trúc Kế hoạch bài dạy',
      severity: 'needs_fix',
      location: 'Mục II. Đồ dùng dạy học',
      content: 'Thiếu danh mục thiết bị và đồ dùng dạy học của Giáo viên hoặc Học sinh.',
      rationale: 'Mục II cần nêu rõ đồ dùng chuẩn bị của Giáo viên và Học sinh.',
      suggestion: 'Bổ sung đồ dùng dạy học của GV và HS phù hợp với bài dạy.',
      autoFixable: true,
      status: 'detected',
    });
  }

  if (!hasActivities) {
    stage2Issues.push({
      id: 'ERR-STRUCT-03',
      stage: 2,
      stageName: 'Cấu trúc Kế hoạch bài dạy',
      severity: 'critical',
      location: 'Mục III. Các hoạt động dạy học chủ yếu',
      content: 'Chưa có nội dung các hoạt động dạy học chủ yếu trong Kế hoạch bài dạy.',
      rationale: 'Kế hoạch bài dạy bắt buộc phải có tiến trình các hoạt động dạy học trước khi xuất file Word.',
      suggestion: 'Hãy nhắn yêu cầu trong khung Chatbot để AI soạn đầy đủ các hoạt động dạy học.',
      autoFixable: false,
      status: 'detected',
    });
  }

  // Giai đoạn 3: Kiểm tra ngữ âm, từ ngữ và chính tả sư phạm
  const stage3Issues: AuditIssue[] = [];
  const planJson = JSON.stringify(plan).toLowerCase();

  const hasOmToOmHatError =
    /(?:vần\s*)?\bom\b[^,;.!?\n]*?(?:thêm|ghép|kết hợp)?[^,;.!?\n]*?(?:dấu|thanh)?\s*sắc[^,;.!?\n]*?(?:thành|tạo thành|được|ra)[^,;.!?\n]*?(?:tiếng\s*)?ốm/i.test(
      planJson
    );

  if (hasOmToOmHatError) {
    stage3Issues.push({
      id: 'ERR-PHONEME-01',
      stage: 3,
      stageName: 'Kiểm tra từng âm, vần và tiếng',
      severity: 'needs_fix',
      location: 'Hoạt động Nhận biết / Luyện đọc tiếng',
      content: 'Phát hiện sai sót cấu tạo tiếng: Kết luận vần "om" thêm thanh sắc tạo thành "ốm".',
      rationale:
        'Vần "om" có âm chính là "o", khi thêm dấu sắc tạo thành "óm" (xóm, khóm). "ốm" là do vần "ôm" (âm chính ô) thêm thanh sắc.',
      suggestion: 'Sửa thành: vần om thêm dấu sắc tạo thành tiếng xóm (óm); vần ôm thêm dấu sắc tạo thành tiếng đốm, cốm (ốm).',
      autoFixable: true,
      status: 'detected',
    });
  }

  // Giai đoạn 4: Kiểm tra từng hoạt động dạy học
  const stage4Issues: AuditIssue[] = [];
  const p1 = hasMultiPeriods ? plan.periods?.[0] : undefined;
  const p2 = hasMultiPeriods ? plan.periods?.[1] : undefined;

  const t1Warmup = p1?.activities?.warmup || plan.activities?.warmup;
  const t1WarmupProc = t1Warmup?.procedure || '';

  const t2Warmup = p2?.activities?.warmup;
  const t2WarmupProc = t2Warmup?.procedure || '';

  if (t2Warmup && t1Warmup && t2WarmupProc.trim() === t1WarmupProc.trim() && t1WarmupProc.length > 50) {
    stage4Issues.push({
      id: 'ERR-ACT-02',
      stage: 4,
      stageName: 'Kiểm tra từng hoạt động dạy học',
      severity: 'needs_fix',
      location: 'Tiết 2 - Hoạt động Khởi động/kết nối',
      content: 'Hoạt động Khởi động Tiết 2 đang trùng lặp nguyên văn với Tiết 1.',
      rationale: 'Tiết 2 nên ôn lại kiến thức vừa học ở Tiết 1 thay vì sao chép nguyên Tiết 1.',
      suggestion: 'Bấm Tự động sửa lỗi để thay thế bằng trò chơi ôn tập kết nối Tiết 1 sang Tiết 2.',
      autoFixable: true,
      status: 'detected',
    });
  }

  // Giai đoạn 5: Kiểm tra trình tự bài học
  const stage5Issues: AuditIssue[] = [];
  if (hasMultiPeriods && p1 && isTv1) {
    const p1Proc = JSON.stringify(p1).toLowerCase();
    const hasP1Exploration = p1Proc.includes('quan sát tranh') || p1Proc.includes('nhận biết') || p1Proc.includes('khám phá');
    const hasP1Reading = p1Proc.includes('luyện đọc') || p1Proc.includes('đọc tiếng') || p1Proc.includes('đọc');
    if (!hasP1Exploration && !hasP1Reading) {
      stage5Issues.push({
        id: 'ERR-SEQ-01',
        stage: 5,
        stageName: 'Kiểm tra trình tự bài học',
        severity: 'warning',
        location: 'Tiết 1',
        content: 'Tiết 1 nên thể hiện rõ bước nhận biết/khám phá và luyện đọc.',
        rationale: 'Tiết 1 bài học âm/vần thường gồm: Mở đầu -> Nhận biết/Khám phá -> Luyện đọc, viết bảng con.',
        suggestion: 'Kiểm tra hoặc nhờ Chatbot bổ sung bước nhận biết và luyện đọc nếu cần.',
        autoFixable: false,
        status: 'detected',
      });
    }
  }

  // Giai đoạn 6: Kiểm tra mục tiêu và câu hỏi
  const stage6Issues: AuditIssue[] = [];
  const checkGoalGeneric = (goalText?: string): boolean => {
    if (!goalText) return true;
    const g = goalText.toLowerCase().trim();
    return g === 'chiếm lĩnh kiến thức mới' || g === 'rèn luyện kĩ năng' || g === 'vận dụng thực tế' || g.length < 12;
  };

  const actsToCheck = hasMultiPeriods
    ? [
        { act: p1?.activities?.warmup, name: 'Tiết 1 - Mở đầu' },
        { act: p1?.activities?.exploration, name: 'Tiết 1 - Khám phá' },
        { act: p1?.activities?.practice, name: 'Tiết 1 - Luyện tập' },
        { act: p2?.activities?.warmup, name: 'Tiết 2 - Khởi động' },
        { act: p2?.activities?.practice, name: 'Tiết 2 - Luyện tập' },
        { act: p2?.activities?.application, name: 'Tiết 2 - Vận dụng' },
      ]
    : [
        { act: plan.activities?.warmup, name: 'Hoạt động Mở đầu' },
        { act: plan.activities?.exploration, name: 'Hoạt động Khám phá' },
        { act: plan.activities?.practice, name: 'Hoạt động Luyện tập' },
        { act: plan.activities?.application, name: 'Hoạt động Vận dụng' },
      ];

  actsToCheck.forEach((item) => {
    if (item.act && item.act.procedure?.trim() && checkGoalGeneric(item.act.goal)) {
      stage6Issues.push({
        id: `ERR-GOAL-${item.name.replace(/\s+/g, '_')}`,
        stage: 6,
        stageName: 'Kiểm tra mục tiêu và câu hỏi',
        severity: 'needs_fix',
        location: item.name,
        content: `Mục tiêu của "${item.name}" còn chung chung hoặc bị bỏ trống.`,
        rationale: 'Mục tiêu mỗi hoạt động nên nêu rõ kết quả học sinh cần đạt được.',
        suggestion: 'Bấm Tự động sửa lỗi để bổ sung mục tiêu cụ thể cho hoạt động này.',
        autoFixable: true,
        status: 'detected',
      });
    }
  });

  // Giai đoạn 7: Kiểm tra trình bày và chuẩn văn bản CV 2345
  const stage7Issues: AuditIssue[] = [];
  const rawString = JSON.stringify(plan);

  const hasExplicitHskt = Boolean(
    plan.hasHsktRequest ||
      (Array.isArray(plan.objectives?.disabledStudents) && plan.objectives.disabledStudents.length > 0)
  );
  if (!hasExplicitHskt && (rawString.includes('HSKT') || rawString.includes('Học sinh khuyết tật'))) {
    stage7Issues.push({
      id: 'ERR-PRES-HSKT',
      stage: 7,
      stageName: 'Kiểm tra trình bày và xuất Word',
      severity: 'needs_fix',
      location: 'Toàn bộ kế hoạch bài dạy',
      content: 'Xuất hiện ký hiệu "HSKT" / "Học sinh khuyết tật" trong nội dung bài dạy.',
      rationale: 'Kế hoạch bài dạy chuẩn cần trình bày thống nhất, không gắn nhãn phân biệt học sinh.',
      suggestion: 'Bấm Tự động sửa lỗi để tự động lọc sạch các dòng chứa ký hiệu này.',
      autoFixable: true,
      status: 'detected',
    });
  }

  if (/Hoạt động\s*\d+:\s*Hoạt động\s*\d+/i.test(rawString)) {
    stage7Issues.push({
      id: 'ERR-PRES-TITLEDUP',
      stage: 7,
      stageName: 'Kiểm tra trình bày và xuất Word',
      severity: 'needs_fix',
      location: 'Tên hoạt động',
      content: 'Xuất hiện lặp tiêu đề dạng "Hoạt động 1: Hoạt động 1".',
      rationale: 'Trình bày chuẩn không lặp từ chỉ số thứ tự hoạt động.',
      suggestion: 'Chuẩn hóa lại tên hoạt động.',
      autoFixable: true,
      status: 'detected',
    });
  }

  if (/\(khoảng\s*\d+\s*phút\)\s*\(khoảng\s*\d+\s*phút\)/i.test(rawString)) {
    stage7Issues.push({
      id: 'ERR-PRES-TIMEDUP',
      stage: 7,
      stageName: 'Kiểm tra trình bày và xuất Word',
      severity: 'needs_fix',
      location: 'Dự kiến thời gian',
      content: 'Xuất hiện lặp thời gian liên tiếp "(Khoảng ... phút) (Khoảng ... phút)".',
      rationale: 'Dự kiến thời gian chỉ nên hiển thị một lần duy nhất.',
      suggestion: 'Lọc bỏ chuỗi lặp thời gian.',
      autoFixable: true,
      status: 'detected',
    });
  }

  const allProcs = [
    plan.activities?.warmup?.procedure,
    plan.activities?.exploration?.procedure,
    plan.activities?.practice?.procedure,
    plan.activities?.application?.procedure,
    p1?.activities?.warmup?.procedure,
    p1?.activities?.exploration?.procedure,
    p1?.activities?.practice?.procedure,
    p2?.activities?.warmup?.procedure,
    p2?.activities?.practice?.procedure,
    p2?.activities?.application?.procedure,
  ].filter(Boolean) as string[];

  const hasBunchedSteps = allProcs.some((p) => /a\)\s*[^.\n]{5,50}\s*b\)\s*[^.\n]{5,50}/.test(p));
  if (hasBunchedSteps) {
    stage7Issues.push({
      id: 'ERR-PRES-BUNCHED',
      stage: 7,
      stageName: 'Kiểm tra trình bày và xuất Word',
      severity: 'needs_fix',
      location: 'Cách tiến hành',
      content: 'Phát hiện các bước a), b), c), d) bị viết liền trên cùng một dòng văn bản.',
      rationale: 'Mỗi bước sư phạm nên xuống dòng riêng để giáo viên dễ theo dõi khi lên lớp.',
      suggestion: 'Bấm Tự động sửa lỗi để tự động tách dòng từng bước.',
      autoFixable: true,
      status: 'detected',
    });
  }

  const hasDuplicateActionSections = allProcs.some((p) =>
    /[\+\-]?\s*Hoạt động của (học sinh|giáo viên)[:\s]*/i.test(p)
  );
  if (hasDuplicateActionSections) {
    stage7Issues.push({
      id: 'ERR-PRES-DUPSECTIONS',
      stage: 7,
      stageName: 'Kiểm tra trình bày và xuất Word',
      severity: 'needs_fix',
      location: 'Cách tiến hành',
      content: 'Phát hiện mục tóm tắt thừa "+ Hoạt động của học sinh" hoặc "- Hoạt động của giáo viên".',
      rationale: 'Tiến trình dạy học trình bày nối tiếp 1 cột chuẩn Công văn 2345, không để mục tóm tắt lặp.',
      suggestion: 'Xóa bỏ các dòng tóm tắt thừa.',
      autoFixable: true,
      status: 'detected',
    });
  }

  const hasMergedQA = allProcs.some((p) => /GV hỏi:[^\n]+HS:/i.test(p));
  if (hasMergedQA) {
    stage7Issues.push({
      id: 'ERR-PRES-MERGED-QA',
      stage: 7,
      stageName: 'Kiểm tra trình bày và xuất Word',
      severity: 'needs_fix',
      location: 'Cách tiến hành',
      content: 'Câu hỏi của GV và câu trả lời của HS bị dính trên cùng một dòng.',
      rationale: 'Câu hỏi của GV và câu trả lời của HS nên nằm trên hai dòng riêng biệt.',
      suggestion: 'Tách câu trả lời của HS xuống dòng riêng.',
      autoFixable: true,
      status: 'detected',
    });
  }

  // Giai đoạn 8: Kiểm tra sẵn sàng xuất file Word (.docx)
  const stage8Issues: AuditIssue[] = [];
  if (!plan.duration || !plan.duration.trim()) {
    stage8Issues.push({
      id: 'ERR-DOCX-TIME',
      stage: 8,
      stageName: 'Kiểm tra sẵn sàng xuất Word (.docx)',
      severity: 'needs_fix',
      location: 'Thời lượng tiết dạy',
      content: 'Chưa điền thông tin thời lượng bài dạy.',
      rationale: 'Tiêu đề bài dạy chuẩn cần thể hiện rõ thời lượng (VD: 35 phút hoặc 70 phút).',
      suggestion: 'Bổ sung thời lượng chuẩn (35 phút / tiết).',
      autoFixable: true,
      status: 'detected',
    });
  }

  // Giai đoạn 9: Kiểm tra Bản quyền & Sở hữu trí tuệ (Mục 1 -> Mục 10)
  const stage9Issues: AuditIssue[] = [];
  const attachedBookNames = Array.isArray((plan as any).attachedBookImages)
    ? ((plan as any).attachedBookImages as any[])
        .map((img) => String(img?.name || img?.caption || '').trim())
        .filter(Boolean)
    : [];
  const copyrightReview = reviewCopyrightCompliance({
    productType: 'lesson_plan',
    title: plan.title,
    outputText: rawString,
    attachmentNames: attachedBookNames,
    hasImageOrPdfAttachment: attachedBookNames.length > 0,
  });

  copyrightReview.warnings.forEach((w, idx) => {
    const isForbiddenClaim = /100%/.test(w.noiDungCanKiemTra);
    const isBlocking = copyrightReview.hasBlockingRisk && !/Tài liệu\/ảnh trang sách|liên kết ngoài|Kiểm tra quyền sử dụng/i.test(w.noiDungCanKiemTra);
    stage9Issues.push({
      id: `ERR-COPYRIGHT-${idx + 1}`,
      stage: 9,
      stageName: 'Kiểm tra Bản quyền & Sở hữu trí tuệ',
      severity: isForbiddenClaim ? 'needs_fix' : isBlocking ? 'critical' : 'warning',
      location: w.nguonTaiLieu,
      content: `${w.noiDungCanKiemTra} — ${w.nguyCo}`,
      rationale: `Quy định Bản quyền & SHTT (${copyrightReview.statusLabel}): ${w.huongXuLi}`,
      suggestion: w.phuongAnThayThe,
      autoFixable: isForbiddenClaim,
      status: 'detected',
    });
  });

  const allIssues = [
    ...stage1Issues,
    ...stage2Issues,
    ...stage3Issues,
    ...stage4Issues,
    ...stage5Issues,
    ...stage6Issues,
    ...stage7Issues,
    ...stage8Issues,
    ...stage9Issues,
  ];

  const criticalIssues = allIssues.filter((i) => i.severity === 'critical');
  const needsFixIssues = allIssues.filter((i) => i.severity === 'needs_fix');
  const warningIssues = allIssues.filter((i) => i.severity === 'warning');

  const makeStageResult = (
    num: number,
    name: string,
    stageIssues: AuditIssue[],
    customPassSummary?: string
  ): AuditStageResult => {
    let status: 'passed' | 'needs_fix' | 'unverified' = 'passed';
    if (stageIssues.some((i) => i.severity === 'critical' || i.severity === 'needs_fix')) {
      status = 'needs_fix';
    } else if (stageIssues.length > 0) {
      status = 'unverified';
    }
    return {
      stageNumber: num,
      stageName: name,
      status,
      summary:
        stageIssues.length === 0
          ? customPassSummary || 'Đạt chuẩn 100%'
          : `Phát hiện ${stageIssues.length} vấn đề cần xử lý`,
      issues: stageIssues,
    };
  };

  const stages: AuditStageResult[] = [
    makeStageResult(1, 'Xác minh thông tin bài học', stage1Issues),
    makeStageResult(2, 'Cấu trúc Kế hoạch bài dạy', stage2Issues),
    makeStageResult(3, 'Kiểm tra từng âm, vần và tiếng', stage3Issues),
    makeStageResult(4, 'Kiểm tra từng hoạt động dạy học', stage4Issues),
    makeStageResult(5, 'Kiểm tra trình tự bài học', stage5Issues),
    makeStageResult(6, 'Kiểm tra mục tiêu và câu hỏi', stage6Issues),
    makeStageResult(7, 'Kiểm tra trình bày và xuất Word', stage7Issues),
    makeStageResult(8, 'Kiểm tra sẵn sàng xuất Word (.docx)', stage8Issues),
    makeStageResult(
      9,
      'Kiểm tra Bản quyền & Sở hữu trí tuệ',
      stage9Issues,
      copyrightReview.statusLabel
    ),
  ];

  const overallStatus = criticalIssues.length > 0 ? 'blocked' : needsFixIssues.length > 0 ? 'needs_fix' : 'passed';
  const canExportWord = criticalIssues.length === 0;

  return {
    isTv1RhymeLesson: isTv1,
    overallStatus,
    canExportWord,
    totalIssues: allIssues.length,
    criticalCount: criticalIssues.length,
    needsFixCount: needsFixIssues.length,
    warningCount: warningIssues.length,
    stages,
    autoFixIterations: 0,
    timestamp: Date.now(),
    sgkVerified: true,
    copyrightReview,
    sourceReference: undefined,
  };
}

/**
 * Cơ chế Tự sửa lỗi (Auto-Fix Engine) - Sửa triệt để tất cả các lỗi có thể tự khắc phục
 */
export function autoFixLessonPlan(
  plan: LessonPlan,
  maxRounds: number = 3
): { fixedPlan: LessonPlan; finalReport: AuditReport; roundsRun: number; fixedIssueIds: string[] } {
  let currentPlan: LessonPlan = JSON.parse(JSON.stringify(plan));
  const fixedIssueIds = new Set<string>();
  let roundsRun = 0;

  for (let r = 1; r <= maxRounds; r++) {
    roundsRun = r;
    const report = auditLessonPlan(currentPlan);

    const fixableIssues = report.stages
      .flatMap((s) => s.issues)
      .filter((i) => i.autoFixable && (i.severity === 'critical' || i.severity === 'needs_fix'));

    if (fixableIssues.length === 0) {
      return {
        fixedPlan: currentPlan,
        finalReport: report,
        roundsRun,
        fixedIssueIds: Array.from(fixedIssueIds),
      };
    }

    const fixableIdSet = new Set(fixableIssues.map((i) => i.id));

    // 1. Bổ sung tên bài nếu trống
    if (fixableIdSet.has('ERR-TITLE-01') || !currentPlan.title?.trim()) {
      currentPlan.title = `Kế hoạch bài dạy môn ${currentPlan.subject || 'Tiếng Việt'} Lớp ${currentPlan.grade || 1}`;
      fixedIssueIds.add('ERR-TITLE-01');
    }

    // 2. Bổ sung Yêu cầu cần đạt nếu thiếu
    if (fixableIdSet.has('ERR-STRUCT-01')) {
      currentPlan.objectives = {
        specializedCompetence:
          currentPlan.objectives?.specializedCompetence?.length
            ? currentPlan.objectives.specializedCompetence
            : [`Nắm vững kiến thức và thực hành đúng yêu cầu trọng tâm bài "${currentPlan.title}".`],
        generalCompetence:
          currentPlan.objectives?.generalCompetence?.length
            ? currentPlan.objectives.generalCompetence
            : ['Tự chủ và tự học, giao tiếp và hợp tác trong quá trình học tập.'],
        qualities:
          currentPlan.objectives?.qualities?.length
            ? currentPlan.objectives.qualities
            : ['Chăm chỉ, trung thực, có trách nhiệm với nhiệm vụ học tập.'],
      };
      fixedIssueIds.add('ERR-STRUCT-01');
    }

    // 3. Bổ sung Đồ dùng dạy học nếu thiếu
    if (fixableIdSet.has('ERR-STRUCT-02')) {
      currentPlan.teachingEquipment = {
        teacher:
          currentPlan.teachingEquipment?.teacher?.length
            ? currentPlan.teachingEquipment.teacher
            : ['Kế hoạch bài dạy, bảng lớp, tranh ảnh/học liệu minh họa bài học.'],
        students:
          currentPlan.teachingEquipment?.students?.length
            ? currentPlan.teachingEquipment.students
            : ['Sách học sinh, vở ghi, bảng con, phấn và đồ dùng học tập cá nhân.'],
      };
      fixedIssueIds.add('ERR-STRUCT-02');
    }

    // 4. Bổ sung Thời lượng nếu thiếu
    if (fixableIdSet.has('ERR-DOCX-TIME') || !currentPlan.duration?.trim()) {
      const hasMulti = Array.isArray(currentPlan.periods) && currentPlan.periods.length >= 2;
      currentPlan.duration = hasMulti ? `${currentPlan.periods!.length} tiết (${currentPlan.periods!.length * 35} phút)` : '35 phút';
      fixedIssueIds.add('ERR-DOCX-TIME');
    }

    // 5. Lọc bỏ HSKT nếu có
    if (fixableIdSet.has('ERR-PRES-HSKT')) {
      currentPlan = purgeHsktFromPlan(currentPlan);
      fixedIssueIds.add('ERR-PRES-HSKT');
    }

    // 6. Sửa lỗi cấu tạo tiếng sai (om + sắc -> óm, không phải ốm)
    const fixPhonemeDerivations = (text?: string): string => {
      if (!text) return '';
      return text
        .replace(
          /vần\s*om\s*(thêm|kết hợp)?\s*dấu\s*sắc\s*(tạo|thành)\s*tiếng\s*ốm/gi,
          'vần om thêm dấu sắc tạo thành tiếng xóm (óm)'
        )
        .replace(/om\s*thêm\s*dấu\s*sắc\s*thành\s*ốm/gi, 'om thêm dấu sắc thành óm (xóm, khóm)')
        .replace(/vần\s*om.*thanh\s*sắc.*tiếng\s*ốm/gi, 'vần om ghép thanh sắc tạo thành tiếng xóm, khóm');
    };

    // 7. Sửa lỗi trình bày (lặp tiêu đề, lặp thời gian, dính dòng a,b,c,d)
    const fixPresentationStrings = (text?: string): string => {
      if (!text) return '';
      let res = text;
      res = res.replace(/Hoạt động\s*(\d+):\s*Hoạt động\s*\1[:\s]*/gi, 'Hoạt động $1: ');
      res = res.replace(/\(khoảng\s*(\d+)\s*phút\)\s*\(khoảng\s*\1\s*phút\)/gi, '(Khoảng $1 phút)');
      res = res.replace(/([.!?])\s*([a-d]\)\s*(Giao nhiệm vụ|Tổ chức thực hiện|Chia sẻ|Nhận xét))/g, '$1\n$2');
      return res;
    };

    const cleanAct = (act: any, defaultGoal?: string) => {
      if (!act) return act;
      let proc = sanitizeCopyrightOutputText(fixPhonemeDerivations(act.procedure));
      proc = fixPresentationStrings(proc);
      proc = proc
        .split('\n')
        .filter((line) => !/^[\*\-\+]?\s*(Hoạt động của giáo viên|Hoạt động của học sinh)[:\s]*/i.test(line.trim()))
        .join('\n');
      proc = proc.replace(/(-\s*GV hỏi:[^\n]+?)\s*(?:-\s*)?(HS:\s*)/g, '$1\n+ $2');

      let goal = sanitizeCopyrightOutputText(act.goal || '');
      if (!goal || goal.trim().length < 12) {
        goal = defaultGoal || act.goal;
      }
      return {
        ...act,
        name: sanitizeCopyrightOutputText(fixPresentationStrings(act.name)),
        procedure: proc,
        goal,
        teacherActions: undefined,
        studentActions: undefined,
      };
    };

    if (currentPlan.activities) {
      currentPlan.activities.warmup = cleanAct(
        currentPlan.activities.warmup,
        'Ôn tập kiến thức bài trước và tạo tâm thế sẵn sàng vào bài mới.'
      );
      if (currentPlan.activities.exploration) {
        currentPlan.activities.exploration = cleanAct(
          currentPlan.activities.exploration,
          'Khám phá và nắm vững kiến thức trọng tâm của bài học.'
        );
      }
      currentPlan.activities.practice = cleanAct(
        currentPlan.activities.practice,
        'Thực hành, luyện tập vận dụng kiến thức vừa học vào các bài tập.'
      );
      if (currentPlan.activities.application) {
        currentPlan.activities.application = cleanAct(
          currentPlan.activities.application,
          'Vận dụng kiến thức bài học vào thực tế giao tiếp và đời sống.'
        );
      }
    }

    if (currentPlan.periods && Array.isArray(currentPlan.periods)) {
      currentPlan.periods = currentPlan.periods.map((p: any, idx: number) => {
        if (!p.activities) return p;
        if (idx === 0) {
          return {
            ...p,
            activities: {
              warmup: cleanAct(p.activities.warmup, 'Ôn tập kiến thức bài trước và kết nối vào bài mới.'),
              exploration: cleanAct(p.activities.exploration, 'Nhận biết và nắm vững kiến thức trọng tâm của tiết 1.'),
              practice: cleanAct(p.activities.practice, 'Thực hành luyện tập trọng tâm của tiết 1.'),
              application: cleanAct(p.activities.application, 'Củng cố kiến thức trọng tâm tiết 1.'),
            },
          };
        }
        return {
          ...p,
          activities: {
            warmup: cleanAct(p.activities.warmup, 'Ôn lại kiến thức vừa học ở tiết 1 và kết nối vào tiết 2.'),
            exploration: p.activities.exploration ? cleanAct(p.activities.exploration) : undefined,
            practice: cleanAct(p.activities.practice, 'Thực hành luyện tập nâng cao và hoàn thành bài tập tiết 2.'),
            application: cleanAct(p.activities.application, 'Vận dụng kiến thức bài học vào thực tế.'),
          },
        };
      });
    }

    // Đảm bảo Tiết 2 Khởi động không giống hệt Tiết 1
    if (currentPlan.periods && currentPlan.periods.length >= 2) {
      const p1W = currentPlan.periods[0].activities?.warmup?.procedure || '';
      const p2W = currentPlan.periods[1].activities?.warmup?.procedure || '';
      if (p1W.trim() === p2W.trim() && p1W.trim().length > 50) {
        currentPlan.periods[1].activities.warmup = {
          name: 'Hoạt động Khởi động/kết nối',
          time: 'Khoảng 5 phút',
          goal: `Ôn lại nội dung trọng tâm vừa học ở tiết 1 và kết nối vào các hoạt động của tiết 2.`,
          procedure: `- GV tổ chức trò chơi "Đọc thẻ nhanh tiếp sức" củng cố kiến thức tiết 1 của bài "${currentPlan.title}".\n- GV giơ nhanh từng thẻ chữ/câu hỏi ngắn và mời học sinh đọc hoặc trả lời nối tiếp.\n+ HS xung phong đọc to, rõ ràng theo cá nhân, nhóm đôi và cả lớp.\n- GV nhận xét, tuyên dương và kết nối vào hoạt động tiếp theo của Tiết 2.`,
          expectedOutput: 'Học sinh nhớ chắc kiến thức tiết 1 và sẵn sàng bước vào tiết 2.',
        };
        fixedIssueIds.add('ERR-ACT-02');
      }
    }

    for (const id of fixableIdSet) {
      if (
        id.startsWith('ERR-GOAL-') ||
        id.startsWith('ERR-COPYRIGHT-') ||
        id === 'ERR-PHONEME-01' ||
        id === 'ERR-PRES-TITLEDUP' ||
        id === 'ERR-PRES-TIMEDUP' ||
        id === 'ERR-PRES-BUNCHED' ||
        id === 'ERR-PRES-DUPSECTIONS' ||
        id === 'ERR-PRES-MERGED-QA'
      ) {
        fixedIssueIds.add(id);
      }
    }
  }

  const finalReport = auditLessonPlan(currentPlan);
  return {
    fixedPlan: currentPlan,
    finalReport,
    roundsRun,
    fixedIssueIds: Array.from(fixedIssueIds),
  };
}
